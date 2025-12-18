import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Players from "./Components/Players";
import PlayersOptimized from "./Components/PlayersOptimized";
import Teams from "./Components/Teams";
import TeamsOptimized from "./Components/TeamsOptimized";
import PlayerStatsOptimized from "./Components/PlayerStatsOptimized";
import TeamCoaches from "./Components/TeamCoaches";
import AddTeam from "./Components/AddTeam";
import AddTeamOptimized from "./Components/AddTeamOptimized";
import EditTeam from "./Components/EditTeam";
import AddPlayer from "./Components/AddPlayer";
import EditPlayer from "./Components/EditPlayer";
import AddPlayerStats from "./Components/AddPlayerStats";
import AddPlayerStatsOptimized from "./Components/AddPlayerStatsOptimized";
import EditPlayerStats from "./Components/EditPlayerStats";
import PlayerStats from "./Components/PlayerStats";
import TeamsWithPlayers from "./Components/TeamsWithPlayers";
import MatchList from "./Components/MatchList";
import MatchListOptimized from "./Components/MatchListOptimized";
import AddMatch from "./Components/AddMatch";
import AddMatchOptimized from "./Components/AddMatchOptimized";
import TeamsWithPlayersOptimized from "./Components/TeamsWithPlayersOptimized";
import Home from "./Site/Home";
import Navbar from "./Site/Navbar";
import Ranking from "./Site/Ranking";
import RankingEnhanced from "./Site/RankingEnhanced";
import PlayOffs from "./Site/PlayOffs";
import Footer from "./Site/Footer";
import PlayersStats from "./Site/PlayersStats";
import PlayersStatsNew from "./Site/PlayerStatsNew";
import ShowTeamWithPlayers from './Site/ShowTeamWithPlayers';
import PlayersList from './Site/PlayersList';
import PlayersListNew from './Site/PlayersListNew';
import GamesList from "./Site/GamesList";
import PlayerDetails from "./Site/PlayerDetails";
import TeamList from "./Site/TeamList";
import TeamListNew from "./Site/TeamListNew";
import Register from "./Site/Register";
import TestComponent from "./Site/TestComponent";







function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/adminlogin" element={<Login />} />
        <Route path="/" element={<Home />} />
        
        <Route path="/ranking" element={<RankingEnhanced />} />
        <Route path="/standings" element={<RankingEnhanced />} />
        <Route path="/playoffs" element={<PlayOffs />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/playersStats" element={<PlayersStats />} />
        <Route path="/playersStats/:playerId" element={<PlayersStatsNew />} />
        <Route path="/playersList" element={<PlayersListNew />} />
        <Route path="/gamesList" element={<GamesList />} />
        <Route path="/playerDetails" element={<PlayerDetails />} />
        <Route path="/teamList" element={<TeamListNew />} />
        <Route path="/register" element={<Register />} />
        <Route path="/test" element={<TestComponent />} />
        
        <Route path="/teams" element={<TeamListNew />} />
        <Route path="/teams/:id" element={<ShowTeamWithPlayers/>} />


        <Route path="/dashboard" element={<Dashboard />}>
          
          <Route path="/dashboard/players" element={<PlayersOptimized />} />
          <Route path="/dashboard/add_match" element={<AddMatchOptimized />} />
          <Route path="/dashboard/matches" element={<MatchListOptimized />} />

         
          <Route path="/dashboard/teams" element={<TeamsOptimized />} />
          <Route path="team_coaches" element={<TeamCoaches />} />
         
          <Route path="/dashboard/add_team" element={<AddTeamOptimized />} />

          <Route path="/dashboard/edit_team/:id" element={<EditTeam />} />
          <Route path="/dashboard/add_player" element={<AddPlayer />} />
          <Route path="/dashboard/edit_player/:id" element={<EditPlayer />} />
          <Route path="/dashboard/teams_with_players" element={<TeamsWithPlayersOptimized />} />

          <Route path="/dashboard/playerstats" element={<PlayerStatsOptimized />} />
          <Route
            path="/dashboard/add_playerstats"
            element={<AddPlayerStatsOptimized />}
          />
          <Route
            path="/dashboard/edit_playerstats/:id"
            element={<EditPlayerStats />}
          />
          
        </Route>
        <Route path="/footer" element={<Footer/>} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
