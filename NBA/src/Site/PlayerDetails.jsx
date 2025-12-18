import axios from "axios";
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";


const PlayerDetails = () => {
  const [playerStats, setPlayerStats] = useState([]);
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsResult = await axios.get("http://localhost:8082/auth/playerStats");
        const playersResult = await axios.get("http://localhost:8082/auth/players");
        const teamsResult = await axios.get("http://localhost:8082/auth/teams");

        if (statsResult.data.Status) {
          setPlayerStats(statsResult.data.Result);
        } else {
          alert(statsResult.data.Error);
        }

        if (playersResult.data.Status) {
          setPlayers(playersResult.data.Result);
        } else {
          alert(playersResult.data.Error);
        }

        if (teamsResult.data.Status) {
          const teamsData = teamsResult.data.Result.reduce((acc, team) => {
            acc[team.id] = team.name;
            return acc;
          }, {});
          setTeams(teamsData);
        } else {
          alert(teamsResult.data.Error);
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while fetching data.");
      }
    };

    fetchData();
  }, []);



  return (
    <div className="px-5 mt-3">
        <Navbar/>
        <br />
        <div className="flex justify-center mb-4">
        <h3 className="text-xl font-bold text-white">Match Stats For Individuals</h3>
      </div>
      <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
        <table className="border-collapse border border-gray-500 w-half text-xs">
          <thead>
            <tr>
              
              <th className="border border-gray-600 px-4 py-2 text-center">Name</th>
             
              <th className="border border-gray-600 px-4 py-2 text-center">Image</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Position</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Number</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Team</th>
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
             
            </tr>
          </thead>
          <tbody>
            {players.map(player => {
              const playerStat = playerStats.find(stat => stat.player_id === player.id);
              return (
                <tr key={player.id}>
                 
                  <td className="border border-gray-700 px-4 py-2 text-center">{player.name} {player.nickname}</td>
                  
                  <td className="border border-gray-700 px-4 py-2 flex justify-center items-center">
                    <img
                      src={`http://localhost:8082/Images/${player.image}`}
                      alt={player.name}
                      className=""
                    />
                  </td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{player.position}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{player.num}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{teams[player.teams_id] || "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.PPG : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.RPG : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.APG : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.PIE : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.GP : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.MIN : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.PTS : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FGM : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FGA : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FG_PCT : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.ThreePM : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.ThreePA : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.ThreeP_PCT : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FTM : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FTA : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.FT_PCT : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.OREB : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.DREB : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.REB : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.AST : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.TOV : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.STL : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.BLK : "0"}</td>
                  <td className="border border-gray-700 px-4 py-2 text-center">{playerStat ? playerStat.PF : "0"}</td>
                 
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlayerDetails;
