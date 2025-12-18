import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditPlayer = () => {
  
  const { id } = useParams();
  const [player, setPlayer] = useState({
    name: "",
    nickname: "",
    age: 0,
    height: "",
    weight: "",
    position: "",
    num: "",
    birthday: "",
    experience: "",
    country: "",
    teams_id: "", 
    image: ""
  });
  const [teams, setTeams] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Fetching teams data...");
    axios.get("http://localhost:8082/auth/teams")
      .then(result => {
        console.log("Teams data:", result.data);
        if (result.data.Status) {
          setTeams(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch(err => {
        console.error("Error fetching teams data:", err);
        // Handle error more gracefully
        alert("Failed to fetch teams data. Please try again later.");
      });
    
    console.log("Fetching player data...");
    axios.get(`http://localhost:8082/auth/players/${id}`)
      .then(result => {
        console.log("Player data:", result.data);
        const playerData = result.data.Result[0];
        setPlayer({
          name: playerData.name,
          nickname: playerData.nickname,
          age: playerData.age,
          height: playerData.height,
          weight: playerData.weight,
          position: playerData.position,
          num: playerData.num,
          birthday: playerData.birthday,
          experience: playerData.experience,
          country: playerData.country,
          teams_id: playerData.teams_id,
          image: playerData.image
        });
      })
      .catch(err => {
        console.error("Error fetching player data:", err);
        // Handle error more gracefully
        alert("Failed to fetch player data. Please try again later.");
      });
  }, [id]);
  const handleSubmit = (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append('name', player.name);
    formData.append('nickname', player.nickname);
    formData.append('age', player.age);
    formData.append('height', player.height);
    formData.append('weight', player.weight);
    formData.append('position', player.position);
    formData.append('num', player.num);
    formData.append('birthday', player.birthday);
    formData.append('experience', player.experience);
    formData.append('country', player.country);
    formData.append('teams_id', player.teams_id);
    if (player.image instanceof File) {
      formData.append('image', player.image);
    }
  
    // Send PUT request to update player data
    axios.put(`http://localhost:8082/auth/edit_player/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        
      },
    })
      .then(result => {
        if (result.data.Status) {
          navigate('/dashboard/players'); // Navigate back to the players page
        } else {
          alert(result.data.Error);
        }
      })
      .catch(err => {
        console.error("Error updating player data:", err);
        // Handle error more gracefully
        alert("Failed to update player data. Please try again later.");
      });
  };
  

  return (
    <div className=" flex justify-center items-center   text-white h-full ">
    <div className="p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
        <h2 className="text-3xl font-bold mb-4 " style={{ color: '#A473F5' }}>Edit player</h2>
        <form onSubmit={handleSubmit}>
        <div className="grid gap-6 mb-6 md:grid-cols-2">


          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white ">
              Name
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputName"
              value={player.name}
              placeholder="Enter Name"
              onChange={(e) => setPlayer({ ...player, name: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputnickname" className="block text-sm font-medium text-white">
              Nickname
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputName"
              value={player.nickname}
              placeholder="Enter NickName"
              onChange={(e) => setPlayer({ ...player, nickname: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputAge" className="block text-sm font-medium text-white">
              Age
            </label>
            <input
              type="number"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputName"
              value={player.age}
              placeholder="Enter Age"
              onChange={(e) => setPlayer({ ...player, age: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white">
              Height
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputHeight"
              value={player.height}
              placeholder="Enter height"
              onChange={(e) => setPlayer({ ...player, height: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputweight" className="block text-sm font-medium text-white">
              weight
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputName"
              value={player.weight}
              placeholder="Enter weight"
              onChange={(e) => setPlayer({ ...player, weight: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputPosition" className="block text-sm font-medium text-white">
              Position
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputPosition"
              value={player.position}
              placeholder="Enter position"
              onChange={(e) => setPlayer({ ...player, position: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white">
              num
            </label>
            <input
              type="number"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputNum"
              value={player.num}
              placeholder="Enter num"
              onChange={(e) => setPlayer({ ...player, num: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white">
              Birthday
            </label>
            <input
              type="date"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5" 
              id="inputBirthday"
              value={player.birthday}
              placeholder="Enter birthday"
              onChange={(e) => setPlayer({ ...player, birthday: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white">
              Experience
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputExperience"
              value={player.experience}
              placeholder="Enter experience"
              onChange={(e) => setPlayer({ ...player, experience: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="inputName" className="block text-sm font-medium text-white">
              Country
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputCountry"
              value={player.country}
              placeholder="Enter country"
              onChange={(e) => setPlayer({ ...player, country: e.target.value })}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="inputTeam" className="block text-sm font-medium text-white">
              Team
            </label>
            <select
              id="inputTeam"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              value={player.teams_id}
              onChange={(e) => setPlayer({ ...player, teams_id: e.target.value })} 
            >
              <option value="">Select Team</option>
              {teams.map(team => (
                <option key={team.id} value={team.id}>{team.name}</option>
              ))}
            </select>
          </div>
         
          
          
            <input
              type="file"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputGroupFile01"
              name="image"
              onChange={(e) => setPlayer({ ...player, image: e.target.files[0] })}
            />

          
          <div className="col-12">
            <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 p-2.5 ">
              Save Changes
            </button>
          </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPlayer;
