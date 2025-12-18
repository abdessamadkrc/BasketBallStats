import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="flex flex-col w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-900 text-white shadow-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center py-6 border-b border-blue-700">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/Images/ts.webp" alt="Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold text-yellow-400">Admin Dashboard</span>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {/* Players Section */}
            <div className="mb-4">
              <h3 className="text-blue-300 text-xs font-semibold uppercase px-3 py-2">Players</h3>
              <Link to="/dashboard/players" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">All Players</span>
              </Link>
              <Link to="/dashboard/add_player" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Add Player</span>
              </Link>
            </div>

            {/* Player Stats Section */}
            <div className="mb-4">
              <h3 className="text-blue-300 text-xs font-semibold uppercase px-3 py-2">Player Statistics</h3>
              <Link to="/dashboard/playerstats" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Player Stats</span>
              </Link>
              <Link to="/dashboard/add_playerstats" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Add Player Stats</span>
              </Link>
            </div>

            {/* Teams Section */}
            <div className="mb-4">
              <h3 className="text-blue-300 text-xs font-semibold uppercase px-3 py-2">Teams</h3>
              <Link to="/dashboard/teams" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">All Teams</span>
              </Link>
              <Link to="/dashboard/add_team" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Add Team</span>
              </Link>
              <Link to="/dashboard/teams_with_players" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Team Rosters</span>
              </Link>
            </div>

            {/* Matches Section */}
            <div className="mb-4">
              <h3 className="text-blue-300 text-xs font-semibold uppercase px-3 py-2">Matches</h3>
              <Link to="/dashboard/matches" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">All Matches</span>
              </Link>
              <Link to="/dashboard/add_match" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Schedule Match</span>
              </Link>
            </div>

            {/* Bottom Actions */}
            <div className="px-3 mt-8 pt-4 border-t border-blue-700">
              <Link to="/" className="flex items-center px-3 py-2 text-gray-200 hover:bg-blue-800 hover:text-white rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Back to Website</span>
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center px-3 py-2 text-red-300 hover:bg-red-900 hover:text-red-100 rounded-lg transition-all group">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="group-hover:translate-x-1 transition-transform">Logout</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-lg py-4 px-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-yellow-400">Dashboard</h1>
            <div className="text-sm text-gray-300">Admin Control Panel</div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-gray-100">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
