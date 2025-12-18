import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { endpoints } from '../config/api';

const TeamsWithPlayersOptimized = () => {
  const [teamsWithPlayers, setTeamsWithPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedTeam, setExpandedTeam] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoints.teams.withPlayers);
        if (response.data.Status) {
          setTeamsWithPlayers(response.data.teamsWithPlayers);
        } else {
          setError('Failed to fetch data');
        }
      } catch (err) {
        setError('Error fetching teams with players');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Team Rosters</h2>
          <p className="text-gray-600">View all teams and their players</p>
        </div>
        <div className="text-sm text-gray-500">
          {teamsWithPlayers.length} {teamsWithPlayers.length === 1 ? 'Team' : 'Teams'}
        </div>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 gap-6">
        {teamsWithPlayers.length > 0 ? (
          teamsWithPlayers.map(team => (
            <div 
              key={team.team_id} 
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              {/* Team Header */}
              <div 
                className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 cursor-pointer"
                onClick={() => setExpandedTeam(expandedTeam === team.team_id ? null : team.team_id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={`http://localhost:8082/Images/${team.team_image}`}
                      alt={team.team_name}
                      className="w-16 h-16 object-cover rounded-full border-2 border-white"
                      onError={(e) => {
                        e.target.src = '/Images/basketball-placeholder.png';
                      }}
                    />
                    <div>
                      <h3 className="text-2xl font-bold">{team.team_name}</h3>
                      <p className="text-blue-200">{team.players?.length || 0} Players</p>
                    </div>
                  </div>
                  <button className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition">
                    <svg className={`w-6 h-6 transform transition-transform ${expandedTeam === team.team_id ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                {/* Coaching Staff */}
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-blue-500">
                  <div>
                    <div className="text-xs text-blue-200">Head Coach</div>
                    <div className="font-semibold">{team.HeadCoach || 'N/A'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-blue-200">Assistant Coach</div>
                    <div className="font-semibold">{team.AsHeadCoach || 'N/A'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-blue-200">Trainer</div>
                    <div className="font-semibold">{team.Trainer || 'N/A'}</div>
                  </div>
                </div>
              </div>

              {/* Players List */}
              {expandedTeam === team.team_id && team.players && team.players.length > 0 && (
                <div className="p-6 bg-gray-50">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Roster</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {team.players.map(player => (
                      <div 
                        key={player.player_id}
                        className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-500 transition-all transform hover:scale-105"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={`http://localhost:8082/Images/${player.player_image}`}
                            alt={player.player_name}
                            className="w-16 h-16 object-cover rounded-full border-2 border-blue-500"
                            onError={(e) => {
                              e.target.src = '/Images/basketball-placeholder.png';
                            }}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h5 className="font-bold text-gray-800">{player.player_name}</h5>
                              <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                                #{player.num}
                              </span>
                            </div>
                            {player.nickname && (
                              <p className="text-blue-600 text-sm">{player.nickname}</p>
                            )}
                            <p className="text-gray-600 text-sm">{player.position}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">Age: {player.age}</span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">{player.country}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {expandedTeam === team.team_id && (!team.players || team.players.length === 0) && (
                <div className="p-6 text-center text-gray-500">
                  No players found for this team.
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-gray-500">
            No teams found.
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamsWithPlayersOptimized;


