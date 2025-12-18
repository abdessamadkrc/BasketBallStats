import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { endpoints } from '../config/api';

const MatchListOptimized = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoints.matches.list);
        if (response.data.Status) {
          setMatches(response.data.Result);
        } else {
          setError(response.data.Error);
        }
      } catch (err) {
        console.error('Error fetching matches:', err);
        setError('Failed to load matches');
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this match?')) {
      try {
        const result = await axios.delete(endpoints.matches.delete(id));
        if (result.data.Status) {
          setMatches(matches.filter(match => match.id !== id));
          alert("Match deleted successfully.");
        } else {
          alert(result.data.Error);
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while deleting the match.");
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Match Schedule</h2>
          <p className="text-gray-600">All scheduled and completed matches</p>
        </div>
        <Link 
          to="/dashboard/add_match" 
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
          Schedule Match
        </Link>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Matches List */}
      {!loading && matches.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {matches.map(match => {
            const homeWon = match.score1 > match.score2;
            
            return (
              <div 
                key={match.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                {/* Match Header */}
                <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white p-6">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-sm text-blue-200">
                      {formatDate(match.match_date)}
                    </div>
                    <div className="text-sm text-blue-200">
                      {formatTime(match.match_date)}
                    </div>
                  </div>
                </div>

                {/* Match Details */}
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-4 items-center">
                    {/* Home Team */}
                    <div className="flex items-center gap-3">
                      <img
                        src={`http://localhost:8082/Images/${match.team_home_image}`}
                        alt={match.team_home_name}
                        className="w-14 h-14 object-cover rounded-full border-2"
                        style={{ borderColor: homeWon ? '#10B981' : '#9CA3AF' }}
                        onError={(e) => {
                          e.target.src = '/Images/basketball-placeholder.png';
                        }}
                      />
                      <div>
                        <div className="font-bold text-gray-800">{match.team_home_name}</div>
                        <div className={`text-2xl font-bold ${homeWon ? 'text-green-600' : 'text-gray-600'}`}>
                          {match.score1}
                        </div>
                      </div>
                    </div>

                    {/* VS Divider */}
                    <div className="text-center">
                      <div className="text-gray-400 text-sm font-semibold">VS</div>
                    </div>

                    {/* Away Team */}
                    <div className="flex items-center gap-3 flex-row-reverse text-right">
                      <img
                        src={`http://localhost:8082/Images/${match.team_away_image}`}
                        alt={match.team_away_name}
                        className="w-14 h-14 object-cover rounded-full border-2"
                        style={{ borderColor: !homeWon ? '#10B981' : '#9CA3AF' }}
                        onError={(e) => {
                          e.target.src = '/Images/basketball-placeholder.png';
                        }}
                      />
                      <div>
                        <div className="font-bold text-gray-800">{match.team_away_name}</div>
                        <div className={`text-2xl font-bold ${!homeWon ? 'text-green-600' : 'text-gray-600'}`}>
                          {match.score2}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Match Stats */}
                  <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Wins</div>
                      <div className="font-semibold text-gray-800">{match.win || 0}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Losses</div>
                      <div className="font-semibold text-gray-800">{match.lose || 0}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Games Played</div>
                      <div className="font-semibold text-gray-800">{match.match_played || 0}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Match ID</div>
                      <div className="font-semibold text-gray-800">#{match.id}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                    <button 
                      onClick={() => handleDelete(match.id)}
                      className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-2 px-4 rounded-lg text-center font-semibold transition"
                    >
                      Delete Match
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : !loading ? (
        <div className="text-center py-20 text-gray-500">
          No matches found. Schedule a match to get started.
        </div>
      ) : null}
    </div>
  );
};

export default MatchListOptimized;


