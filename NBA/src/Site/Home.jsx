import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import { endpoints } from '../config/api';
import './style2.css';

const Home = () => {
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
          setGames([]);
        }
      } catch (err) {
        console.error('Error fetching games:', err);
        setError('Failed to connect to server. Please make sure the backend is running.');
        setGames([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchGames();
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/Images/basketball-pattern.svg')] bg-repeat opacity-10"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white">
              Moroccan Basketball Stats
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Your Source for Real-Time Basketball Analytics
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link 
                to="/gamesList"
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg font-bold text-lg transition transform hover:scale-105"
              >
                View Games
              </Link>
              <Link 
                to="/ranking"
                className="bg-transparent border-2 border-yellow-500 hover:bg-yellow-500 text-yellow-500 hover:text-gray-900 px-8 py-3 rounded-lg font-bold text-lg transition"
              >
                Check Standings
              </Link>
            </div>
          </div>

          {/* Featured Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-lg shadow-xl transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Total Teams</p>
                  <p className="text-3xl font-bold text-white">{games.length > 0 ? games.length + 10 : '12'}+</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-full p-3">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-600 to-green-800 p-6 rounded-lg shadow-xl transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-200 text-sm">Active Players</p>
                  <p className="text-3xl font-bold text-white">150+</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-full p-3">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-6 rounded-lg shadow-xl transform hover:scale-105 transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Matches Played</p>
                  <p className="text-3xl font-bold text-white">{games.length}</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-full p-3">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">

        <div className="">
          <div className="bg-gray-800 rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-bold mb-4">Recent Matches</h2>
            
            {loading ? (
              <div className="text-center text-white py-8">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-700 rounded w-3/4 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-700 rounded w-1/2 mx-auto"></div>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-8">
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
                  <div key={game.id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center flex-1">
                        <img
                          className="w-12 h-12 mr-3 object-cover rounded"
                          src={`http://localhost:8082/Images/${game.team_home_image}`}
                          alt={`${game.team_home_name}`}
                          onError={(e) => {
                            e.target.src = '/Images/basketball-placeholder.png';
                          }}
                        />
                        <div className="text-right">
                          <p className="text-white font-semibold">{game.team_home_name}</p>
                          <p className="text-gray-300">{game.score1}</p>
                        </div>
                      </div>
                      
                      <div className="text-center mx-4 text-gray-400">VS</div>
                      
                      <div className="flex items-center flex-1">
                        <div className="text-left">
                          <p className="text-white font-semibold">{game.team_away_name}</p>
                          <p className="text-gray-300">{game.score2}</p>
                        </div>
                        <img
                          className="w-12 h-12 ml-3 object-cover rounded"
                          src={`http://localhost:8082/Images/${game.team_away_image}`}
                          alt={`${game.team_away_name}`}
                          onError={(e) => {
                            e.target.src = '/Images/basketball-placeholder.png';
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="text-gray-400 text-sm border-t border-gray-600 pt-2 mt-2">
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
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                No matches found. Check back later!
              </div>
            )}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default Home;
