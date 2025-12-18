import axios from "axios";
import React, { useEffect, useState } from "react";
import './style.css';

const TeamCoaches = () => {
  
  
  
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
  
   
  
    return (
      <div className="px-5 mt-3 ">
        <div className="flex justify-center mb-4 " >
          <h3 className="text-2xl font-bold text-white">Team Coaches List</h3>
        </div>
        
        <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
    <table className="border-collapse border border-gray-500 w-full">
        <thead>
          <tr>
            <th className="border border-gray-600 px-4 py-2 text-center">Name</th>
            <th className="border border-gray-600 px-4 py-2 text-center">HeadCoach</th>
            <th className="border border-gray-600 px-4 py-2 text-center">AsHeadCoach</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Trainer</th>
            
            
          </tr>
        </thead>
        <tbody>
          {teams.map(team => (
            <tr key={team.id}>
              <td className="border border-gray-700 px-4 py-2 text-center">{team.name}</td>
              <td className="border border-gray-700 px-4 py-2 text-center">{team.HeadCoach}</td>
              <td className="border border-gray-700 px-4 py-2 text-center">{team.AsHeadCoach}</td>
              <td className="border border-gray-700 px-4 py-2 text-center">{team.Trainer}</td>
              </tr>
              
     
  ))}
              
        </tbody>
      </table>
  
        </div>
      </div>
    );
  };
  
  
  
  

export default TeamCoaches
