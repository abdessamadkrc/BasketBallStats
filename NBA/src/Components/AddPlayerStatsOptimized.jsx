import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { endpoints } from '../config/api';

const AddPlayerStatsOptimized = () => {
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
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const result = await axios.get(endpoints.players.list);
        if (result.data.Status) {
          setPlayers(result.data.Result);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchPlayers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post(endpoints.playerStats.add, playerStats)
      .then((result) => {
        if (result.data.Status) {
          alert("Player statistics added successfully.");
          navigate("/dashboard/playerstats");
        } else {
          alert(result.data.Error);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("An error occurred while adding player statistics.");
        setLoading(false);
      });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6">
          <h2 className="text-3xl font-bold">Add Player Statistics</h2>
          <p className="text-indigo-100 mt-1">Enter player performance data</p>
        </div>

        {/* Form - Using Tabs for Organization */}
        <div className="p-8 bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Player Selection */}
            <div>
              <label htmlFor="selectPlayer" className="block mb-3 text-sm font-semibold text-gray-700">
                Select Player <span className="text-red-500">*</span>
              </label>
              <select
                id="selectPlayer"
                className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-3"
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

            {/* Section 1: Per Game Stats */}
            <div className="border-2 border-gray-200 rounded-lg p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Per Game Statistics</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label htmlFor="inputPPG" className="block mb-2 text-sm font-semibold text-gray-700">
                    Points Per Game (PPG)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="inputPPG"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.PPG}
                    onChange={(e) => setPlayerStats({ ...playerStats, PPG: e.target.value })}
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label htmlFor="inputRPG" className="block mb-2 text-sm font-semibold text-gray-700">
                    Rebounds Per Game (RPG)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="inputRPG"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.RPG}
                    onChange={(e) => setPlayerStats({ ...playerStats, RPG: e.target.value })}
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label htmlFor="inputAPG" className="block mb-2 text-sm font-semibold text-gray-700">
                    Assists Per Game (APG)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="inputAPG"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.APG}
                    onChange={(e) => setPlayerStats({ ...playerStats, APG: e.target.value })}
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label htmlFor="inputPIE" className="block mb-2 text-sm font-semibold text-gray-700">
                    Player Efficiency (PIE)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="inputPIE"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.PIE}
                    onChange={(e) => setPlayerStats({ ...playerStats, PIE: e.target.value })}
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label htmlFor="inputGP" className="block mb-2 text-sm font-semibold text-gray-700">
                    Games Played (GP)
                  </label>
                  <input
                    type="number"
                    id="inputGP"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.GP}
                    onChange={(e) => setPlayerStats({ ...playerStats, GP: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputMIN" className="block mb-2 text-sm font-semibold text-gray-700">
                    Minutes Per Game
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="inputMIN"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.MIN}
                    onChange={(e) => setPlayerStats({ ...playerStats, MIN: e.target.value })}
                    placeholder="0.0"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Shooting Stats */}
            <div className="border-2 border-gray-200 rounded-lg p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Shooting Statistics</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label htmlFor="inputFGM" className="block mb-2 text-sm font-semibold text-gray-700">
                    Field Goals Made (FGM)
                  </label>
                  <input
                    type="number"
                    id="inputFGM"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FGM}
                    onChange={(e) => setPlayerStats({ ...playerStats, FGM: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputFGA" className="block mb-2 text-sm font-semibold text-gray-700">
                    Field Goals Attempted (FGA)
                  </label>
                  <input
                    type="number"
                    id="inputFGA"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FGA}
                    onChange={(e) => setPlayerStats({ ...playerStats, FGA: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputFG_PCT" className="block mb-2 text-sm font-semibold text-gray-700">
                    Field Goal % (FG%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="inputFG_PCT"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FG_PCT}
                    onChange={(e) => setPlayerStats({ ...playerStats, FG_PCT: e.target.value })}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label htmlFor="inputThreePM" className="block mb-2 text-sm font-semibold text-gray-700">
                    3-Pointers Made
                  </label>
                  <input
                    type="number"
                    id="inputThreePM"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.ThreePM}
                    onChange={(e) => setPlayerStats({ ...playerStats, ThreePM: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputThreePA" className="block mb-2 text-sm font-semibold text-gray-700">
                    3-Pointers Attempted
                  </label>
                  <input
                    type="number"
                    id="inputThreePA"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.ThreePA}
                    onChange={(e) => setPlayerStats({ ...playerStats, ThreePA: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputThreeP_PCT" className="block mb-2 text-sm font-semibold text-gray-700">
                    3-Point % (3P%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="inputThreeP_PCT"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.ThreeP_PCT}
                    onChange={(e) => setPlayerStats({ ...playerStats, ThreeP_PCT: e.target.value })}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label htmlFor="inputFTM" className="block mb-2 text-sm font-semibold text-gray-700">
                    Free Throws Made
                  </label>
                  <input
                    type="number"
                    id="inputFTM"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FTM}
                    onChange={(e) => setPlayerStats({ ...playerStats, FTM: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputFTA" className="block mb-2 text-sm font-semibold text-gray-700">
                    Free Throws Attempted
                  </label>
                  <input
                    type="number"
                    id="inputFTA"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FTA}
                    onChange={(e) => setPlayerStats({ ...playerStats, FTA: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputFT_PCT" className="block mb-2 text-sm font-semibold text-gray-700">
                    Free Throw % (FT%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="inputFT_PCT"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FT_PCT}
                    onChange={(e) => setPlayerStats({ ...playerStats, FT_PCT: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Advanced Stats */}
            <div className="border-2 border-gray-200 rounded-lg p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Advanced Statistics</h3>
              <div className="grid gap-4 md:grid-cols-4">
                <div>
                  <label htmlFor="inputPTS" className="block mb-2 text-sm font-semibold text-gray-700">
                    Total Points
                  </label>
                  <input
                    type="number"
                    id="inputPTS"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.PTS}
                    onChange={(e) => setPlayerStats({ ...playerStats, PTS: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputREB" className="block mb-2 text-sm font-semibold text-gray-700">
                    Total Rebounds
                  </label>
                  <input
                    type="number"
                    id="inputREB"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.REB}
                    onChange={(e) => setPlayerStats({ ...playerStats, REB: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputAST" className="block mb-2 text-sm font-semibold text-gray-700">
                    Assists
                  </label>
                  <input
                    type="number"
                    id="inputAST"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.AST}
                    onChange={(e) => setPlayerStats({ ...playerStats, AST: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputSTL" className="block mb-2 text-sm font-semibold text-gray-700">
                    Steals
                  </label>
                  <input
                    type="number"
                    id="inputSTL"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.STL}
                    onChange={(e) => setPlayerStats({ ...playerStats, STL: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputBLK" className="block mb-2 text-sm font-semibold text-gray-700">
                    Blocks
                  </label>
                  <input
                    type="number"
                    id="inputBLK"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.BLK}
                    onChange={(e) => setPlayerStats({ ...playerStats, BLK: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputTOV" className="block mb-2 text-sm font-semibold text-gray-700">
                    Turnovers
                  </label>
                  <input
                    type="number"
                    id="inputTOV"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.TOV}
                    onChange={(e) => setPlayerStats({ ...playerStats, TOV: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputPF" className="block mb-2 text-sm font-semibold text-gray-700">
                    Personal Fouls
                  </label>
                  <input
                    type="number"
                    id="inputPF"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.PF}
                    onChange={(e) => setPlayerStats({ ...playerStats, PF: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputFP" className="block mb-2 text-sm font-semibold text-gray-700">
                    Fantasy Points
                  </label>
                  <input
                    type="number"
                    id="inputFP"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.FP}
                    onChange={(e) => setPlayerStats({ ...playerStats, FP: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputDD2" className="block mb-2 text-sm font-semibold text-gray-700">
                    Double-Doubles
                  </label>
                  <input
                    type="number"
                    id="inputDD2"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.DD2}
                    onChange={(e) => setPlayerStats({ ...playerStats, DD2: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div>
                  <label htmlFor="inputTD3" className="block mb-2 text-sm font-semibold text-gray-700">
                    Triple-Doubles
                  </label>
                  <input
                    type="number"
                    id="inputTD3"
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    value={playerStats.TD3}
                    onChange={(e) => setPlayerStats({ ...playerStats, TD3: e.target.value })}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t-2 border-gray-300">
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => navigate('/dashboard/playerstats')}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg shadow transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Adding Stats...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      Add Statistics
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

export default AddPlayerStatsOptimized;


