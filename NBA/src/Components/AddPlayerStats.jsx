import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddPlayerStats = () => {
  const [playerStats, setPlayerStats] = useState({
    player_id: "",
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
  });

  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const result = await axios.get("http://localhost:8082/auth/players");
        if (result.data.Status) {
          setPlayers(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while fetching players.");
      }
    };

    fetchPlayers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
  
    axios
      .post("http://localhost:8082/auth/add_playerstats", {
        player_id: playerStats.player_id,
        PPG: playerStats.PPG,
        RPG: playerStats.RPG,
        APG: playerStats.APG,
        PIE: playerStats.PIE,
        GP: playerStats.GP,
        MIN: playerStats.MIN,
        PTS: playerStats.PTS,
        FGM: playerStats.FGM,
        FGA: playerStats.FGA,
        FG_PCT: playerStats.FG_PCT,
        ThreePM: playerStats.ThreePM,
        ThreePA: playerStats.ThreePA,
        ThreeP_PCT: playerStats.ThreeP_PCT,
        FTM: playerStats.FTM,
        FTA: playerStats.FTA,
        FT_PCT: playerStats.FT_PCT,
        OREB: playerStats.OREB,
        DREB: playerStats.DREB,
        REB: playerStats.REB,
        AST: playerStats.AST,
        TOV: playerStats.TOV,
        STL: playerStats.STL,
        BLK: playerStats.BLK,
        PF: playerStats.PF,
        FP: playerStats.FP,
        DD2: playerStats.DD2,
        TD3: playerStats.TD3
      })
      .then((result) => {
        if (result.data.Status) {
          alert("Player statistics added successfully.");
          navigate("/dashboard/playerstats");
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => {
        console.error(err);
        alert("An error occurred while adding player statistics.");
      });
  };

  return (
    <div className="flex justify-center items-center text-white h-full">
      <div className="p-6 rounded-lg w-1/2 bg-gray-800 border border-gray-700">
        <h2 className="text-3xl font-bold mb-4">Add Player Statistics</h2>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="selectPlayer" className="block mb-2 text-sm font-medium text-white">
                Select Player
              </label>
              <select
                id="selectPlayer"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.player_id}
                onChange={(e) => setPlayerStats({ ...playerStats, player_id: e.target.value })}
                required
              >
                <option value="">Select Player</option>
                {players.map(player => (
                  <option key={player.id} value={player.id}>{player.name}</option>
                ))}
              </select>
            </div>

            {/* Add other fields for player statistics */}
            {/* Example: Points Per Game (PPG) */}
            <div>
              <label htmlFor="inputPPG" className="block mb-2 text-sm font-medium text-white">
                Points Per Game (PPG)
              </label>
              <input
                type="number"
                id="inputPPG"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.PPG}
                onChange={(e) => setPlayerStats({ ...playerStats, PPG: e.target.value })}
                placeholder="Enter PPG"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Rebounds Per Game (RPG) */}
            <div>
              <label htmlFor="inputRPG" className="block mb-2 text-sm font-medium text-white">
                Rebounds Per Game (RPG)
              </label>
              <input
                type="number"
                id="inputRPG"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.RPG}
                onChange={(e) => setPlayerStats({ ...playerStats, RPG: e.target.value })}
                placeholder="Enter RPG"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Assists Per Game (APG) */}
            <div>
              <label htmlFor="inputAPG" className="block mb-2 text-sm font-medium text-white">
                Assists Per Game (APG)
              </label>
              <input
                type="number"
                id="inputAPG"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.APG}
                onChange={(e) => setPlayerStats({ ...playerStats, APG: e.target.value })}
                placeholder="Enter APG"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Player Efficiency Rating (PIE) */}
            <div>
              <label htmlFor="inputPIE" className="block mb-2 text-sm font-medium text-white">
                Player Efficiency Rating (PIE)
              </label>
              <input
                type="number"
                id="inputPIE"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.PIE}
                onChange={(e) => setPlayerStats({ ...playerStats, PIE: e.target.value })}
                placeholder="Enter PIE"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Games Played (GP) */}
            <div>
              <label htmlFor="inputGP" className="block mb-2 text-sm font-medium text-white">
                Games Played (GP)
              </label>
              <input
                type="number"
                id="inputGP"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.GP}
                onChange={(e) => setPlayerStats({ ...playerStats, GP: e.target.value })}
                placeholder="Enter GP"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Minutes Per Game (MIN) */}
            <div>
              <label htmlFor="inputMIN" className="block mb-2 text-sm font-medium text-white">
                Minutes Per Game (MIN)
              </label>
              <input
                type="number"
                id="inputMIN"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.MIN}
                onChange={(e) => setPlayerStats({ ...playerStats, MIN: e.target.value })}
                placeholder="Enter MIN"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Points (PTS) */}
            <div>
              <label htmlFor="inputPTS" className="block mb-2 text-sm font-medium text-white">
                Points (PTS)
              </label>
              <input
                type="number"
                id="inputPTS"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.PTS}
                onChange={(e) => setPlayerStats({ ...playerStats, PTS: e.target.value })}
                placeholder="Enter PTS"
                required
              />
            </div>

            {/* Add more fields for other statistics */}
            {/* Example: Field Goals Made (FGM) */}
            <div>
              <label htmlFor="inputFGM" className="block mb-2 text-sm font-medium text-white">
                Field Goals Made (FGM)
              </label>
              <input
                type="number"
                id="inputFGM"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                value={playerStats.FGM}
                onChange={(e) => setPlayerStats({ ...playerStats, FGM: e.target.value })}
                placeholder="Enter FGM"
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputFGA"
                className="block text-sm font-medium text-white"
              >
                Field Goals Attempted (FGA)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFGA"
                value={playerStats.FGA}
                placeholder="Enter Field Goals Attempted"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FGA: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputFG_PCT"
                className="block text-sm font-medium text-white"
              >
                Field Goal Percentage (FG_PCT)
              </label>
              <input
                type="number"
                step="0.01"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFG_PCT"
                value={playerStats.FG_PCT}
                placeholder="Enter Field Goal Percentage"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FG_PCT: e.target.value })
                }
              />
            </div>

            
            <div className="mb-4">
              <label
                htmlFor="inputThreePM"
                className="block text-sm font-medium text-white"
              >
                Three-Point Field Goals Made (ThreePM)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputThreePM"
                value={playerStats.ThreePM}
                placeholder="Enter Three-Point Field Goals Made"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, ThreePM: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputThreePA"
                className="block text-sm font-medium text-white"
              >
                Three-Point Field Goals Attempted (ThreePA)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputThreePA"
                value={playerStats.ThreePA}
                placeholder="Enter Three-Point Field Goals Attempted"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, ThreePA: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputThreeP_PCT"
                className="block text-sm font-medium text-white"
              >
                Three-Point Percentage (ThreeP_PCT)
              </label>
              <input
                type="number"
                step="0.01"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputThreeP_PCT"
                value={playerStats.ThreeP_PCT}
                placeholder="Enter Three-Point Percentage"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, ThreeP_PCT: e.target.value })
                }
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="inputFTM"
                className="block text-sm font-medium text-white"
              >
                Free Throws Made (FTM)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFTM"
                value={playerStats.FTM}
                placeholder="Enter Free Throws Made"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FTM: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputFTA"
                className="block text-sm font-medium text-white"
              >
                Free Throws Attempted (FTA)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFTA"
                value={playerStats.FTA}
                placeholder="Enter Free Throws Attempted"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FTA: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputFT_PCT"
                className="block text-sm font-medium text-white"
              >
                Free Throw Percentage (FT_PCT)
              </label>
              <input
                type="number"
                step="0.01"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFT_PCT"
                value={playerStats.FT_PCT}
                placeholder="Enter Free Throw Percentage"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FT_PCT: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputOREB"
                className="block text-sm font-medium text-white"
              >
                Offensive Rebounds (OREB)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputOREB"
                value={playerStats.OREB}
                placeholder="Enter Offensive Rebounds"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, OREB: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputDREB"
                className="block text-sm font-medium text-white"
              >
                Defensive Rebounds (DREB)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputDREB"
                value={playerStats.DREB}
                placeholder="Enter Defensive Rebounds"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, DREB: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputREB"
                className="block text-sm font-medium text-white"
              >
                Total Rebounds (REB)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputREB"
                value={playerStats.REB}
                placeholder="Enter Total Rebounds"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, REB: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputAST"
                className="block text-sm font-medium text-white"
              >
                Assists (AST)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputAST"
                value={playerStats.AST}
                placeholder="Enter Assists"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, AST: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputTOV"
                className="block text-sm font-medium text-white"
              >
                Turnovers (TOV)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputTOV"
                value={playerStats.TOV}
                placeholder="Enter Turnovers"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, TOV: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputSTL"
                className="block text-sm font-medium text-white"
              >
                Steals (STL)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputSTL"
                value={playerStats.STL}
                placeholder="Enter Steals"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, STL: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputBLK"
                className="block text-sm font-medium text-white"
              >
                Blocks (BLK)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputBLK"
                value={playerStats.BLK}
                placeholder="Enter Blocks"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, BLK: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputPF"
                className="block text-sm font-medium text-white"
              >
                Personal Fouls (PF)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputPF"
                value={playerStats.PF}
                placeholder="Enter Personal Fouls"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, PF: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputFP"
                className="block text-sm font-medium text-white"
              >
                Fantasy Points (FP)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputFP"
                value={playerStats.FP}
                placeholder="Enter Fantasy Points"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, FP: e.target.value })
                }
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="inputDD2"
                className="block text-sm font-medium text-white"
              >
                Double-Doubles (DD2)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputDD2"
                value={playerStats.DD2}
                placeholder="Enter Double-Doubles"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, DD2: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="inputTD3"
                className="block text-sm font-medium text-white"
              >
                Triple-Doubles (TD3)
              </label>
              <input
                type="number"
                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                id="inputTD3"
                value={playerStats.TD3}
                placeholder="Enter Triple-Doubles"
                onChange={(e) =>
                  setPlayerStats({ ...playerStats, TD3: e.target.value })
                }
              />
            </div>

            
          </div>
          <div>
            <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-500 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlayerStats;
