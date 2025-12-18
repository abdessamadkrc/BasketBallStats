import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Games.css';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import { endpoints } from '../config/api';


const GamesList = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoints.matches.list);
        
        if (response.data.Status) {
          setGames(response.data.Result);
          setError(null);
        } else {
          setError(response.data.Error || 'Failed to load games');
        }
      } catch (err) {
        console.error('Error fetching games:', err);
        setError('Failed to connect to server. Please make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchGames();
  }, []);

  return (
    <div className='px-5 mt-3 bg-gray-900 min-h-screen'>
      <Navbar />
      <hr />
      <br />
      
      <div className="container mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">Basketball Morocco 2024</h1>
          <h2 className="text-xl text-gray-400">Match Schedule</h2>
        </div>
        
        <div className="flex justify-center mb-6">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-full focus:outline-none hover:bg-blue-700 transition">
            MATCHES
          </button>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-700 rounded w-64 mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-gray-700 rounded-lg h-32"></div>
                ))}
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-400 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        ) : games.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {games.map((game) => (
              <div key={game.id} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <img 
                      className="w-16 h-16 mr-3 object-cover rounded-full" 
                      src={`http://localhost:8082/Images/${game.team_home_image}`} 
                      alt={`${game.team_home_name} logo`}
                      onError={(e) => {
                        e.target.src = '/Images/basketball-placeholder.png';
                      }}
                    />
                    <div>
                      <p className="text-white font-semibold">{game.team_home_name}</p>
                      <p className="text-blue-400 text-2xl font-bold">{game.score1}</p>
                    </div>
                  </div>
                  
                  <div className="text-gray-400 text-sm">VS</div>
                  
                  <div className="flex items-center flex-row-reverse">
                    <img 
                      className="w-16 h-16 ml-3 object-cover rounded-full" 
                      src={`http://localhost:8082/Images/${game.team_away_image}`} 
                      alt={`${game.team_away_name} logo`}
                      onError={(e) => {
                        e.target.src = '/Images/basketball-placeholder.png';
                      }}
                    />
                    <div className="text-right">
                      <p className="text-white font-semibold">{game.team_away_name}</p>
                      <p className="text-blue-400 text-2xl font-bold">{game.score2}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center border-t border-gray-600 pt-4">
                  <div className="text-gray-400 text-sm">
                    <div>{new Date(game.match_date).toLocaleDateString('en-US', { 
                      weekday: 'short',
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}</div>
                    <div>{new Date(game.match_date).toLocaleTimeString('en-US', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}</div>
                  </div>
                  <Link to="/playerDetails">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-12">
            No matches scheduled. Check back later!
          </div>
        )}
      </div>
    </div>
  );
};
export default GamesList;
