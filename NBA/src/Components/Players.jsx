import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './style.css';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState({});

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

  const handleDelete = async (id) => {
    try {
      const result = await axios.delete(`http://localhost:8082/auth/delete_player/${id}`);
      if (result.data.Status) {
        setPlayers(players.filter(player => player.id !== id));
        alert("Player deleted successfully.");
      } else {
        alert(result.data.Error);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting the player.");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}/${year}`;
};

  return (
    <div className="px-5 mt-3">
      <div className="flex justify-center mb-4">
        <h3 className="text-2xl font-bold text-white" >Player List</h3>
      </div>
      <div className="flex justify-end mb-4">
        <Link to="/dashboard/add_player" className="btn btn-success bg-green-500  font-bold  text-white py-2 px-4 rounded">
          Add Player  
        </Link>
      </div>
      <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
    <table className="border-collapse border border-gray-500 w-full">
          <thead>
            <tr>
              <th className="border border-gray-600 px-4 py-2 text-center">ID</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Name</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Nickname</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Image</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Age</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Height</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Weight</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Position</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Number</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Birthday</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Experience</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Country</th>
              <th className="border border-gray-600 px-4 py-2 text-center">Team</th>
              <th className="border border-gray-600 px-4 py-2 text-center" colSpan="2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {players.map(player => (
              <tr key={player.id}>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.id}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.name}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.nickname}</td>
                <td className="border border-gray-700 px-4 py-2 flex justify-center items-center">
                  <img
                    src={`http://localhost:8082/Images/${player.image}`}
                    alt={player.name}
                    className="players_image "
                  />
                </td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.age}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.height}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.weight}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.position}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.num}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{formatDate(player.birthday)}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.experience}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{player.country}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{teams[player.teams_id] || "N/A"}</td>
                <td className="border border-gray-600 px-4 py-2 text-center">
                  <Link to={`/dashboard/edit_player/${player.id}`} style={{ background: '#A473F5' }} className=" hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Edit
                  </Link>
                </td>
                <td className="border border-gray-600 px-4 py-2 text-center">
                  <button onClick={() => handleDelete(player.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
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

export default Players;
