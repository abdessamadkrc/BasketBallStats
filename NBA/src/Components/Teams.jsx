import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link  } from "react-router-dom";
import './style.css';



const Teams = () => {
  const [teams, setTeams] = useState([]);
  

  useEffect(() => {
    axios
      .get("http://localhost:8082/auth/teams")
      .then((result) => {
        if (result.data.Status) {
          setTeams(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8082/auth/delete_team/${id}`)
    .then(result => {
        if(result.data.Status) {
            window.location.reload();
        } else {
            alert(result.data.Error);
        }
    })
    .catch(err => console.log(err));
};


  return (
    <div className="px-5 mt-3 ">
      <div className="flex justify-center mb-4 " >
        <h3 className="text-2xl font-bold text-white  ">Team List</h3>
      </div>
      <div className="flex justify-end mb-4">
        <Link to="/dashboard/add_team" className="btn btn-success bg-green-500 text-white py-2 px-4 rounded font-bold">
          Add Team
        </Link>
      </div>
      <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
    <table className="border-collapse border border-gray-500 w-full">
      <thead>
        <tr>
          <th className="border border-gray-600 px-4 py-2 text-center">Name</th>
          <th className="border border-gray-600 px-4 py-2 text-center">HeadCoach</th>
          <th className="border border-gray-600 px-4 py-2 text-center">AsHeadCoach</th>
          <th className="border border-gray-600 px-4 py-2 text-center">Trainer</th>
          <th className="border border-gray-600 px-4 py-2 text-center">Image</th>
          <th className="border border-gray-600 px-4 py-2 text-center" colSpan="2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {teams.map(team => (
          <tr key={team.id}>
            <td className="border border-gray-700 px-4 py-2 text-center">{team.name}</td>
            <td className="border border-gray-700 px-4 py-2 text-center">{team.HeadCoach}</td>
            <td className="border border-gray-700 px-4 py-2 text-center">{team.AsHeadCoach}</td>
            <td className="border border-gray-700 px-4 py-2 text-center">{team.Trainer}</td>
            <td className="border border-gray-700 px-4 py-2 flex justify-center items-center ">
              <img
                src={`http://localhost:8082/Images/${team.image}`}
                alt={team.name}
                className="teams_image rounded-full"
              />
            </td>
            <td className="border border-gray-600 px-4 py-2 text-center">
      <Link to={`/dashboard/edit_team/${team.id}`} style={{ background: '#A473F5' }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Edit
      </Link>
    </td>
            <td className="border border-gray-600 px-4 py-2 text-center">
            <button onClick={() => handleDelete(team.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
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

export default Teams;


