# 🏀 Basketball Stats Management System

A comprehensive basketball statistics management system with admin panel for managing teams, players, matches, and statistics.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Login Credentials](#login-credentials)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

## ✨ Features
- **Team Management**: Add, edit, and manage NBA teams with coaches
- **Player Management**: Track player details, positions, and statistics
- **Match Management**: Record game results and match history
- **Statistics Tracking**: Detailed player performance metrics
- **Admin Panel**: Secure admin access with authentication
- **User Registration**: Public user registration system
- **Image Upload**: Team and player image uploads

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL/MariaDB** for database
- **Multer** for file uploads
- **bcrypt** for password hashing
- **JWT** for authentication

### Frontend
- **React** with Vite
- **React Router** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **Font Awesome** for icons

## 📦 Prerequisites

Before running this project, install:

1. **Node.js** (v16+): https://nodejs.org/
2. **XAMPP** (includes MySQL): https://www.apachefriends.org/
   - Or standalone MySQL: https://dev.mysql.com/downloads/

## 🚀 Quick Start

### Step 1: Set Up Database
1. Start XAMPP and click "Start" for MySQL
2. Open phpMyAdmin: http://localhost/phpmyadmin
3. Create database: `nbadb`
4. Import: `Database/nbadb (1).sql`

### Step 2: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd NBA
npm install
```

### Step 3: Run the Project

**Option A: Use the batch file (Windows)**
```bash
# Double-click START_PROJECT.bat
```

**Option B: Manual start**

Terminal 1 - Backend:
```bash
cd server
npm start
```

Terminal 2 - Frontend:
```bash
cd NBA
npm run dev
```

### Step 4: Access Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8082

## 📁 Project Structure

```
basketball_stats/
├── server/                 # Backend API
│   ├── Routes/            # API routes
│   ├── utils/             # Database connection
│   ├── Public/            # Uploaded images
│   └── server.js          # Server entry point
├── NBA/                   # Frontend React app
│   ├── src/
│   │   ├── Components/    # Admin components
│   │   ├── Site/          # Public pages
│   │   └── App.jsx        # Main app
│   └── public/            # Static assets
├── Database/
│   └── nbadb (1).sql      # Database backup
└── README.md              # This file
```

## 🔑 Login Credentials

### Admin Access
- **Email**: admin@gmail.com
- **Password**: 12345

## 🔌 API Endpoints

### Authentication
- `POST /auth/adminlogin` - Admin login
- `POST /auth/register` - User registration

### Teams
- `GET /auth/teams` - Get all teams
- `GET /auth/teams/:id` - Get team by ID
- `POST /auth/add_team` - Add new team
- `PUT /auth/edit_team/:id` - Edit team
- `DELETE /auth/delete_team/:id` - Delete team

### Players
- `GET /auth/players` - Get all players
- `GET /auth/players/:id` - Get player by ID
- `POST /auth/add_player` - Add new player
- `PUT /auth/edit_player/:id` - Edit player
- `DELETE /auth/delete_player/:id` - Delete player

### Player Statistics
- `GET /auth/playerstats` - Get all player stats
- `GET /auth/playerstats/:id` - Get stats by ID
- `POST /auth/add_playerstats` - Add player stats
- `PUT /auth/edit_playerstats/:id` - Edit player stats
- `DELETE /auth/delete_playerstats/:id` - Delete player stats

### Matches
- `GET /auth/matches` - Get all matches
- `POST /auth/add_match` - Add new match
- `DELETE /auth/delete_matches/:id` - Delete match

### Teams with Players
- `GET /auth/teams_with_players` - Get all teams with players
- `GET /auth/teams_with_players/:id` - Get team with players by ID

## 🗄️ Database Schema

### Tables
- `admin` - Admin users
- `login` - Regular users
- `teams` - Team information
- `player` - Player information
- `playerstats` - Player statistics
- `matches` - Match records
- `teamswithplayers` - View for teams and players

## 🐛 Troubleshooting

### "npm is not recognized"
- Install Node.js and restart your terminal
- Link: https://nodejs.org/

### "Cannot connect to database"
- Make sure MySQL is running (XAMPP Control Panel)
- Verify database `nbadb` exists
- Check password in `server/utils/db.js`

### Port already in use
- Backend: Change port in `server/server.js` (default: 8082)
- Frontend: Change port in `NBA/vite.config.js` (default: 5173)

### Dependencies not installing
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## 📝 Notes
- Database password is empty by default (root user with no password)
- Update `server/utils/db.js` if you set a MySQL password
- Images are stored in `server/Public/Images`
- Admin authentication uses JWT tokens

## 📄 License
ISC

## 👤 Author
basketball_stats Project

## 🔄 Version
1.0.0

