import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { endpoints } from '../config/api';

const AddMatchOptimized = () => {
  const [teams, setTeams] = useState([]);
  const [formData, setFormData] = useState({
    team_home: '',
    team_away: '',
    score1: '',
    score2: '',
    win: '',
    lose: '',
    match_played: '',
    match_date: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await axios.get(endpoints.teams.list);
        if (response.data.Status) {
          setTeams(response.data.Result);
        }
      } catch (err) {
        console.error('Error fetching teams:', err);
      }
    };
    fetchTeams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(endpoints.matches.add, formData);
      if (response.data.Status) {
        navigate('/dashboard/matches');
      } else {
        alert(response.data.Error);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error adding match:', error);
      alert('Failed to schedule match');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6">
          <h2 className="text-3xl font-bold">Schedule Match</h2>
          <p className="text-purple-100 mt-1">Schedule a new basketball match</p>
        </div>
        
        {/* Form */}
        <div className="p-8 bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Teams Selection */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="team_home" className="block mb-2 text-sm font-semibold text-gray-700">
                  Home Team <span className="text-red-500">*</span>
                </label>
                <select
                  id="team_home"
                  name="team_home"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.team_home}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Home Team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="team_away" className="block mb-2 text-sm font-semibold text-gray-700">
                  Away Team <span className="text-red-500">*</span>
                </label>
                <select
                  id="team_away"
                  name="team_away"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.team_away}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Away Team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Scores */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="score1" className="block mb-2 text-sm font-semibold text-gray-700">
                  Home Score <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="score1"
                  name="score1"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.score1}
                  placeholder="Enter home score"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="score2" className="block mb-2 text-sm font-semibold text-gray-700">
                  Away Score <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="score2"
                  name="score2"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.score2}
                  placeholder="Enter away score"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Match Stats */}
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <label htmlFor="win" className="block mb-2 text-sm font-semibold text-gray-700">
                  Wins
                </label>
                <input
                  type="number"
                  id="win"
                  name="win"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.win}
                  placeholder="0"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="lose" className="block mb-2 text-sm font-semibold text-gray-700">
                  Losses
                </label>
                <input
                  type="number"
                  id="lose"
                  name="lose"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.lose}
                  placeholder="0"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="match_played" className="block mb-2 text-sm font-semibold text-gray-700">
                  Games Played
                </label>
                <input
                  type="number"
                  id="match_played"
                  name="match_played"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                  value={formData.match_played}
                  placeholder="1"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Match Date */}
            <div>
              <label htmlFor="match_date" className="block mb-2 text-sm font-semibold text-gray-700">
                Match Date & Time <span className="text-red-500">*</span>
              </label>
              <input
                type="datetime-local"
                id="match_date"
                name="match_date"
                className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full p-3"
                value={formData.match_date}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t-2 border-gray-300">
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => navigate('/dashboard/matches')}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg shadow transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                      Schedule Match
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMatchOptimized;


