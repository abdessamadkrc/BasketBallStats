import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditPlayerStats = () => {
  const { id } = useParams();
  const [playerStats, setPlayerStats] = useState({
    PPG: "",
    RPG: "",
    APG: "",
    PIE: "",
    GP: "",
    MIN: "",
    PTS: "",
    FGM: "",
    FGA: "",
    FG_PCT: "",
    ThreePM: "",
    ThreePA: "",
    ThreeP_PCT: "",
    FTM: "",
    FTA: "",
    FT_PCT: "",
    OREB: "",
    DREB: "",
    REB: "",
    AST: "",
    TOV: "",
    STL: "",
    BLK: "",
    PF: "",
    FP: "",
    DD2: "",
    TD3: "",
    player_id: "",
  });
  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Fetching player data...");
    axios
      .get("http://localhost:8082/auth/players")
      .then((result) => {
        console.log("Players data:", result.data);
        if (result.data.Status) {
          setPlayers(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => {
        console.error("Error fetching Players data:", err);
      });

    console.log("Fetching playerSrars data...");
    axios
      .get(`http://localhost:8082/auth/playerStats/${id}`)
      .then((result) => {
        console.log("PlayerStats data:", result.data);
        const playerStatsData = result.data.Result[0];
        setPlayerStats({
            PPG: playerStatsData.PPG,
            RPG: playerStatsData.RPG,
            APG: playerStatsData.APG,
            PIE: playerStatsData.PIE,
          GP: playerStatsData.GP,
          MIN: playerStatsData.MIN,
          PTS: playerStatsData.PTS,
          FGM: playerStatsData.FGM,
          FGA: playerStatsData.FGA,
          FG_PCT: playerStatsData.FG_PCT,
          ThreePM: playerStatsData.ThreePM,
          ThreePA: playerStatsData.ThreePA,
          ThreeP_PCT: playerStatsData.ThreeP_PCT,
          FTM: playerStatsData.FTM,
          FTA: playerStatsData.FTA,
          FT_PCT: playerStatsData.FT_PCT,
          OREB: playerStatsData.OREB,
          DREB: playerStatsData.DREB,
          REB: playerStatsData.REB,
          AST: playerStatsData.AST,
          TOV: playerStatsData.TOV,
          STL: playerStatsData.STL,
          BLK: playerStatsData.BLK,
          PF: playerStatsData.PF,
          FP: playerStatsData.FP,
          DD2: playerStatsData.DD2,
          TD3: playerStatsData.TD3,
          player_id: playerStatsData.player_id,
        });
      })
      .catch((err) => {
        console.error("Error fetching playerStats data:", err);
        // Handle error more gracefully
        alert("Failed to fetch playerStats data. Please try again later.");
      });
  }, [id]);
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("PPG", playerStats.PPG);
    formData.append("RPG", playerStats.RPG);
    formData.append("APG", playerStats.APG);
    formData.append("PIE", playerStats.PIE);
    formData.append("GP", playerStats.GP);
    formData.append("MIN", playerStats.MIN);
    formData.append("PTS", playerStats.PTS);
    formData.append("FGM", playerStats.FGM);
    formData.append("FGA", playerStats.FGA);
    formData.append("FG_PCT", playerStats.FG_PCT);
    formData.append("ThreePM", playerStats.ThreePM);
    formData.append("ThreePA", playerStats.ThreePA);
    formData.append("ThreeP_PCT", playerStats.ThreeP_PCT);
    formData.append("FTM", playerStats.FTM);
    formData.append("FTA", playerStats.FTA);
    formData.append("FT_PCT", playerStats.FT_PCT);
    formData.append("OREB", playerStats.OREB);
    formData.append("DREB", playerStats.DREB);
    formData.append("REB", playerStats.REB);
    formData.append("AST", playerStats.AST);
    formData.append("TOV", playerStats.TOV);
    formData.append("STL", playerStats.STL);
    formData.append("BLK", playerStats.BLK);
    formData.append("PF", playerStats.PF);
    formData.append("FP", playerStats.FP);
    formData.append("DD2", playerStats.DD2);
    formData.append("TD3", playerStats.TD3);
    formData.append("player_id", playerStats.player_id);

    // Send PUT request to update player data
    axios
      .put(`http://localhost:8082/auth/edit_playerstats/${id}`, formData, {})
      .then((result) => {
        if (result.data.Status) {
          navigate("/dashboard/playerStats");
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => {
        console.error("Error updating player data:", err);
        alert("Failed to update player data. Please try again later.");
      });
  };

  return (
    <div className=" flex justify-center items-center   text-white h-full ">
      <div className="p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
        <h2 className="text-3xl font-bold mb-4" style={{ color: '#A473F5' }}>Edit player Stats</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 mb-6 md:grid-cols-2">
          <div className="mb-4">
  <label htmlFor="inputPPG" className="block text-sm font-medium text-white">
    Points per Game (PPG)
  </label>
  <input
    type="number"
    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
    id="inputPPG"
    value={playerStats.PPG}
    onChange={(e) => setPlayerStats({ ...playerStats, PPG: (e.target.value) })}
  />
</div>
<div className="mb-4">
  <label htmlFor="inputRPG" className="block text-sm font-medium text-white">
    Rebounds per Game (RPG)
  </label>
  <input
    type="number"
    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
    id="inputRPG"
    value={playerStats.RPG}
    onChange={(e) => setPlayerStats({ ...playerStats, RPG: (e.target.value) })}
  />
</div>
<div className="mb-4">
  <label htmlFor="inputAPG" className="block text-sm font-medium text-white">
    Assists per Game (APG)
  </label>
  <input
    type="number"
    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
    id="inputAPG"
    value={playerStats.APG}
    onChange={(e) => setPlayerStats({ ...playerStats, APG: (e.target.value) })}
  />
</div>
<div className="mb-4">
  <label htmlFor="inputPIE" className="block text-sm font-medium text-white">
    Player Impact Estimate (PIE)
  </label>
  <input
    type="number"
    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
    id="inputPIE"
    value={playerStats.PIE}
    onChange={(e) => setPlayerStats({ ...playerStats, PIE: (e.target.value) })}
  />
</div>
<div className="mb-4">
  <label htmlFor="inputGP" className="block text-sm font-medium text-white">
    Games Played (GP)
  </label>
  <input
    type="number"
    className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
    id="inputGP"
    value={playerStats.GP}
    onChange={(e) => setPlayerStats({ ...playerStats, GP: (e.target.value) })}
  />
</div>

      <div className="mb-4">
        <label
          htmlFor="inputMIN"
          className="block text-sm font-medium text-white "
        >
          Minutes Played (MIN)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputMIN"
          value={playerStats.MIN}
          onChange={(e) => setPlayerStats({ ...playerStats, MIN: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputPTS"
          className="block text-sm font-medium text-white "
        >
          Points (PTS)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputPTS"
          value={playerStats.PTS}
          onChange={(e) => setPlayerStats({ ...playerStats, PTS :(e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFGM"
          className="block text-sm font-medium text-white "
        >
          Field Goals Made (FGM)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFGM"
          value={playerStats.FGM}
          onChange={(e) => setPlayerStats({ ...playerStats, FGM: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFGA"
          className="block text-sm font-medium text-white "
        >
          Field Goals Attempted (FGA)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFGA"
          value={playerStats.FGA}
          onChange={(e) => setPlayerStats({ ...playerStats, FGA: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFG_PCT"
          className="block text-sm font-medium text-white "
        >
          Field Goal Percentage (FG_PCT)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5" 
          id="inputFG_PCT"
          value={playerStats.FG_PCT}
          onChange={(e) => setPlayerStats({ ...playerStats, FG_PCT: parseFloat(e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputThreePM"
          className="block text-sm font-medium text-white "
        >
          Three Pointers Made (ThreePM)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputThreePM"
          value={playerStats.ThreePM}
          onChange={(e) => setPlayerStats({ ...playerStats, ThreePM: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputThreePA"
          className="block text-sm font-medium text-white "
        >
          Three Pointers Attempted (ThreePA)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputThreePA"
          value={playerStats.ThreePA}
          onChange={(e) => setPlayerStats({ ...playerStats, ThreePA: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputThreeP_PCT"
          className="block text-sm font-medium text-white "
        >
          Three Point Percentage (ThreeP_PCT)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputThreeP_PCT"
          value={playerStats.ThreeP_PCT}
          onChange={(e) => setPlayerStats({ ...playerStats, ThreeP_PCT: parseFloat(e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFTM"
          className="block text-sm font-medium text-white "
        >
          Free Throws Made (FTM)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFTM"
          value={playerStats.FTM}
          onChange={(e) => setPlayerStats({ ...playerStats, FTM: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFTA"
          className="block text-sm font-medium text-white "
        >
          Free Throws Attempted (FTA)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFTA"
          value={playerStats.FTA}
          onChange={(e) => setPlayerStats({ ...playerStats, FTA: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFT_PCT"
          className="block text-sm font-medium text-white "
        >
          Free Throw Percentage (FT_PCT)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFT_PCT"
          value={playerStats.FT_PCT}
          onChange={(e) => setPlayerStats({ ...playerStats, FT_PCT: parseFloat(e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputOREB"
          className="block text-sm font-medium text-white "
        >
          Offensive Rebounds (OREB)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputOREB"
          value={playerStats.OREB}
          onChange={(e) => setPlayerStats({ ...playerStats, OREB: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputDREB"
          className="block text-sm font-medium text-white "
        >
          Defensive Rebounds (DREB)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputDREB"
          value={playerStats.DREB}
          onChange={(e) => setPlayerStats({ ...playerStats, DREB: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputREB"
          className="block text-sm font-medium text-white "
        >
          Total Rebounds (REB)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputREB"
          value={playerStats.REB}
          onChange={(e) => setPlayerStats({ ...playerStats, REB: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputAST"
          className="block text-sm font-medium text-white "
        >
          Assists (AST)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputAST"
          value={playerStats.AST}
          onChange={(e) => setPlayerStats({ ...playerStats, AST: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputTOV"
          className="block text-sm font-medium text-white "
        >
          Turnovers (TOV)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputTOV"
          value={playerStats.TOV}
          onChange={(e) => setPlayerStats({ ...playerStats, TOV: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputSTL"
          className="block text-sm font-medium text-white "
        >
          Steals (STL)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputSTL"
          value={playerStats.STL}
          onChange={(e) => setPlayerStats({ ...playerStats, STL: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputBLK"
          className="block text-sm font-medium text-white "
        >
          Blocks (BLK)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputBLK"
          value={playerStats.BLK}
          onChange={(e) => setPlayerStats({ ...playerStats, BLK: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputPF"
          className="block text-sm font-medium text-white "
        >
          Personal Fouls (PF)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputPF"
          value={playerStats.PF}
          onChange={(e) => setPlayerStats({ ...playerStats, PF: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputFP"
          className="block text-sm font-medium text-white "
        >
          Fantasy Points (FP)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputFP"
          value={playerStats.FP}
          onChange={(e) => setPlayerStats({ ...playerStats, FP: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputDD2"
          className="block text-sm font-medium text-white "
        >
          Double-Doubles (DD2)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
          id="inputDD2"
          value={playerStats.DD2}
          onChange={(e) => setPlayerStats({ ...playerStats, DD2: (e.target.value) })}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="inputTD3"
          className="block text-sm font-medium text-white "
        >
          Triple-Doubles (TD3)
        </label>
        <input
          type="number"
          className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5" 
          id="inputTD3"
          value={playerStats.TD3}
          onChange={(e) => setPlayerStats({ ...playerStats, TD3: (e.target.value) })}
        />
      </div>  
          
           
          {/* PLAYER  */}
          <div className="mb-4">
            <label
              htmlFor="inputPlayer"
              className="block text-sm font-medium text-white"
            >
              Player
            </label>
            <select
              id="inputPlayer"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              value={playerStats.player_id}
              onChange={(e) =>
                setPlayerStats({ ...playerStats, player_id: e.target.value })
              }
            >
              <option value="">Select Player</option>
              {players.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              Save Changes
            </button>
          </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPlayerStats;
