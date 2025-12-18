import axios from "axios";
import React, { useEffect, useState } from "react";
import Navbar from './Navbar';
import { Link } from "react-router-dom";
import Footer from "./Footer";

const PlayersList = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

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

    const fetchTeams = async () => {
      try {
        const result = await axios.get("http://localhost:8082/auth/teams");
        if (result.data.Status) {
          const teamsData = result.data.Result.reduce((acc, team) => {
            acc[team.id] = team.name;
            return acc;
          }, {});
          setTeams(teamsData);
        } else {
          alert(result.data.Error);
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred while fetching teams.");
      }
    };

    fetchPlayers();
    fetchTeams();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}/${year}`;
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredPlayers = players.filter(player => 
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.nickname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-5 mt-3">
      <Navbar /> <hr /> <br />
      <div className="flex justify-center mb-6">
        <h3 className="text-2xl font-bold text-white">Player List</h3>
      </div>
      <div className="flex justify-center mb-6">
        <input 
          type="text" 
          placeholder="Search by name or nickname" 
          value={searchTerm} 
          onChange={handleSearch} 
          className="px-4 py-2 border rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPlayers.map(player => (
          <Link key={player.id} to={`/playersStats/${player.player_id}`} className="flex flex-col items-center bg-gray-700 border-gray-200 rounded-lg shadow md:flex-row md:max-w-xl hover:bg-gray-800">
            <div className="relative">
              <img className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg" src={`http://localhost:8082/Images/${player.image}`} alt={player.name} />
              <div className="absolute left-7 flex items-center justify-center">
                <h5 className="text-2xl font-bold text-white">{player.name} {player.nickname}</h5>
              </div>
            </div>
            <div className="flex flex-col justify-between p-8 leading-normal text-center">
              <div>
                <p className="mb-3 font-normal text-white"><strong>Age:</strong> {player.age}</p>
                <p className="mb-3 font-normal text-white"><strong>Height:</strong> {player.height}</p>
                <p className="mb-3 font-normal text-white"><strong>Weight:</strong> {player.weight}</p>
                <p className="mb-3 font-normal text-white"><strong>Position:</strong> {player.position}</p>
                <p className="mb-3 font-normal text-white"><strong>Number:</strong> {player.num}</p>
                <p className="mb-3 font-normal text-white"><strong>Birthday:</strong> {formatDate(player.birthday)}</p>
                <p className="mb-3 font-normal text-white"><strong>Experience:</strong> {player.experience}</p>
                <p className="mb-3 font-normal text-white"><strong>Country:</strong> {player.country}</p>
                <p className="mb-3 font-normal text-white"><strong>Team:</strong> {teams[player.teams_id] || "N/A"}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default PlayersList;
