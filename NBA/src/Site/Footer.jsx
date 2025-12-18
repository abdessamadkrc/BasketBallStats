import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/gamesList" className="text-gray-300 hover:text-yellow-400 transition">Games</Link></li>
              <li><Link to="/ranking" className="text-gray-300 hover:text-yellow-400 transition">Standings</Link></li>
              <li><Link to="/teams" className="text-gray-300 hover:text-yellow-400 transition">Teams</Link></li>
              <li><Link to="/playersList" className="text-gray-300 hover:text-yellow-400 transition">Players</Link></li>
            </ul>
          </div>

          {/* Admin Dashboard */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Admin Panel</h3>
            <ul className="space-y-2">
              <li><Link to="/adminlogin" className="text-gray-300 hover:text-yellow-400 transition">🎛️ Admin Login</Link></li>
              <li><Link to="/dashboard" className="text-gray-300 hover:text-yellow-400 transition">📊 Dashboard</Link></li>
              <li><Link to="/dashboard/players" className="text-gray-300 hover:text-yellow-400 transition">👥 Manage Players</Link></li>
              <li><Link to="/dashboard/teams" className="text-gray-300 hover:text-yellow-400 transition">🏀 Manage Teams</Link></li>
            </ul>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Statistics</h3>
            <ul className="space-y-2">
              <li><Link to="/playersStats" className="text-gray-300 hover:text-yellow-400 transition">Player Stats</Link></li>
              <li><Link to="/playersList" className="text-gray-300 hover:text-yellow-400 transition">Leaderboards</Link></li>
              <li><Link to="/ranking" className="text-gray-300 hover:text-yellow-400 transition">Team Rankings</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">📧 Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">📱 Follow Us</a></li>
              <li><Link to="/register" className="text-gray-300 hover:text-yellow-400 transition">🔐 Sign Up</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-4 text-center">
          <p className="text-gray-400">&copy; 2024 Moroccan Basketball Stats (MBS). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
