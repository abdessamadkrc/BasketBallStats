import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';

const ShowTeamWithPlayers = () => {
  const { id } = useParams();
  const [teamWithPlayers, setTeamWithPlayers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamWithPlayers = async () => {
      try {
        const response = await axios.get(`http://localhost:8082/auth/teams_with_players/${id}`);
        if (response.data.Status) {
          setTeamWithPlayers(response.data.teamWithPlayers);
        } else {
          setError('Failed to fetch team with players');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamWithPlayers();
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}/${year}`;
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="text-red-500 text-xl mb-4">⚠️ Error: {error}</div>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!teamWithPlayers) {
    return (
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center text-white">
            <div className="text-xl mb-4">No team data available</div>
            <Link to="/teams" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition">
              Back to Teams
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <Navbar />
      
      {/* Team Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50"></div>
        <div className="relative container mx-auto px-6 py-16">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Team Logo */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={`http://localhost:8082/Images/${teamWithPlayers.team_image}`}
                  alt={teamWithPlayers.team_name}
                  className="w-32 h-32 lg:w-40 lg:h-40 object-cover rounded-full border-4 border-white shadow-2xl"
                />
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full font-bold text-sm">
                  #{teamWithPlayers.players?.length || 0} Players
                </div>
              </div>
            </div>

            {/* Team Info */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                {teamWithPlayers.team_name}
              </h1>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">🏆</span>
                  <span className="font-semibold">Professional Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-400">👥</span>
                  <span>{teamWithPlayers.players?.length || 0} Players</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">🏀</span>
                  <span>Basketball</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coaching Staff Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="text-yellow-400">👨‍💼</span> Coaching Staff
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Head Coach */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-white mb-2">Head Coach</h3>
              <p className="text-blue-100 font-semibold">{teamWithPlayers.HeadCoach}</p>
            </div>

            {/* Assistant Coach */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">Assistant Coach</h3>
              <p className="text-purple-100 font-semibold">{teamWithPlayers.AsHeadCoach}</p>
            </div>

            {/* Trainer */}
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold text-white mb-2">Trainer</h3>
              <p className="text-green-100 font-semibold">{teamWithPlayers.Trainer}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Players Section */}
      <div className="container mx-auto px-6 pb-16">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="text-yellow-400">👥</span> Team Roster
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamWithPlayers.players?.map(player => (
              <div key={player.player_id} className="group">
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-600">
                  {/* Player Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={`http://localhost:8082/Images/${player.player_image}`}
                      alt={player.player_name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full font-bold text-sm">
                      #{player.num}
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {player.position}
                    </div>
                  </div>

                  {/* Player Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                      {player.player_name}
                    </h3>
                    {player.nickname && (
                      <p className="text-gray-400 text-sm mb-3">"{player.nickname}"</p>
                    )}
                    
                    <div className="space-y-2 text-sm text-gray-300">
                      <div className="flex justify-between">
                        <span>Age:</span>
                        <span className="text-white font-semibold">{player.age}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Height:</span>
                        <span className="text-white font-semibold">{player.height}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weight:</span>
                        <span className="text-white font-semibold">{player.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Experience:</span>
                        <span className="text-white font-semibold">{player.experience} years</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Country:</span>
                        <span className="text-white font-semibold">{player.country}</span>
                      </div>
                    </div>

                    {/* View Stats Button */}
                    <Link 
                      to={`/playersStats/${player.player_id}`}
                      className="block w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-center py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      📊 View Stats
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {(!teamWithPlayers.players || teamWithPlayers.players.length === 0) && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-xl mb-4">No players found for this team</div>
              <Link 
                to="/teams" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
              >
                Back to Teams
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShowTeamWithPlayers;
