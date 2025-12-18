import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import Navbar from './Navbar';
import Footer from './Footer';
import { endpoints } from '../config/api';

const PlayerStatsNew = () => {
  const { playerId } = useParams();
  const [playerStats, setPlayerStats] = useState(null);
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch player stats using the new endpoint
        const statsResponse = await axios.get(endpoints.playerStats.byPlayer(playerId));
        
        if (statsResponse.data.Status && statsResponse.data.Result) {
          setPlayerStats(statsResponse.data.Result);
          
          // Extract player info from the response
          setPlayer({
            id: statsResponse.data.Result.player_id,
            name: statsResponse.data.Result.name,
            nickname: statsResponse.data.Result.nickname,
            position: statsResponse.data.Result.position,
            num: statsResponse.data.Result.num,
            image: statsResponse.data.Result.image,
            team_name: statsResponse.data.Result.team_name
          });
        } else {
          setError('No statistics found for this player');
        }

      } catch (err) {
        console.error('Error fetching player stats:', err);
        setError('Failed to load player statistics');
      } finally {
        setLoading(false);
      }
    };

    if (playerId) {
      fetchData();
    }
  }, [playerId]);

  const getPerformanceLevel = (value, type) => {
    if (type === 'percentage') {
      if (value >= 50) return { level: 'Excellent', color: 'text-green-400' };
      if (value >= 40) return { level: 'Good', color: 'text-yellow-400' };
      if (value >= 30) return { level: 'Average', color: 'text-orange-400' };
      return { level: 'Below Average', color: 'text-red-400' };
    }
    
    if (type === 'ppg') {
      if (value >= 25) return { level: 'Elite', color: 'text-green-400' };
      if (value >= 20) return { level: 'Excellent', color: 'text-blue-400' };
      if (value >= 15) return { level: 'Good', color: 'text-yellow-400' };
      if (value >= 10) return { level: 'Average', color: 'text-orange-400' };
      return { level: 'Below Average', color: 'text-red-400' };
    }

    if (type === 'rpg') {
      if (value >= 12) return { level: 'Elite', color: 'text-green-400' };
      if (value >= 8) return { level: 'Excellent', color: 'text-blue-400' };
      if (value >= 6) return { level: 'Good', color: 'text-yellow-400' };
      if (value >= 4) return { level: 'Average', color: 'text-orange-400' };
      return { level: 'Below Average', color: 'text-red-400' };
    }

    if (type === 'apg') {
      if (value >= 10) return { level: 'Elite', color: 'text-green-400' };
      if (value >= 7) return { level: 'Excellent', color: 'text-blue-400' };
      if (value >= 5) return { level: 'Good', color: 'text-yellow-400' };
      if (value >= 3) return { level: 'Average', color: 'text-orange-400' };
      return { level: 'Below Average', color: 'text-red-400' };
    }

    return { level: 'N/A', color: 'text-gray-400' };
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-white text-xl">Loading player statistics...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !playerStats) {
    return (
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="bg-red-900/20 border border-red-500 rounded-xl p-8 max-w-md mx-auto">
            <div className="text-red-400 text-6xl mb-4">⚠️</div>
            <p className="text-red-400 text-xl mb-6">{error || 'No statistics available'}</p>
            <div className="space-y-3">
              <Link 
                to="/playersList" 
                className="block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
              >
                Back to Players
              </Link>
              <Link 
                to="/teams" 
                className="block bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
              >
                View Teams
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const ppgLevel = getPerformanceLevel(parseFloat(playerStats.PPG || 0), 'ppg');
  const rpgLevel = getPerformanceLevel(parseFloat(playerStats.RPG || 0), 'rpg');
  const apgLevel = getPerformanceLevel(parseFloat(playerStats.APG || 0), 'apg');
  const fgLevel = getPerformanceLevel(parseFloat(playerStats.FG_PCT || 0), 'percentage');

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-purple-900/30"></div>
        <div className="relative container mx-auto px-6 py-16">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Player Photo */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={`http://localhost:8082/Images/${player.image}`}
                  alt={player.name}
                  className="w-40 h-40 lg:w-48 lg:h-48 object-cover rounded-full border-4 border-white shadow-2xl"
                  onError={(e) => {
                    e.target.src = '/Images/basketball-placeholder.png';
                  }}
                />
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full font-bold text-lg">
                  #{player.num}
                </div>
              </div>
            </div>

            {/* Player Info */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4">
                {player.name}
              </h1>
              {player.nickname && (
                <p className="text-2xl text-blue-300 mb-6">"{player.nickname}"</p>
              )}
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6">
                <div className="bg-blue-600/80 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold">
                  {player.position}
                </div>
                <div className="bg-purple-600/80 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold">
                  {player.team_name || 'Free Agent'}
                </div>
                <div className="bg-green-600/80 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold">
                  #{player.num}
                </div>
              </div>

              {/* Performance Overview */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{parseFloat(playerStats.PPG || 0).toFixed(1)}</div>
                  <div className="text-sm text-gray-300">PPG</div>
                  <div className={`text-xs font-semibold ${ppgLevel.color}`}>{ppgLevel.level}</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{parseFloat(playerStats.RPG || 0).toFixed(1)}</div>
                  <div className="text-sm text-gray-300">RPG</div>
                  <div className={`text-xs font-semibold ${rpgLevel.color}`}>{rpgLevel.level}</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{parseFloat(playerStats.APG || 0).toFixed(1)}</div>
                  <div className="text-sm text-gray-300">APG</div>
                  <div className={`text-xs font-semibold ${apgLevel.color}`}>{apgLevel.level}</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-white">{parseFloat(playerStats.FG_PCT || 0).toFixed(1)}%</div>
                  <div className="text-sm text-gray-300">FG%</div>
                  <div className={`text-xs font-semibold ${fgLevel.color}`}>{fgLevel.level}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['overview', 'shooting', 'advanced', 'totals'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mb-12">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Primary Stats */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-blue-200 text-sm font-semibold">Points Per Game</div>
                  <div className="text-4xl">🏀</div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">{parseFloat(playerStats.PPG || 0).toFixed(1)}</div>
                <div className="text-blue-100 text-sm">Primary scoring average</div>
                <div className={`text-xs font-semibold mt-2 ${ppgLevel.color}`}>{ppgLevel.level} Scorer</div>
              </div>

              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-green-200 text-sm font-semibold">Rebounds Per Game</div>
                  <div className="text-4xl">📊</div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">{parseFloat(playerStats.RPG || 0).toFixed(1)}</div>
                <div className="text-green-100 text-sm">Board control average</div>
                <div className={`text-xs font-semibold mt-2 ${rpgLevel.color}`}>{rpgLevel.level} Rebounder</div>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-purple-200 text-sm font-semibold">Assists Per Game</div>
                  <div className="text-4xl">🎯</div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">{parseFloat(playerStats.APG || 0).toFixed(1)}</div>
                <div className="text-purple-100 text-sm">Playmaking ability</div>
                <div className={`text-xs font-semibold mt-2 ${apgLevel.color}`}>{apgLevel.level} Passer</div>
              </div>

              <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-yellow-200 text-sm font-semibold">Player Efficiency</div>
                  <div className="text-4xl">⭐</div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">{parseFloat(playerStats.PIE || 0).toFixed(1)}</div>
                <div className="text-yellow-100 text-sm">Overall impact rating</div>
                <div className="text-xs font-semibold mt-2 text-yellow-300">Efficiency Score</div>
              </div>
            </div>
          )}

          {activeTab === 'shooting' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6 shadow-xl">
                <div className="text-orange-200 text-sm font-semibold mb-2">Field Goal %</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FG_PCT || 0).toFixed(1)}%</div>
                <div className="text-orange-100 text-sm mt-2">
                  {playerStats.FGM || 0} / {playerStats.FGA || 0} attempts
                </div>
                <div className={`text-xs font-semibold mt-2 ${fgLevel.color}`}>{fgLevel.level} Shooter</div>
              </div>

              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 shadow-xl">
                <div className="text-red-200 text-sm font-semibold mb-2">3-Point %</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.ThreeP_PCT || 0).toFixed(1)}%</div>
                <div className="text-red-100 text-sm mt-2">
                  {playerStats.ThreePM || 0} / {playerStats.ThreePA || 0} attempts
                </div>
                <div className="text-xs font-semibold mt-2 text-red-300">Long Range</div>
              </div>

              <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-6 shadow-xl">
                <div className="text-teal-200 text-sm font-semibold mb-2">Free Throw %</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FT_PCT || 0).toFixed(1)}%</div>
                <div className="text-teal-100 text-sm mt-2">
                  {playerStats.FTM || 0} / {playerStats.FTA || 0} attempts
                </div>
                <div className="text-xs font-semibold mt-2 text-teal-300">Clutch Shooting</div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 shadow-xl">
                <div className="text-indigo-200 text-sm font-semibold mb-2">Minutes Per Game</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.MIN || 0).toFixed(1)}</div>
                <div className="text-indigo-100 text-sm mt-2">Playing time</div>
                <div className="text-xs font-semibold mt-2 text-indigo-300">MPG</div>
              </div>

              <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-6 shadow-xl">
                <div className="text-pink-200 text-sm font-semibold mb-2">Games Played</div>
                <div className="text-4xl font-bold text-white">{playerStats.GP || 0}</div>
                <div className="text-pink-100 text-sm mt-2">Season appearances</div>
                <div className="text-xs font-semibold mt-2 text-pink-300">Availability</div>
              </div>

              <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl p-6 shadow-xl">
                <div className="text-cyan-200 text-sm font-semibold mb-2">True Shooting %</div>
                <div className="text-4xl font-bold text-white">
                  {playerStats.FGA > 0 ? 
                    ((parseFloat(playerStats.PTS || 0) / (2 * (parseFloat(playerStats.FGA || 0) + 0.44 * parseFloat(playerStats.FTA || 0))) * 100).toFixed(1)) : 
                    '0.0'
                  }%
                </div>
                <div className="text-cyan-100 text-sm mt-2">Shooting efficiency</div>
                <div className="text-xs font-semibold mt-2 text-cyan-300">TS%</div>
              </div>
            </div>
          )}

          {activeTab === 'advanced' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-lime-600 to-lime-700 rounded-xl p-6 shadow-xl">
                <div className="text-lime-200 text-sm font-semibold mb-2">Steals</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.STL || 0).toFixed(0)}</div>
                <div className="text-lime-100 text-sm mt-2">Defensive plays</div>
                <div className="text-xs font-semibold mt-2 text-lime-300">STL</div>
              </div>

              <div className="bg-gradient-to-br from-violet-600 to-violet-700 rounded-xl p-6 shadow-xl">
                <div className="text-violet-200 text-sm font-semibold mb-2">Blocks</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.BLK || 0).toFixed(0)}</div>
                <div className="text-violet-100 text-sm mt-2">Shot contests</div>
                <div className="text-xs font-semibold mt-2 text-violet-300">BLK</div>
              </div>

              <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-6 shadow-xl">
                <div className="text-amber-200 text-sm font-semibold mb-2">Turnovers</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.TOV || 0).toFixed(0)}</div>
                <div className="text-amber-100 text-sm mt-2">Ball control</div>
                <div className="text-xs font-semibold mt-2 text-amber-300">TOV</div>
              </div>

              <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-6 shadow-xl">
                <div className="text-emerald-200 text-sm font-semibold mb-2">Double-Doubles</div>
                <div className="text-4xl font-bold text-white">{playerStats.DD2 || 0}</div>
                <div className="text-emerald-100 text-sm mt-2">Versatile performances</div>
                <div className="text-xs font-semibold mt-2 text-emerald-300">DD2</div>
              </div>

              <div className="bg-gradient-to-br from-rose-600 to-rose-700 rounded-xl p-6 shadow-xl">
                <div className="text-rose-200 text-sm font-semibold mb-2">Triple-Doubles</div>
                <div className="text-4xl font-bold text-white">{playerStats.TD3 || 0}</div>
                <div className="text-rose-100 text-sm mt-2">Elite performances</div>
                <div className="text-xs font-semibold mt-2 text-rose-300">TD3</div>
              </div>

              <div className="bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl p-6 shadow-xl">
                <div className="text-gray-200 text-sm font-semibold mb-2">Personal Fouls</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.PF || 0).toFixed(0)}</div>
                <div className="text-gray-100 text-sm mt-2">Discipline</div>
                <div className="text-xs font-semibold mt-2 text-gray-300">PF</div>
              </div>

              <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl p-6 shadow-xl">
                <div className="text-slate-200 text-sm font-semibold mb-2">Fantasy Points</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FP || 0).toFixed(0)}</div>
                <div className="text-slate-100 text-sm mt-2">Fantasy value</div>
                <div className="text-xs font-semibold mt-2 text-slate-300">FP</div>
              </div>

              <div className="bg-gradient-to-br from-zinc-600 to-zinc-700 rounded-xl p-6 shadow-xl">
                <div className="text-zinc-200 text-sm font-semibold mb-2">Offensive Rebounds</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.OREB || 0).toFixed(0)}</div>
                <div className="text-zinc-100 text-sm mt-2">Second chances</div>
                <div className="text-xs font-semibold mt-2 text-zinc-300">OREB</div>
              </div>
            </div>
          )}

          {activeTab === 'totals' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 shadow-xl">
                <div className="text-indigo-200 text-sm font-semibold mb-2">Total Points</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.PTS || 0).toFixed(0)}</div>
                <div className="text-indigo-100 text-sm mt-2">Season total</div>
                <div className="text-xs font-semibold mt-2 text-indigo-300">PTS</div>
              </div>

              <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-6 shadow-xl">
                <div className="text-pink-200 text-sm font-semibold mb-2">Total Rebounds</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.REB || 0).toFixed(0)}</div>
                <div className="text-pink-100 text-sm mt-2">Season total</div>
                <div className="text-xs font-semibold mt-2 text-pink-300">REB</div>
              </div>

              <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl p-6 shadow-xl">
                <div className="text-cyan-200 text-sm font-semibold mb-2">Total Assists</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.AST || 0).toFixed(0)}</div>
                <div className="text-cyan-100 text-sm mt-2">Season total</div>
                <div className="text-xs font-semibold mt-2 text-cyan-300">AST</div>
              </div>

              <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6 shadow-xl">
                <div className="text-orange-200 text-sm font-semibold mb-2">Field Goals Made</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FGM || 0).toFixed(0)}</div>
                <div className="text-orange-100 text-sm mt-2">Successful shots</div>
                <div className="text-xs font-semibold mt-2 text-orange-300">FGM</div>
              </div>

              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 shadow-xl">
                <div className="text-red-200 text-sm font-semibold mb-2">Field Goals Attempted</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FGA || 0).toFixed(0)}</div>
                <div className="text-red-100 text-sm mt-2">Total shots</div>
                <div className="text-xs font-semibold mt-2 text-red-300">FGA</div>
              </div>

              <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-6 shadow-xl">
                <div className="text-teal-200 text-sm font-semibold mb-2">3-Pointers Made</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.ThreePM || 0).toFixed(0)}</div>
                <div className="text-teal-100 text-sm mt-2">Long range shots</div>
                <div className="text-xs font-semibold mt-2 text-teal-300">3PM</div>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 shadow-xl">
                <div className="text-purple-200 text-sm font-semibold mb-2">3-Pointers Attempted</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.ThreePA || 0).toFixed(0)}</div>
                <div className="text-purple-100 text-sm mt-2">Long range attempts</div>
                <div className="text-xs font-semibold mt-2 text-purple-300">3PA</div>
              </div>

              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 shadow-xl">
                <div className="text-green-200 text-sm font-semibold mb-2">Free Throws Made</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FTM || 0).toFixed(0)}</div>
                <div className="text-green-100 text-sm mt-2">Successful free throws</div>
                <div className="text-xs font-semibold mt-2 text-green-300">FTM</div>
              </div>

              <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-6 shadow-xl">
                <div className="text-yellow-200 text-sm font-semibold mb-2">Free Throws Attempted</div>
                <div className="text-4xl font-bold text-white">{parseFloat(playerStats.FTA || 0).toFixed(0)}</div>
                <div className="text-yellow-100 text-sm mt-2">Total free throws</div>
                <div className="text-xs font-semibold mt-2 text-yellow-300">FTA</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="container mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            to="/playersList" 
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105"
          >
            ← Back to Players
          </Link>
          <Link 
            to="/teams" 
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105"
          >
            View Teams
          </Link>
          <Link 
            to="/ranking" 
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105"
          >
            Team Standings
          </Link>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PlayerStatsNew;

