import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const AddTeam = () => {
    const [teams, setTeams] = useState({
        name: "",
        HeadCoach: "",
        AsHeadCoach: "",
        Trainer: "",
        image: "",
      });
      const navigate = useNavigate()
    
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
    
      const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData();
        formData.append('name', teams.name);
        formData.append('HeadCoach', teams.HeadCoach);
        formData.append('AsHeadCoach', teams.AsHeadCoach);
        formData.append('Trainer', teams.Trainer);
        formData.append('image', teams.image);
        
        console.log("Form Data:", formData);
    
        axios.post('http://localhost:8082/auth/add_team', formData)
        .then(result => {
            if(result.data.Status) {
                navigate('/dashboard/teams')
            } else {
                alert(result.data.Error)
            }
        })
        .catch(err => console.log(err))
      }

    return (
        <div className=" flex justify-center items-center h-3/4  text-white">
        <div className="p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
          <h2 className="text-3xl font-bold mb-4">Add Team</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="inputName" className="block text-sm font-medium text-white">
                Name
              </label>
              <input
                type="text"
                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
                id="inputName"
                value={teams.name}
                placeholder="Enter Name"
                onChange={(e) => setTeams({ ...teams, name: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="inputHeadCoach" className="block text-sm font-medium text-white">
              HeadCoach
              </label>
              <input
                type="text"
                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
                id="inputHeadCoach"
                value={teams.HeadCoach}
                placeholder="Enter HeadCoach"
                onChange={(e) => setTeams({ ...teams, HeadCoach: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="inputsAsHeadCoach" className="block text-sm font-medium text-white">
                AsHeadCoach
              </label>
              <input
                type="text"
                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
                id="inputAsHeadCoach"
                value={teams.AsHeadCoach}
                placeholder="Enter AsHeadCoach"
                onChange={(e) => setTeams({ ...teams, AsHeadCoach: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="inputTrainer" className="block text-sm font-medium text-white">
              Trainer
              </label>
              <input
                type="text"
                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
                id="inputTrainer"
                value={teams.Trainer}
                placeholder="Enter Name"
                onChange={(e) => setTeams({ ...teams, Trainer: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-white" htmlFor="inputGroupFile01">
                Select Image
              </label>
              <input
                type="file"
                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
                id="inputGroupFile01"
                name="image"
                onChange={(e) => setTeams({ ...teams, image: e.target.files[0] })}
              />
            </div>
            <div>
              <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    
    );
};

export default AddTeam;
