// src/AddMatch.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddMatch = () => {
  const [teams, setTeams] = useState([]);
  const [teamHome, setTeamHome] = useState('');
  const [teamAway, setTeamAway] = useState('');
  const [score1, setScore1] = useState('');
  const [score2, setScore2] = useState('');
  const [win, setWin] = useState('');
  const [lose, setLose] = useState('');
  const [matchPlayed, setMatchPlayed] = useState('');
  const [matchDate, setMatchDate] = useState('');

  useEffect(() => {
    const fetchTeams = async () => {
      const response = await axios.get('http://localhost:8082/auth/teams');
      setTeams(response.data.Result);
    };
    fetchTeams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8082/auth/add_match', {
        team_home: teamHome,
        team_away: teamAway,
        score1,
        score2,
        win,
        lose,
        match_played: matchPlayed,
        match_date: matchDate,
      });
      console.log(response.data);
      // Clear the form
      setTeamHome('');
      setTeamAway('');
      setScore1('');
      setScore2('');
      setWin('');
      setLose('');
      setMatchPlayed('');
      setMatchDate('');
    } catch (error) {
      console.error('There was an error!', error);
    }
  };

  return (
    <div className="flex justify-center items-center text-white h-full">
    <div className="p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
      <h2 className="text-3xl font-bold mb-4">Add Match</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="homeTeam" className="block text-sm font-medium text-white">
            Home Team
          </label>
          <select
            id="homeTeam"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={teamHome}
            onChange={(e) => setTeamHome(e.target.value)}
            required
          >
            <option value="">Select Home Team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>{team.name}</option>
            ))}
          </select>
        </div>
  
        <div className="mb-4">
          <label htmlFor="awayTeam" className="block text-sm font-medium text-white">
            Away Team
          </label>
          <select
            id="awayTeam"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={teamAway}
            onChange={(e) => setTeamAway(e.target.value)}
            required
          >
            <option value="">Select Away Team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>{team.name}</option>
            ))}
          </select>
        </div>
  
        <div className="mb-4">
          <label htmlFor="score1" className="block text-sm font-medium text-white">
            Score 1
          </label>
          <input
            type="number"
            id="score1"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={score1}
            onChange={(e) => setScore1(e.target.value)}
            required
          />
        </div>
  
        <div className="mb-4">
          <label htmlFor="score2" className="block text-sm font-medium text-white">
            Score 2
          </label>
          <input
            type="number"
            id="score2"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={score2}
            onChange={(e) => setScore2(e.target.value)}
            required
          />
        </div>
  
        <div className="mb-4">
          <label htmlFor="win" className="block text-sm font-medium text-white">
            Win
          </label>
          <input
            type="number"
            id="win"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={win}
            onChange={(e) => setWin(e.target.value)}
            required
          />
        </div>
  
        <div className="mb-4">
          <label htmlFor="lose" className="block text-sm font-medium text-white">
            Lose
          </label>
          <input
            type="number"
            id="lose"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={lose}
            onChange={(e) => setLose(e.target.value)}
            required
          />
        </div>
  
        <div className="mb-4">
          <label htmlFor="matchPlayed" className="block text-sm font-medium text-white">
            Match Played
          </label>
          <input
            type="number"
            id="matchPlayed"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={matchPlayed}
            onChange={(e) => setMatchPlayed(e.target.value)}
            required
          />
        </div>
  
        <div className="mb-4">
          <label htmlFor="matchDate" className="block text-sm font-medium text-white">
            Match Date
          </label>
          <input
            type="datetime-local"
            id="matchDate"
            className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
            value={matchDate}
            onChange={(e) => setMatchDate(e.target.value)}
            required
          />
        </div>
  
        <div>
          <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            Add Match
          </button>
        </div>
      </form>
     
    </div>
    
  </div>
  );
};

export default AddMatch;
