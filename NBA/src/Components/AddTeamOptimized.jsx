import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { endpoints } from '../config/api';

const AddTeamOptimized = () => {
  const [teams, setTeams] = useState({
    name: "",
    HeadCoach: "",
    AsHeadCoach: "",
    Trainer: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData();
    formData.append('name', teams.name);
    formData.append('HeadCoach', teams.HeadCoach);
    formData.append('AsHeadCoach', teams.AsHeadCoach);
    formData.append('Trainer', teams.Trainer);
    formData.append('image', teams.image);

    axios.post(endpoints.teams.add, formData)
      .then(result => {
        if(result.data.Status) {
          navigate('/dashboard/teams');
        } else {
          alert(result.data.Error);
          setLoading(false);
        }
      })
      .catch(err => {
        console.log(err);
        alert('Failed to add team');
        setLoading(false);
      });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
          <h2 className="text-3xl font-bold">Add New Team</h2>
          <p className="text-blue-100 mt-1">Create a new basketball team</p>
        </div>
        
        {/* Form */}
        <div className="p-8 bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Team Name */}
            <div>
              <label htmlFor="inputName" className="block mb-2 text-sm font-semibold text-gray-700">
                Team Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="inputName"
                className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                value={teams.name}
                placeholder="Enter team name"
                onChange={(e) => setTeams({ ...teams, name: e.target.value })}
                required
              />
            </div>

            {/* Coaching Staff Grid */}
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <label htmlFor="inputHeadCoach" className="block mb-2 text-sm font-semibold text-gray-700">
                  Head Coach <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputHeadCoach"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                  value={teams.HeadCoach}
                  placeholder="Enter head coach name"
                  onChange={(e) => setTeams({ ...teams, HeadCoach: e.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="inputsAsHeadCoach" className="block mb-2 text-sm font-semibold text-gray-700">
                  Assistant Coach <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputAsHeadCoach"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                  value={teams.AsHeadCoach}
                  placeholder="Enter assistant coach"
                  onChange={(e) => setTeams({ ...teams, AsHeadCoach: e.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="inputTrainer" className="block mb-2 text-sm font-semibold text-gray-700">
                  Trainer <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="inputTrainer"
                  className="bg-white border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                  value={teams.Trainer}
                  placeholder="Enter trainer name"
                  onChange={(e) => setTeams({ ...teams, Trainer: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label htmlFor="inputGroupFile01" className="block mb-2 text-sm font-semibold text-gray-700">
                Team Logo <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center justify-center w-full">
                <label htmlFor="inputGroupFile01" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="mb-2 text-sm text-gray-500">Click to upload team logo</p>
                    <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
                  </div>
                  <input 
                    id="inputGroupFile01" 
                    type="file" 
                    className="hidden"
                    name="image"
                    onChange={(e) => setTeams({ ...teams, image: e.target.files[0] })}
                    required
                  />
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t-2 border-gray-300">
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => navigate('/dashboard/teams')}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg shadow transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Adding Team...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      Add Team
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

export default AddTeamOptimized;


