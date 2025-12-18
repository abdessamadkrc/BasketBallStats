import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { endpoints } from '../config/api';

const AddPlayerNew = () => {
  const [player, setPlayer] = useState({
    name: "",
    nickname: "",
    age: "",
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
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const result = await axios.get(endpoints.teams.list);
        if (result.data.Status) {
          setTeams(result.data.Result);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchTeams();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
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
    formData.append('image', player.image);

    axios.post(endpoints.players.add, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    })
    .then(result => {
      if(result.data.Status) {
        navigate('/dashboard/players');
      } else {
        alert(result.data.Error);
        setLoading(false);
      }
    })
    .catch(err => {
      console.log(err);
      alert('Failed to add player');
      setLoading(false);
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
          <h2 className="text-3xl font-bold">Add New Player</h2>
          <p className="text-green-100 mt-1">Fill in all the player details</p>
        </div>
        
        {/* Form */}
        <div className="p-8 bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Name */}
              <div>
                <label htmlFor="inputName" className="block mb-2 text-sm font-semibold text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputName"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3 transition"
                  value={player.name}
                  placeholder="Enter player name"
                  onChange={(e) => setPlayer({ ...player, name: e.target.value })}
                  required
                />
              </div>

              {/* Nickname */}
              <div>
                <label htmlFor="inputNickname" className="block mb-2 text-sm font-semibold text-gray-700">
                  Nickname
                </label>
                <input
                  type="text"
                  id="inputNickname"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.nickname}
                  placeholder="Enter nickname"
                  onChange={(e) => setPlayer({ ...player, nickname: e.target.value })}
                />
              </div>

              {/* Age */}
              <div>
                <label htmlFor="inputAge" className="block mb-2 text-sm font-semibold text-gray-700">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="inputAge"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.age}
                  placeholder="Enter age"
                  onChange={(e) => setPlayer({ ...player, age: e.target.value })}
                  required
                />
              </div>

              {/* Position */}
              <div>
                <label htmlFor="inputPosition" className="block mb-2 text-sm font-semibold text-gray-700">
                  Position <span className="text-red-500">*</span>
                </label>
                <select
                  id="inputPosition"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.position}
                  onChange={(e) => setPlayer({ ...player, position: e.target.value })}
                  required
                >
                  <option value="">Select Position</option>
                  <option value="Point Guard">Point Guard</option>
                  <option value="Shooting Guard">Shooting Guard</option>
                  <option value="Small Forward">Small Forward</option>
                  <option value="Power Forward">Power Forward</option>
                  <option value="Center">Center</option>
                </select>
              </div>

              {/* Height */}
              <div>
                <label htmlFor="inputHeight" className="block mb-2 text-sm font-semibold text-gray-700">
                  Height (cm) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputHeight"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.height}
                  placeholder="e.g., 196"
                  onChange={(e) => setPlayer({ ...player, height: e.target.value })}
                  required
                />
              </div>

              {/* Weight */}
              <div>
                <label htmlFor="inputWeight" className="block mb-2 text-sm font-semibold text-gray-700">
                  Weight (kg) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputWeight"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.weight}
                  placeholder="e.g., 87"
                  onChange={(e) => setPlayer({ ...player, weight: e.target.value })}
                  required
                />
              </div>

              {/* Number */}
              <div>
                <label htmlFor="inputNumber" className="block mb-2 text-sm font-semibold text-gray-700">
                  Jersey Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="inputNumber"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.num}
                  placeholder="Enter jersey number"
                  onChange={(e) => setPlayer({ ...player, num: e.target.value })}
                  required
                />
              </div>

              {/* Birthday */}
              <div>
                <label htmlFor="inputBirthday" className="block mb-2 text-sm font-semibold text-gray-700">
                  Birthday <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="inputBirthday"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.birthday}
                  onChange={(e) => setPlayer({ ...player, birthday: e.target.value })}
                  required
                />
              </div>

              {/* Experience */}
              <div>
                <label htmlFor="inputExperience" className="block mb-2 text-sm font-semibold text-gray-700">
                  Experience
                </label>
                <input
                  type="text"
                  id="inputExperience"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.experience}
                  placeholder="e.g., 5 years"
                  onChange={(e) => setPlayer({ ...player, experience: e.target.value })}
                />
              </div>

              {/* Country */}
              <div>
                <label htmlFor="inputCountry" className="block mb-2 text-sm font-semibold text-gray-700">
                  Country
                </label>
                <input
                  type="text"
                  id="inputCountry"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.country}
                  placeholder="Enter country"
                  onChange={(e) => setPlayer({ ...player, country: e.target.value })}
                />
              </div>

              {/* Team */}
              <div className="md:col-span-2">
                <label htmlFor="inputTeam" className="block mb-2 text-sm font-semibold text-gray-700">
                  Team <span className="text-red-500">*</span>
                </label>
                <select
                  id="inputTeam"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 block w-full p-3"
                  value={player.teams_id}
                  onChange={(e) => setPlayer({ ...player, teams_id: e.target.value })} 
                  required
                >
                  <option value="">Select a Team</option>
                  {teams.map(team => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </select>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label htmlFor="inputGroupFile01" className="block mb-2 text-sm font-semibold text-gray-700">
                  Player Photo <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="inputGroupFile01" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500">PNG, JPG, WEBP (MAX. 800x400px)</p>
                    </div>
                    <input 
                      id="inputGroupFile01" 
                      type="file" 
                      className="hidden"
                      name="image"
                      onChange={(e) => setPlayer({ ...player, image: e.target.files[0] })}
                      required
                    />
                  </label>
                </div>
              </div>
            </div>
            
            {/* Submit Button */}
            <div className="pt-6 border-t-2 border-gray-300">
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => navigate('/dashboard/players')}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg shadow transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Adding Player...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      Add Player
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

export default AddPlayerNew;


