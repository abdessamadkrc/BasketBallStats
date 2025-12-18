import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link  } from "react-router-dom";
import './style.css';


const PlayerStats = () => {
  const [playerStats, setPlayerStats] = useState([]);
  const [players, setPlayers] = useState({});

  useEffect(() => {
    const fetchPlayerStats = async () => {
      try {
        const result = await axios.get("http://localhost:8082/auth/playerStats");
        if (result.data.Status) {
          setPlayerStats(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while fetching player stats.");
      }
    };
  
    const fetchPlayers = async () => {
      try {
        const result = await axios.get("http://localhost:8082/auth/players");
        if (result.data.Status) {
          const playersData = result.data.Result.reduce((acc, player) => {
            acc[player.id] = player.name;
            return acc;
          }, {});
          setPlayers(playersData);
        } else {
          alert(result.data.Error);
        }
      } catch (err) {
        console.error(err);
      }
    };
  
    fetchPlayerStats();
    fetchPlayers();
  }, []);

  const handleDelete = async (id) => {
    try {
      const result = await axios.delete(`http://localhost:8082/auth/delete_playerStats/${id}`);
      if (result.data.Status) {
        setPlayerStats(playerStats.filter(stat => stat.id !== id));
        alert("Player stats deleted successfully.");
      } else {
        alert(result.data.Error);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting player stats.");
    }
  };

  return (
    <div className="px-5 mt-3">
    <div className="flex justify-center mb-4">
      <h3 className="text-2xl font-bold text-white">PlayerStats List By Game</h3>
    </div>
    <div className="flex justify-end mb-4">
      <Link to="/dashboard/add_playerStats" className="btn btn-success bg-green-500  text-white py-2 px-4 rounded font-bold">
        Add playerStats
      </Link>
    </div>
    <div className="bg-gray-800 text-white text-sm rounded-lg overflow-hidden">
      
      <table className="border-collapse border border-gray-500 w-full ">
      <thead>
        <tr>
        <th className="border border-gray-600 px-4 py-2 text-center">Player</th>
        <th className="border border-gray-600 px-4 py-2 text-center">id</th>
        <th className="border border-gray-600 px-4 py-2 text-center">PPG</th>
        <th className="border border-gray-600 px-4 py-2 text-center">RPG</th>
        <th className="border border-gray-600 px-4 py-2 text-center">APG</th>
        <th className="border border-gray-600 px-4 py-2 text-center">PIE</th>
        <th className="border border-gray-600 px-4 py-2 text-center">GP</th>
              <th className="border border-gray-600 px-4 py-2 text-center">MIN</th>
              <th className="border border-gray-600 px-4 py-2 text-center">PTS</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FGM</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FGA</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FG%</th>
              <th className="border border-gray-600 px-4 py-2 text-center">3PM</th>
              <th className="border border-gray-600 px-4 py-2 text-center">3PA</th>
              <th className="border border-gray-600 px-4 py-2 text-center">3P%</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FTM</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FTA</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FT%</th>
              <th className="border border-gray-600 px-4 py-2 text-center">OREB</th>
              <th className="border border-gray-600 px-4 py-2 text-center">DREB</th>
              <th className="border border-gray-600 px-4 py-2 text-center">REB</th>
              <th className="border border-gray-600 px-4 py-2 text-center">AST</th>
              <th className="border border-gray-600 px-4 py-2 text-center">TOV</th>
              <th className="border border-gray-600 px-4 py-2 text-center">STL</th>
              <th className="border border-gray-600 px-4 py-2 text-center">BLK</th>
              <th className="border border-gray-600 px-4 py-2 text-center">PF</th>
              <th className="border border-gray-600 px-4 py-2 text-center">FP</th>
              <th className="border border-gray-600 px-4 py-2 text-center">DD2</th>
              <th className="border border-gray-600 px-4 py-2 text-center">TD3</th>
              
          <th className="border border-gray-600 px-4 py-2 text-center" colSpan="2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {playerStats.map(stats => (
          <tr key={stats.id}>
            <td className="border border-gray-700 px-4 py-2 text-center">{players[stats.player_id] || "N/A"}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.id}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.PPG}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.RPG}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.APG}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.PIE}</td>
             <td className="border border-gray-700 px-4 py-2 text-center">{stats.GP}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.MIN}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.PTS}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FGM}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FGA}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FG_PCT}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.ThreePM}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.ThreePA}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.ThreeP_PCT}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FTM}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FTA}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FT_PCT}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.OREB}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.DREB}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.REB}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.AST}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.TOV}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.STL}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.BLK}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.PF}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.FP}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.DD2}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{stats.TD3}</td>
                

            
            <td className="border border-gray-600 px-4 py-2 text-center">
      <Link to={`/dashboard/edit_playerStats/${stats.id}`} style={{ background: '#A473F5' }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Edit
      </Link>
    </td>
            <td className="border border-gray-600 px-4 py-2 text-center">
            <button onClick={() => handleDelete(stats.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
  Delete
</button>

            </td>
          </tr>
        ))}
      </tbody>
    </table>

      </div>
    </div>
  );
};

export default PlayerStats;


