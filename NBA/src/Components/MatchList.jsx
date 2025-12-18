import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MatchList = () => {
  const [matches, setMatches] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editMatch, setEditMatch] = useState({});

  useEffect(() => {
    const fetchMatches = async () => {
      const response = await axios.get('http://localhost:8082/auth/matches');
      setMatches(response.data.Result);
    };
    fetchMatches();
  }, []);

  const handleEditClick = (index, match) => {
    setEditIndex(index);
    setEditMatch({ ...match });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditMatch({
      ...editMatch,
      [name]: value,
    });
  };

  const handleSaveClick = (index) => {
    const updatedMatches = [...matches];
    updatedMatches[index] = editMatch;
    setMatches(updatedMatches);
    setEditIndex(null);
  };
  

  const handleDelete = async (id) => {
    try {
      const result = await axios.delete(`http://localhost:8082/auth/delete_matches/${id}`);
      if (result.data.Status) {
        setMatches(matches.filter(matches => matches.id !== id));
        alert("match deleted successfully.");
      } else {
        alert(result.data.Error);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting the match.");
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Link to="/dashboard/add_match" className="btn btn-success bg-green-500  font-bold  text-white py-2 px-4 rounded">
          Add Match
        </Link>
      </div>
      <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
      <h2 className="text-2xl font-bold mb-4 text-center">Match List</h2>
      <table className="border-collapse border border-gray-500 w-full">
        <thead>
          <tr>
            <th className="border border-gray-600 px-4 py-2 text-center">Home Team VS Away Team</th>
            
            <th className="border border-gray-600 px-4 py-2 text-center">Score 1</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Score 2</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Win</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Lose</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Games #N</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Next Game Date</th>
            <th colSpan="2" className="border border-gray-600 px-4 py-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match, index) => (
            <tr key={match.id} className="hover:bg-gray-700">
              <td className="border border-gray-700 px-4 py-2 flex items-center">
                <img src={`http://localhost:8082/Images/${match.team_home_image}`} alt={`${match.team_home_name} logo`} className="w-8 h-8 mr-2" />
                {editIndex === index ? (
                  <input
                    type="text"
                    name="team_home_name"
                    value={editMatch.team_home_name}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.team_home_name
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 flex items-center">
                <img src={`http://localhost:8082/Images/${match.team_away_image}`} alt={`${match.team_away_name} logo`} className="w-8 h-8 mr-2" />
                {editIndex === index ? (
                  <input
                    type="text"
                    name="team_away_name"
                    value={editMatch.team_away_name}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.team_away_name
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="number"
                    name="score1"
                    value={editMatch.score1}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.score1
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="number"
                    name="score2"
                    value={editMatch.score2}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.score2
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="number"
                    name="win"
                    value={editMatch.win}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.win
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="number"
                    name="lose"
                    value={editMatch.lose}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                    
                  />
                ) : (
                  match.lose
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="number"
                    name="match_played"
                    value={editMatch.match_played}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  match.match_played
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <input
                    type="datetime-local"
                    name="match_date"
                    value={editMatch.match_date}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white border border-gray-600 px-2 py-1"
                  />
                ) : (
                  new Date(match.match_date).toLocaleString()
                )}
              </td>
              <td className="border border-gray-700 px-4 py-2 text-center">
                {editIndex === index ? (
                  <button onClick={() => handleSaveClick(index)} className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-3 rounded">
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEditClick(index, match)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded">
                    Edit
                  </button>
                )}
                
              </td>
              <td className="border border-gray-600 px-4 py-2 text-center">
                  <button onClick={() => handleDelete(match.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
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

export default MatchList;
