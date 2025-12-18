import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

const PlayersStats = () => {
  const [player, setPlayer] = useState(null);
  const [playerStats, setPlayerStats] = useState(null);
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlayerData = async () => {
      try {
        const playerResponse = await axios.get("http://localhost:8082/auth/players");
        const playerStatsResponse = await axios.get("http://localhost:8082/auth/playerstats");
        const teamResponse = await axios.get("http://localhost:8082/auth/teams");

        if (playerResponse.data.Status && playerStatsResponse.data.Status) {
          const playerData = playerResponse.data.Result[1];
          const playerStatsData = playerStatsResponse.data.Result.find(stat => stat.player_id === playerData.id);
          const teamData = teamResponse.data.Result.find(team => team.id === playerData.teams_id);

          setPlayer(playerData);
          setPlayerStats(playerStatsData);
          setTeam(teamData);
        } else {
          setError('Failed to fetch data');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayerData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!player || !playerStats || !team) {
    return <div>No player data available</div>;
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}/${year}`;
  };

  return (
    <div>
      <Navbar />
      <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
        <div className="player-info p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
          <div className="player-header flex flex-col items-center mb-6">
            <img
              src={`http://localhost:8082/Images/${player.image}`}
              alt={player.name}
              className="w-64 h-42 rounded-full"
            />
            <h2 className="text-2xl font-bold mb-2">{player.name} {player.nickname}</h2>
            <h3 className="text-lg font-medium mb-2">
              {team.name} | #{player.num} | {player.position}
            </h3>
            <button className="button-64">FOLLOW</button>
          </div>

          <div className="player-stats grid grid-cols-2 gap-6 mb-6">
            <table className="w-full border border-gray-600 px-4 py-2 text-center">
              <tbody>
                <tr>
                  <th className="p-2">Height</th>
                  <td className="p-2">{player.height}</td>
                </tr>
                <tr>
                  <th className="p-2">Weight</th>
                  <td className="p-2">{player.weight}</td>
                </tr>
                <tr>
                  <th className="p-2">Country</th>
                  <td className="p-2">{player.country}</td>
                </tr>
                <tr>
                  <th className="p-2">Age</th>
                  <td className="p-2">{player.age}</td>
                </tr>
                <tr>
                  <th className="p-2">Birthday</th>
                  <td className="p-2">{formatDate(player.birthday)}</td>
                </tr>
              </tbody>
            </table>
            <table className="w-full border border-gray-600 px-4 py-2 text-center">
              <tbody>
                <tr>
                  <th className="p-2">PPG</th>
                  <td className="p-2">{playerStats.PPG}</td>
                </tr>
                <tr>
                  <th className="p-2">RPG</th>
                  <td className="p-2">{playerStats.RPG}</td>
                </tr>
                <tr>
                  <th className="p-2">APG</th>
                  <td className="p-2">{playerStats.APG}</td>
                </tr>
                <tr>
                  <th className="p-2">PIE</th>
                  <td className="p-2">{playerStats.PIE}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="player-bio">
            <div className='border border-gray-600 px-4 py-2 text-center'>
              <h4 className="text-lg font-medium">Experience</h4>
              <p className="mb-2">{player.experience} Years</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayersStats;
