import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import { endpoints } from '../config/api';

const TeamList = () => {
  const [teams, setTeams] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoints.teams.list);
        
        if (response.data.Status) {
          setTeams(response.data.Result);
          setError(null);
        } else {
          setError(response.data.Error || 'Failed to load teams');
        }
      } catch (err) {
        console.error('Error fetching teams:', err);
        setError('Failed to connect to server. Please make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-5 mt-3 bg-gray-900 min-h-screen">
      <Navbar /> <hr /> <br />
      
      <div className="container mx-auto">
        <div className="flex justify-center mb-6">
          <h3 className="text-2xl font-bold text-white">Our Teams</h3>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-700 rounded w-48 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-gray-700 rounded-lg h-64"></div>
                ))}
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-400 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-center mb-6">
              <input
                type="text"
                placeholder="Search by team name..."
                value={searchTerm}
                onChange={handleSearch}
                className="px-4 py-2 border rounded-lg bg-gray-800 text-white w-full max-w-md"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredTeams.length > 0 ? (
                filteredTeams.map(team => (
                  <Link 
                    key={team.id} 
                    to={`/teams/${team.id}`} 
                    className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:bg-gray-700 transition-all transform hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        className="w-full h-full object-cover"
                        src={`http://localhost:8082/Images/${team.image}`}
                        alt={team.name}
                        onError={(e) => {
                          e.target.src = '/Images/basketball-placeholder.png';
                        }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent p-4">
                        <h5 className="text-xl font-bold text-white">{team.name}</h5>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-300 mb-2"><strong className="text-white">Head Coach:</strong> {team.HeadCoach || 'N/A'}</p>
                      <p className="text-gray-300"><strong className="text-white">Assistant:</strong> {team.AsHeadCoach || 'N/A'}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center text-gray-400 py-12">
                  No teams found matching "{searchTerm}"
                </div>
              )}
            </div>
          </>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default TeamList;
