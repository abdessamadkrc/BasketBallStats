import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditTeam = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [team, setTeam] = useState({
    name: "",
    HeadCoach: "",
    AsHeadCoach: "",
    Trainer: "",
    image: "",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:8082/auth/teams/${id}`)
      .then((result) => {
        if (result.data.Status) {
          setTeam({
            name: result.data.Result[0].name,
            HeadCoach: result.data.Result[0].HeadCoach,
            AsHeadCoach: result.data.Result[0].AsHeadCoach,
            Trainer: result.data.Result[0].Trainer,
            image: result.data.Result[0].image,
          });
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", team.name);
    formData.append("HeadCoach", team.HeadCoach);
    formData.append("AsHeadCoach", team.AsHeadCoach);
    formData.append("Trainer", team.Trainer);
    if (team.image instanceof File) {
      formData.append("image", team.image);
    }

    axios
      .put(`http://localhost:8082/auth/edit_team/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((result) => {
        if (result.data.Status) {
          navigate("/dashboard/teams"); // Navigate back to the teams page
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className=" flex justify-center items-center h-3/4  text-white">
      <div className="p-6 rounded-lg w-1/3 bg-gray-800 border border-gray-700">
        <h2 className="text-3xl font-bold mb-4 " style={{ color: '#A473F5' }}>Edit team</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="inputName"
              className="block text-sm font-medium text-white"
            >
              Name
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputName"
              value={team.name}
              placeholder="Enter Name"
              onChange={(e) => setTeam({ ...team, name: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="inputHeadCoach"
              className="block text-sm font-medium text-white"
            >
              HeadCoach
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputHeadCoach"
              value={team.HeadCoach}
              placeholder="Enter HeadCoach"
              onChange={(e) => setTeam({ ...team, HeadCoach: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="inputAsHeadCoach"
              className="block text-sm font-medium text-white"
            >
              AsHeadCoach
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputAsHeadCoach"
              value={team.AsHeadCoach}
              placeholder="Enter AsHeadCoach"
              onChange={(e) => setTeam({ ...team, AsHeadCoach: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="inputTrainer"
              className="block text-sm font-medium text-white"
            >
              Trainer
            </label>
            <input
              type="text"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5"
              id="inputTrainer"
              value={team.Trainer}
              placeholder="Enter Trainer"
              onChange={(e) => setTeam({ ...team, Trainer: e.target.value })}
            />
          </div>
          <div className=" mb-4">
            <label
              className="block text-sm font-medium text-white"
              htmlFor="inputGroupFile01"
            >
              Select Image
            </label>
            <input
              type="file"
              className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-600 rounded-md bg-gray-700 text-white p-2.5 "
              id="inputGroupFile01"
              name="image"
              onChange={(e) => setTeam({ ...team, image: e.target.files[0] })}
            />
          </div>
          <div className="col-12">
            <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-500  hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTeam;
