import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css';

const TeamsWithPlayers = () => {
  const [teamsWithPlayers, setTeamsWithPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8082/auth/teams_with_players')
      .then(response => {
        if (response.data.Status) {
          setTeamsWithPlayers(response.data.teamsWithPlayers);
        } else {
          setError('Failed to fetch data');
        }
        setLoading(false);
      })
      .catch(error => {
        setError('Error fetching teams with players');
        setLoading(false);
        console.error('Error fetching teams with players:', error);
      });
  }, []);

  if (loading) return <p className='text-white'>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <div className="flex justify-center mb-4 " >
        <h3 className="text-2xl font-bold text-white">Team Members</h3>
      </div>
      
      <div className="bg-gray-800 text-white p-4 rounded-lg overflow-hidden">
    <table className="border-collapse border border-gray-500 w-full">
        <thead>
          <tr>
            <th className="border border-gray-600 px-4 py-2 text-center">Members</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Team Name</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Team image</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Head Coach</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Assistant Head Coach</th>
            <th className="border border-gray-600 px-4 py-2 text-center">Trainer</th>
            
          </tr>
        </thead>
        <tbody>
          
          {teamsWithPlayers.length > 0 ? (
            teamsWithPlayers.map(team => (
              
              <tr key={team.team_id}>
                <td className="border border-gray-700 px-4 py-2 text-center">
                  {team.players.length > 0 ? (
                    <ul>
                    {team.players.map(player => (
                      <li key={player.player_id} className="flex items-center mb-2">
                        <img
                          src={`http://localhost:8082/Images/${player.player_image}`}
                          alt={player.player_name}
                          width="50"
                          className="mr-2 players_image"
                        />
                        <span>{player.player_name} {player.nickname} - {player.position} - {player.num}</span>
                      </li>
                    ))}
                  </ul>
                  ) : (
                    <p>No players found for this team.</p>  
                  )}
                </td>
                <td className="border border-gray-700 px-4 py-2 text-center font-bold">{team.team_name}</td>
                <td className="border border-gray-700 pl-20 py-2 text-center " >
                  <img
                    src={`http://localhost:8082/Images/${team.team_image}`}
                    alt={team.team_name}
                    className="teams_image "
                    width="100"
                  />
                </td>
                <td className="border border-gray-700 px-4 py-2 text-center">{team.HeadCoach}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{team.AsHeadCoach}</td>
                <td className="border border-gray-700 px-4 py-2 text-center">{team.Trainer}</td>
                
                
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="border border-gray-700 px-4 py-2 text-center">
                No teams found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      
    </div>
    </div>
  );
};  

export default TeamsWithPlayers;
