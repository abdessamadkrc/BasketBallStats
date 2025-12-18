// API Configuration
export const API_BASE_URL = 'http://localhost:8082/auth';

// Helper function to handle API responses
export const handleApiResponse = (response) => {
  if (response.data && response.data.Status) {
    return response.data.Result;
  } else {
    throw new Error(response.data?.Error || 'Unknown error occurred');
  }
};

// API endpoints
export const endpoints = {
  auth: {
    login: `${API_BASE_URL}/adminlogin`,
    register: `${API_BASE_URL}/register`
  },
  teams: {
    list: `${API_BASE_URL}/teams`,
    detail: (id) => `${API_BASE_URL}/teams/${id}`,
    add: `${API_BASE_URL}/add_team`,
    edit: (id) => `${API_BASE_URL}/edit_team/${id}`,
    delete: (id) => `${API_BASE_URL}/delete_team/${id}`,
    withPlayers: `${API_BASE_URL}/teams_with_players`,
    withPlayersDetail: (id) => `${API_BASE_URL}/teams_with_players/${id}`,
    rankings: `${API_BASE_URL}/team_rankings`,
    stats: `${API_BASE_URL}/team_stats`
  },
  players: {
    list: `${API_BASE_URL}/players`,
    detail: (id) => `${API_BASE_URL}/players/${id}`,
    add: `${API_BASE_URL}/add_player`,
    edit: (id) => `${API_BASE_URL}/edit_player/${id}`,
    delete: (id) => `${API_BASE_URL}/delete_player/${id}`,
    leaders: `${API_BASE_URL}/player_leaders`,
    rankings: (category) => `${API_BASE_URL}/player_stats_rankings/${category}`,
    ofTheWeek: `${API_BASE_URL}/player_of_the_week`
  },
  playerStats: {
    list: `${API_BASE_URL}/playerstats`,
    detail: (id) => `${API_BASE_URL}/playerstats/${id}`,
    byPlayer: (player_id) => `${API_BASE_URL}/player_stats_by_player/${player_id}`,
    add: `${API_BASE_URL}/add_playerstats`,
    edit: (id) => `${API_BASE_URL}/edit_playerstats/${id}`,
    delete: (id) => `${API_BASE_URL}/delete_playerstats/${id}`
  },
  matches: {
    list: `${API_BASE_URL}/matches`,
    add: `${API_BASE_URL}/add_match`,
    delete: (id) => `${API_BASE_URL}/delete_matches/${id}`,
    stats: `${API_BASE_URL}/match_stats`,
    recent: `${API_BASE_URL}/recent_matches`
  }
};

export default API_BASE_URL;

