import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { endpoints } from '../config/api';

const PlayerStatsOptimized = () => {
  const [playerStats, setPlayerStats] = useState([]);
  const [players, setPlayers] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsResult, playersResult] = await Promise.all([
          axios.get(endpoints.playerStats.list),
          axios.get(endpoints.players.list)
        ]);

        if (statsResult.data.Status) {
          setPlayerStats(statsResult.data.Result);
        }

        if (playersResult.data.Status) {
          const playersData = playersResult.data.Result.reduce((acc, player) => {
            acc[player.id] = player.name;
            return acc;
          }, {});
          setPlayers(playersData);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete these player stats?')) {
      try {
        const result = await axios.delete(endpoints.playerStats.delete(id));
        if (result.data.Status) {
          setPlayerStats(playerStats.filter(stat => stat.id !== id));
          alert("Player stats deleted successfully.");
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while deleting player stats.");
      }
    }
  };

  const filteredStats = playerStats.filter(stat =>
    players[stat.player_id]?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Player Statistics</h2>
          <p className="text-gray-600">Detailed player performance metrics</p>
        </div>
        <Link 
          to="/dashboard/add_playerstats" 
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
          Add Player Stats
        </Link>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by player name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Stats Cards */}
      {!loading && filteredStats.length > 0 && (
        <div className="grid grid-cols-1 gap-6">
          {filteredStats.map(stat => (
            <div 
              key={stat.id} 
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              {/* Player Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-bold">{players[stat.player_id] || 'Unknown Player'}</h3>
                    <p className="text-blue-200">Player Statistics</p>
                  </div>
                  <div className="flex gap-2">
                    <Link 
                      to={`/dashboard/edit_playerstats/${stat.id}`}
                      className="bg-blue-700 hover:bg-blue-800 text-white py-2 px-4 rounded-lg transition"
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(stat.id)}
                      className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  {/* Primary Stats */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-blue-600 font-semibold">PPG</div>
                    <div className="text-2xl font-bold text-blue-900">{stat.PPG?.toFixed(1) || '0'}</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-sm text-green-600 font-semibold">RPG</div>
                    <div className="text-2xl font-bold text-green-900">{stat.RPG?.toFixed(1) || '0'}</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-sm text-purple-600 font-semibold">APG</div>
                    <div className="text-2xl font-bold text-purple-900">{stat.APG?.toFixed(1) || '0'}</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-sm text-yellow-600 font-semibold">PIE</div>
                    <div className="text-2xl font-bold text-yellow-900">{stat.PIE?.toFixed(1) || '0'}</div>
                  </div>
                  
                  {/* Shooting Stats */}
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="text-sm text-orange-600 font-semibold">FG%</div>
                    <div className="text-2xl font-bold text-orange-900">{stat.FG_PCT?.toFixed(1) || '0'}%</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-sm text-red-600 font-semibold">3P%</div>
                    <div className="text-2xl font-bold text-red-900">{stat.ThreeP_PCT?.toFixed(1) || '0'}%</div>
                  </div>
                  <div className="bg-teal-50 p-4 rounded-lg">
                    <div className="text-sm text-teal-600 font-semibold">FT%</div>
                    <div className="text-2xl font-bold text-teal-900">{stat.FT_PCT?.toFixed(1) || '0'}%</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 font-semibold">GP</div>
                    <div className="text-2xl font-bold text-gray-900">{stat.GP || '0'}</div>
                  </div>
                </div>

                {/* Additional Stats */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3 text-sm">
                    <div><span className="text-gray-600">MIN:</span> <span className="font-semibold">{stat.MIN?.toFixed(1) || '0'}</span></div>
                    <div><span className="text-gray-600">PTS:</span> <span className="font-semibold">{stat.PTS?.toFixed(1) || '0'}</span></div>
                    <div><span className="text-gray-600">AST:</span> <span className="font-semibold">{stat.AST?.toFixed(1) || '0'}</span></div>
                    <div><span className="text-gray-600">REB:</span> <span className="font-semibold">{stat.REB?.toFixed(1) || '0'}</span></div>
                    <div><span className="text-gray-600">STL:</span> <span className="font-semibold">{stat.STL?.toFixed(1) || '0'}</span></div>
                    <div><span className="text-gray-600">BLK:</span> <span className="font-semibold">{stat.BLK?.toFixed(1) || '0'}</span></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredStats.length === 0 && (
        <div className="text-center py-20">
          <div className="text-gray-400 text-lg">
            {searchTerm ? `No statistics found matching "${searchTerm}"` : 'No player statistics found'}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerStatsOptimized;


