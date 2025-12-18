import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { endpoints } from '../config/api';

const RankingEnhanced = () => {
  const [teamRankings, setTeamRankings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRankings = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoints.teams.rankings);
        
        if (response.data.Status) {
          setTeamRankings(response.data.Result);
          setError(null);
        } else {
          setError(response.data.Error || 'Failed to load rankings');
        }
      } catch (err) {
        console.error('Error fetching rankings:', err);
        setError('Failed to connect to server. Please make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchRankings();
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-purple-900/30"></div>
        <div className="relative container mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4">
              🏆 Team Standings
            </h1>
            <p className="text-xl text-blue-300 mb-8">2024 Basketball Season Rankings</p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white">{teamRankings.length}</div>
                <div className="text-blue-300">Teams</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white">
                  {teamRankings.reduce((sum, team) => sum + (team.total_matches || 0), 0)}
                </div>
                <div className="text-blue-300">Games Played</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white">
                  {teamRankings.reduce((sum, team) => sum + (team.wins || 0), 0)}
                </div>
                <div className="text-blue-300">Total Wins</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-16">
        {loading ? (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-white text-xl">Loading team standings...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="text-center">
              <div className="text-8xl mb-6">🏀</div>
              <h2 className="text-white text-2xl font-bold mb-4">Standings Coming Soon</h2>
              <p className="text-gray-400 mb-6">Team rankings will be available once the season begins.</p>
              <div className="space-y-3">
                <Link 
                  to="/teams" 
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
                >
                  View Teams
                </Link>
                <Link 
                  to="/gamesList" 
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
                >
                  View Games
                </Link>
              </div>
            </div>
          </div>
        ) : teamRankings.length > 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="text-yellow-400">📊</span> Current Rankings
            </h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">Team</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">GP</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">W</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">L</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">PTS</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">PA</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">DIFF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-600">
                  {teamRankings.map((team, index) => (
                    <tr 
                      key={team.id} 
                      className={`hover:bg-gray-700/50 transition-all duration-300 ${
                        index < 3 ? 'bg-gradient-to-r from-yellow-900/20 to-yellow-800/20' : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {index < 3 && (
                            <span className="text-2xl mr-2">
                              {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                            </span>
                          )}
                          <span className={`font-bold text-lg ${index < 3 ? 'text-yellow-400' : 'text-gray-400'}`}>
                            #{index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            className="w-12 h-12 object-cover rounded-full mr-4 border-2 border-gray-600"
                            src={`http://localhost:8082/Images/${team.image}`}
                            alt={team.name}
                            onError={(e) => {
                              e.target.src = '/Images/basketball-placeholder.png';
                            }}
                          />
                          <div>
                            <p className="text-white font-semibold text-lg">{team.name}</p>
                            <p className="text-gray-400 text-sm">{team.HeadCoach}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-300 font-semibold">
                        {team.total_matches || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-green-400 font-bold text-lg">
                        {team.wins || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-red-400 font-bold text-lg">
                        {team.losses || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-300 font-semibold">
                        {team.points_scored || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-300 font-semibold">
                        {team.points_allowed || 0}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap font-bold text-lg ${
                        (team.points_scored - team.points_allowed) > 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {(team.points_scored - team.points_allowed) || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="text-center">
              <div className="text-gray-400 text-6xl mb-4">📊</div>
              <h2 className="text-gray-400 text-2xl font-bold mb-4">No Rankings Available</h2>
              <p className="text-gray-500 mb-6">Team standings will appear here once matches are played.</p>
              <div className="space-y-3">
                <Link 
                  to="/teams" 
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
                >
                  View Teams
                </Link>
                <Link 
                  to="/gamesList" 
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
                >
                  View Games
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Additional Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6">
            <div className="text-blue-200 text-sm font-semibold mb-2">How Rankings Work</div>
            <div className="text-white text-sm">
              Teams are ranked by win percentage, then by point differential. The top 3 teams are highlighted with medals.
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6">
            <div className="text-green-200 text-sm font-semibold mb-2">Playoff Race</div>
            <div className="text-white text-sm">
              The top teams in the standings qualify for playoffs. Every game matters in the race to the championship.
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6">
            <div className="text-purple-200 text-sm font-semibold mb-2">Point Differential</div>
            <div className="text-white text-sm">
              Shows the difference between points scored and points allowed. A positive differential indicates strong performance.
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default RankingEnhanced;

