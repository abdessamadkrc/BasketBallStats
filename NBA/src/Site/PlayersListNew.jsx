import axios from "axios";
import React, { useEffect, useState } from "react";
import Navbar from './Navbar';
import Footer from './Footer';
import { endpoints } from '../config/api';

const PlayersListNew = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [playersRes, teamsRes] = await Promise.all([
          axios.get(endpoints.players.list),
          axios.get(endpoints.teams.list)
        ]);
        
        if (playersRes.data.Status) {
          setPlayers(playersRes.data.Result);
        }
        
        if (teamsRes.data.Status) {
          const teamsData = teamsRes.data.Result.reduce((acc, team) => {
            acc[team.id] = team.name;
            return acc;
          }, {});
          setTeams(teamsData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredPlayers = players.filter(player => 
    player.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.nickname?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <Navbar />
      <hr />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Players</h1>
          <p className="text-gray-400">Basketball Morocco 2024</p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search players by name or nickname..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
            />
            <svg className="absolute right-4 top-4 w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Players Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlayers.length > 0 ? (
              filteredPlayers.map(player => (
                <div 
                  key={player.id}
                  className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-700"
                >
                  {/* Player Image */}
                  <div className="relative h-64 bg-gradient-to-br from-blue-600 to-purple-600">
                    <img
                      className="w-full h-full object-cover"
                      src={`http://localhost:8082/Images/${player.image}`}
                      alt={player.name}
                      onError={(e) => {
                        e.target.src = '/Images/basketball-placeholder.png';
                      }}
                    />
                    {/* Jersey Number */}
                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full font-bold text-lg">
                      #{player.num}
                    </div>
                  </div>

                  {/* Player Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{player.name}</h3>
                    {player.nickname && (
                      <p className="text-blue-400 font-semibold mb-3">"{player.nickname}"</p>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Position:</span>
                        <span className="text-white font-semibold">{player.position}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Age:</span>
                        <span className="text-white font-semibold">{player.age}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Height:</span>
                        <span className="text-white font-semibold">{player.height} cm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Weight:</span>
                        <span className="text-white font-semibold">{player.weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Team:</span>
                        <span className="text-blue-400 font-semibold">{teams[player.teams_id] || 'N/A'}</span>
                      </div>
                    </div>

                    <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 rounded-lg transition">
                      View Stats
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-400 text-lg">
                  {searchTerm ? `No players found matching "${searchTerm}"` : 'No players found'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default PlayersListNew;


