import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Navbar = () => {
  const [teams, setTeams] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8082/auth/teams').then((response) => {
      if (response.data.Status) {
        setTeams(response.data.Result);
      }
    }).catch((error) => {
      console.error('Error fetching teams:', error);
    });
  }, []);

  return (
    <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img src="/Images/ts.webp" alt="Logo" className="h-10 w-auto" />
            <span className="text-white text-xl font-bold">MBS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-yellow-400 transition font-semibold">
              Home
            </Link>
            
            <Link to="/gamesList" className="text-white hover:text-yellow-400 transition font-semibold">
              Games
            </Link>

            <div className="relative group">
              <button className="text-white hover:text-yellow-400 transition font-semibold flex items-center">
                Teams
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-gray-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/teams" className="block px-4 py-2 text-white hover:bg-blue-800 transition border-b border-gray-700">
                  🏀 All Teams
                </Link>
                <div className="py-2 max-h-96 overflow-y-auto">
                  {teams.map(team => (
                    <Link 
                      key={team.id} 
                      to={`/teams/${team.id}`}
                      className="block px-4 py-2 text-white hover:bg-blue-800 transition"
                    >
                      {team.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="text-white hover:text-yellow-400 transition font-semibold flex items-center">
                Players
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/playersList" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  All Players
                </Link>
                <Link to="/playersStats" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  Player Stats
                </Link>
              </div>
            </div>

            <Link to="/ranking" className="text-white hover:text-yellow-400 transition font-semibold">
              Standings
            </Link>

            <Link to="/teamList" className="text-white hover:text-yellow-400 transition font-semibold">
              News
            </Link>

            <div className="relative group">
              <button className="text-white hover:text-yellow-400 transition font-semibold flex items-center">
                Admin
                <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/adminlogin" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  🎛️ Admin Dashboard
                </Link>
                <Link to="/dashboard/players" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  👥 Manage Players
                </Link>
                <Link to="/dashboard/teams" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  🏀 Manage Teams
                </Link>
                <Link to="/dashboard/matches" className="block px-4 py-2 text-white hover:bg-blue-800 transition">
                  ⚽ Manage Matches
                </Link>
              </div>
            </div>

            <Link 
              to="/register" 
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-4 py-2 rounded-lg font-semibold transition"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link to="/" className="block text-white hover:text-yellow-400 transition px-2">
              Home
            </Link>
            <Link to="/gamesList" className="block text-white hover:text-yellow-400 transition px-2">
              Games
            </Link>
            <Link to="/teams" className="block text-white hover:text-yellow-400 transition px-2">
              Teams
            </Link>
            <Link to="/ranking" className="block text-white hover:text-yellow-400 transition px-2">
              Standings
            </Link>
            <Link to="/register" className="block bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-semibold">
              Sign In
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
