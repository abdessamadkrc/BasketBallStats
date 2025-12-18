import express from "express";
import db from "../utils/db.js";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import bcrypt from "bcrypt";
import { unlink } from "fs";




const router = express.Router();

router.post("/adminlogin", (req, res) => {
  const sql = "SELECT * FROM admin where email = ? and password = ?";
  db.query(sql, [req.body.email, req.body.password], (err, result) => {
    if (err)
      return res.json({
        loginStatus: false,
        Error: "Query failed",
      });
    if (result.length > 0) {
      const email = result[0].email;
      const token = jwt.sign(
        { role: "admin", email: email },
        "jwt_secret_key",
        { expiresIn: "1d" }
      );
      res.cookie("token", token);
      return res.json({
        loginStatus: true,
      });
    } else {
      return res.json({
        loginStatus: false,
        Error: "wrong email or password",
      });
    }
  });
});

//Team
//image
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "Public/Images");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  },
});
const upload = multer({
  storage: storage,
});

// end imag eupload

router.post("/add_team", upload.single("image"), (req, res) => {
  const sql = `INSERT INTO teams (name, HeadCoach, AsHeadCoach, Trainer, image) VALUES (?, ?, ?, ?, ?)`;
  const values = [req.body.name,req.body.HeadCoach,req.body.AsHeadCoach,req.body.Trainer, req.file.filename];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

router.get("/teams", (req, res) => {
  const sql = "SELECT * FROM teams";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});

router.get("/teams/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM teams WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});

router.put("/edit_team/:id", upload.single("image"), (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  const { HeadCoach } = req.body;
  const { AsHeadCoach } = req.body;
  const { Trainer } = req.body;

  // Retrieve the current image filename from the database
  const getCurrentImageSql = `SELECT image FROM teams WHERE id = ?`;
  db.query(getCurrentImageSql, [id], (err, result) => {
    if (err) {
      console.error("Error retrieving current image:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }

    if (result.length === 0) {
      return res.json({ Status: false, Error: "Team not found" });
    }

    const currentImage = result[0].image;
    console.log("Current image:", currentImage);

    // If a new image is uploaded, delete the old image
    if (req.file && currentImage) {
      const imagePath = path.join(process.cwd(), 'Public', 'Images', currentImage);
      console.log("Deleting image at:", imagePath);
      unlink(imagePath, (err) => {
        if (err) {
          console.error("Error deleting old image:", err);
          // Continue with the update even if the old image deletion fails
        }
      });
    }

    // Update the team record with the new data
    let sql = `UPDATE teams SET name=?, HeadCoach= ?, AsHeadCoach= ?, Trainer= ?`;
    const values = [name, HeadCoach, AsHeadCoach, Trainer];

    if (req.file) {
      sql += `, image=?`;
      values.push(req.file.filename);
    }

    sql += ` WHERE id=?`;
    values.push(id);

    db.query(sql, values, (err, result) => {
      if (err) {
        console.error("Error updating team:", err);
        return res.json({ Status: false, Error: "Query Error" });
      }
      return res.json({ Status: true, Result: result });
    });
  });
});



// Delete Team
router.delete("/delete_team/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM teams WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.json({ Status: false, Error: "Query Error" });
    } else {
      return res.json({ Status: true, Message: "Team deleted successfully" });
    }
  });
});

//Players List
router.post("/add_player", upload.single("image"), (req, res) => {
  const sql = `INSERT INTO player 
    (name, nickname, age, height, weight, position, num, birthday, experience, country, image, teams_id) 
    VALUES (?)`;
  const values = [
    req.body.name,
    req.body.nickname,
    req.body.age,
    req.body.height,
    req.body.weight,
    req.body.position,
    req.body.num,
    req.body.birthday,
    req.body.experience,
    req.body.country,
    req.file.filename,
    req.body.teams_id,
  ];
  db.query(sql, [values], (err, result) => {
    if (err) return res.json({ Status: false, Error: err });
    return res.json({ Status: true, Result: result });
  });
});

router.get("/players", (req, res) => {
  const sql = "SELECT * FROM player";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});

router.get("/players/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM player WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    console.log("Player " ,result);
    return res.json({ Status: true, Result: result });
  });
});



router.put("/edit_player/:id", upload.single("image"), (req, res) => {
  const id = req.params.id;

  // Step 1: Retrieve the current image filename from the database
  const getCurrentImageSql = `SELECT image FROM player WHERE id = ?`;
  db.query(getCurrentImageSql, [id], (err, result) => {
    if (err) {
      console.error("Error retrieving current image:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }

    if (result.length === 0) {
      return res.json({ Status: false, Error: "Player not found" });
    }

    const currentImage = result[0].image;
    console.log("Current image:", currentImage);

    // Step 2: Delete the old image file from the server
    if (currentImage) {
      const imagePath = path.join(process.cwd(), 'Public', 'Images', currentImage);
      console.log("Deleting image at:", imagePath);
      unlink(imagePath, (err) => {
        if (err) {
          console.error("Error deleting old image:", err);
          // Continue with the update even if the old image deletion fails
        }
      });
    }

    // Step 3: Update the player record with the new image
    const {
      name,
      nickname,
      age,
      height,
      weight,
      position,
      num,
      birthday,
      experience,
      country,
      teams_id,
    } = req.body;

    const sql = `UPDATE player SET name=?, nickname=?, age=?, height=?, weight=?, position=?, num=?, birthday=?, experience=?, country=?, teams_id=?, image=? WHERE id = ?`;
    const values = [
      name,
      nickname,
      age,
      height,
      weight,
      position,
      num,
      birthday,
      experience,
      country,
      teams_id,
      req.file.filename,
      id,
    ];

    db.query(sql, values, (err, result) => {
      if (err) {
        console.error("Error updating player:", err);
        return res.json({ Status: false, Error: "Query Error" });
      }
      return res.json({ Status: true, Result: result });
    });
  });
});




router.delete("/delete_player/:id", (req, res) => {
  const id = req.params.id;
  const deletePlayerStatsSql = "DELETE FROM playerstats WHERE player_id = ?";
  const deletePlayerSql = "DELETE FROM player WHERE id = ?";

  db.query(deletePlayerStatsSql, [id], (err) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }

    db.query(deletePlayerSql, [id], (err) => {
      if (err) {
        console.error("Query Error:", err);
        return res.json({ Status: false, Error: "Query Error" });
      } else {
        return res.json({ Status: true, Message: "Player deleted successfully" });
      }
    });
  });
});

///////////////////////////////////////////////////// PlayerStats ////////////////////////////////////////////////////////

// Add Player Stats
router.post("/add_playerstats", (req, res) => {
  const { player_id, PPG, RPG, APG, PIE, GP, MIN, PTS, FGM, FGA, FG_PCT, ThreePM, ThreePA, ThreeP_PCT, FTM, FTA, FT_PCT, OREB, DREB, REB, AST, TOV, STL, BLK, PF, FP, DD2, TD3 } = req.body;
  const sql = `INSERT INTO playerstats (player_id, PPG, RPG, APG, PIE, GP, MIN, PTS, FGM, FGA, FG_PCT, ThreePM, ThreePA, ThreeP_PCT, FTM, FTA, FT_PCT, OREB, DREB, REB, AST, TOV, STL, BLK, PF, FP, DD2, TD3) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const values = [player_id, PPG, RPG, APG, PIE, GP, MIN, PTS, FGM, FGA, FG_PCT, ThreePM, ThreePA, ThreeP_PCT, FTM, FTA, FT_PCT, OREB, DREB, REB, AST, TOV, STL, BLK, PF, FP, DD2, TD3];

  db.query(sql, values, (err, result) => {
    if (err) return res.json({ Status: false, Error: err });
    return res.json({ Status: true, Result: result });
  });
});



// Get All Player Stats
router.get("/playerstats", (req, res) => {
  const sql = "SELECT * FROM playerstats";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});


// Get Player Stats by ID (stats record ID)
router.get("/playerstats/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM playerstats WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    console.log("Player Stats" ,result)
    return res.json({ Status: true, Result: result });
  });
});

// Get Player Stats by player_id
router.get("/player_stats_by_player/:player_id", (req, res) => {
  const player_id = req.params.player_id;
  const sql = `
    SELECT ps.*, p.name, p.nickname, p.position, p.num, p.image, t.name as team_name
    FROM playerstats ps
    LEFT JOIN player p ON ps.player_id = p.id
    LEFT JOIN teams t ON p.teams_id = t.id
    WHERE ps.player_id = ?
    LIMIT 1
  `;
  db.query(sql, [player_id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    console.log("Player Stats by player_id:", result);
    return res.json({ Status: true, Result: result.length > 0 ? result[0] : null });
  });
});


router.put("/edit_playerstats/:id", (req, res) => {
  const id = req.params.id;
  const { player_id, PPG, RPG, APG, PIE, GP, MIN, PTS, FGM, FGA, FG_PCT, ThreePM, ThreePA, ThreeP_PCT, FTM, FTA, FT_PCT, OREB, DREB, REB, AST, TOV, STL, BLK, PF, FP, DD2, TD3 } = req.body;
  
  const sql = `UPDATE playerstats SET 
               player_id=?, PPG=?, RPG=?, APG=?, PIE=?, GP=?, MIN=?, PTS=?, FGM=?, FGA=?, FG_PCT=?, 
               ThreePM=?, ThreePA=?, ThreeP_PCT=?, FTM=?, FTA=?, FT_PCT=?, 
               OREB=?, DREB=?, REB=?, AST=?, TOV=?, STL=?, BLK=?, PF=?, FP=?, DD2=?, TD3=? 
               WHERE id = ?`;
  
  const values = [player_id, PPG, RPG, APG, PIE, GP, MIN, PTS, FGM, FGA, FG_PCT, ThreePM, ThreePA, ThreeP_PCT, FTM, FTA, FT_PCT, OREB, DREB, REB, AST, TOV, STL, BLK, PF, FP, DD2, TD3, id];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Error updating player stats:", err);
      return res.json({ Status: false, Error: "Failed to update player stats" });
    }
    return res.json({ Status: true, Result: result });
  });
});




// Delete Player Stats
router.delete("/delete_playerstats/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM playerstats WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});



  router.get("/teams_with_players", (req, res) => {
    const sql = `
      SELECT 
        t.id AS team_id, t.name AS team_name, t.HeadCoach, t.AsHeadCoach, t.Trainer, t.image AS team_image,
        p.id AS player_id, p.name AS player_name, p.nickname, p.age, p.height, p.weight, 
        p.position, p.num, p.birthday, p.experience, p.country, p.image AS player_image
      FROM 
        teams t
      LEFT JOIN 
        player p ON t.id = p.teams_id
    `;

    db.query(sql, (err, results) => {
      if (err) {
        console.error("Query Error:", err);
        return res.json({ Status: false, Error: "Query Error" });
      }

      const teamsWithPlayers = results.reduce((acc, row) => {
        const teamId = row.team_id;
        if (!acc[teamId]) {
          acc[teamId] = {
            team_id: row.team_id,
            team_name: row.team_name,
            HeadCoach: row.HeadCoach,
            AsHeadCoach: row.AsHeadCoach,
            Trainer: row.Trainer,
            team_image: row.team_image,
            players: [],
          };
        }
        if (row.player_id) {
          acc[teamId].players.push({
            player_id: row.player_id,
            player_name: row.player_name,
            nickname: row.nickname,
            age: row.age,
            height: row.height,
            weight: row.weight,
            position: row.position,
            num: row.num,
            birthday: row.birthday,
            experience: row.experience,
            country: row.country,
            player_image: row.player_image,
          });
        }
        return acc;
      }, {});

      res.json({ Status: true, teamsWithPlayers: Object.values(teamsWithPlayers) });
    });
  });

  ////


  router.get("/teams_with_players/:id", (req, res) => {
    const teamId = req.params.id;
    const sql = `
      SELECT 
        t.id AS team_id, t.name AS team_name, t.HeadCoach, t.AsHeadCoach, t.Trainer, t.image AS team_image,
        p.id AS player_id, p.name AS player_name, p.nickname, p.age, p.height, p.weight, 
        p.position, p.num, p.birthday, p.experience, p.country, p.image AS player_image
      FROM 
        teams t
      LEFT JOIN 
        player p ON t.id = p.teams_id
      WHERE 
        t.id = ?
    `;
  
    db.query(sql, [teamId], (err, results) => {
      if (err) {
        console.error("Query Error:", err);
        return res.json({ Status: false, Error: "Query Error" });
      }
  
      const teamWithPlayers = results.reduce((acc, row) => {
        if (!acc.team_id) {
          acc = {
            team_id: row.team_id,
            team_name: row.team_name,
            HeadCoach: row.HeadCoach,
            AsHeadCoach: row.AsHeadCoach,
            Trainer: row.Trainer,
            team_image: row.team_image,
            players: [],
          };
        }
        if (row.player_id) {
          acc.players.push({
            player_id: row.player_id,
            player_name: row.player_name,
            nickname: row.nickname,
            age: row.age,
            height: row.height,
            weight: row.weight,
            position: row.position,
            num: row.num,
            birthday: row.birthday,
            experience: row.experience,
            country: row.country,
            player_image: row.player_image,
          });
        }
        return acc;
      }, {});
  
      res.json({ Status: true, teamWithPlayers });
    });
  });
  

//// matches


  router.post('/add_match', (req, res) => {
    const { team_home, team_away, score1, score2, win, lose, match_played, match_date } = req.body;
  
    if (!team_home || !team_away || score1 === undefined || score2 === undefined || win === undefined || lose === undefined || match_played === undefined || !match_date) {
      return res.status(400).json({ Status: false, Error: 'All fields are required.' });
    }
  
    const sql = 'INSERT INTO matches (team_home, team_away, score1, score2, win, lose, match_played, match_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [team_home, team_away, score1, score2, win, lose, match_played, match_date];
  
    db.query(sql, values, (err, result) => {
      if (err) {
        console.error('Query Error:', err);
        return res.json({ Status: false, Error: 'Query Error' });
      }
      return res.json({ Status: true, Result: result });
    });
  });
  
  // Route to get all matches
  router.get('/matches', (req, res) => {
    const sql = `
      SELECT 
        m.id,
        t1.name AS team_home_name,
        t1.image AS team_home_image,
        t2.name AS team_away_name,
        t2.image AS team_away_image,
        m.score1,
        m.score2,
        m.win,
        m.lose,
        m.match_played,
        m.match_date
      FROM 
        matches m
      JOIN 
        teams t1 ON m.team_home = t1.id
      JOIN 
        teams t2 ON m.team_away = t2.id
    `;
  
    db.query(sql, (err, result) => {
      if (err) {
        console.error('Query Error:', err);
        return res.json({ Status: false, Error: 'Query Error' });
      }
      return res.json({ Status: true, Result: result });
    });
});


router.delete("/delete_matches/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM matches WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.json({ Status: false, Error: "Query Error" });
    } else {
      return res.json({ Status: true, Message: "matches deleted successfully" });
    }
  });
});



router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  // Hash the password
  const saltRounds = 10;
  bcrypt.hash(password.toString(), saltRounds, (err, hash) => {
    if (err) {
      return res.json({ Error: "Error hashing password" });
    }

    // Insert into the database
    const sql = "INSERT INTO login (`name`, `email`, `password`) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hash], (err, result) => {
      if (err) {
        return res.json({ Error: "Inserting data error in server" });
      }
      return res.json({ Status: "Success" });
    });
  });
});
 

// Get Player Summary Stats
router.get("/playerInfo", (req, res) => {
  const sql = "SELECT * FROM playerSummaryStats";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query Error" });
    return res.json({ Status: true, Result: result });
  });
});

// ==================== RANKINGS & STATS ENDPOINTS ====================

// Get Team Rankings based on matches won
router.get("/team_rankings", (req, res) => {
  const sql = `
    SELECT 
      t.id,
      t.name,
      t.image,
      t.HeadCoach,
      t.AsHeadCoach,
      t.Trainer,
      COUNT(m.id) as total_matches,
      SUM(CASE WHEN m.win = 1 THEN 1 ELSE 0 END) as wins,
      SUM(CASE WHEN m.lose = 1 THEN 1 ELSE 0 END) as losses,
      SUM(CASE WHEN m.win = 0 AND m.lose = 0 THEN 1 ELSE 0 END) as draws,
      COALESCE(SUM(m.score1), 0) as points_scored,
      COALESCE(SUM(m.score2), 0) as points_allowed
    FROM teams t
    LEFT JOIN matches m ON t.id = m.team_home OR t.id = m.team_away
    GROUP BY t.id, t.name, t.image, t.HeadCoach, t.AsHeadCoach, t.Trainer
    ORDER BY wins DESC, (points_scored - points_allowed) DESC
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Player Stats Leaders (Top Players by PPG)
router.get("/player_leaders", (req, res) => {
  const sql = `
    SELECT 
      p.id,
      p.name,
      p.nickname,
      p.age,
      p.height,
      p.weight,
      p.position,
      p.num,
      p.birthday,
      p.experience,
      p.country,
      p.image,
      t.name as team_name,
      t.image as team_image,
      ps.PPG,
      ps.RPG,
      ps.APG,
      ps.PTS,
      ps.AST,
      ps.REB,
      ps.STL,
      ps.BLK,
      ps.FG_PCT,
      ps.ThreeP_PCT,
      ps.FT_PCT
    FROM player p
    LEFT JOIN playerstats ps ON p.id = ps.player_id
    LEFT JOIN teams t ON p.teams_id = t.id
    WHERE ps.id IS NOT NULL
    ORDER BY ps.PPG DESC
    LIMIT 50
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Player Stats Rankings by Category
router.get("/player_stats_rankings/:category", (req, res) => {
  const category = req.params.category; // PPG, RPG, APG, PTS, AST, REB, etc.
  
  const validCategories = ['PPG', 'RPG', 'APG', 'PTS', 'AST', 'REB', 'STL', 'BLK', 'FG_PCT', 'ThreeP_PCT', 'FT_PCT'];
  
  if (!validCategories.includes(category)) {
    return res.json({ Status: false, Error: "Invalid category" });
  }
  
  const sql = `
    SELECT 
      p.id,
      p.name,
      p.nickname,
      p.position,
      p.num,
      p.image,
      t.name as team_name,
      t.image as team_image,
      ps.${category},
      ps.PPG,
      ps.RPG,
      ps.APG,
      ps.MIN,
      ps.FGM,
      ps.FGA,
      ps.FG_PCT,
      ps.ThreePM,
      ps.ThreePA,
      ps.ThreeP_PCT,
      ps.PTS,
      ps.REB,
      ps.AST,
      ps.STL,
      ps.BLK
    FROM player p
    LEFT JOIN playerstats ps ON p.id = ps.player_id
    LEFT JOIN teams t ON p.teams_id = t.id
    WHERE ps.${category} IS NOT NULL AND ps.${category} > 0
    ORDER BY ps.${category} DESC
    LIMIT 20
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Team Performance Statistics
router.get("/team_stats", (req, res) => {
  const sql = `
    SELECT 
      t.id,
      t.name,
      t.image,
      t.HeadCoach,
      t.AsHeadCoach,
      COUNT(DISTINCT p.id) as total_players,
      AVG(ps.PPG) as avg_points,
      AVG(ps.RPG) as avg_rebounds,
      AVG(ps.APG) as avg_assists,
      SUM(ps.PTS) as total_points,
      SUM(ps.AST) as total_assists,
      SUM(ps.REB) as total_rebounds,
      AVG(ps.FG_PCT) as avg_fg_pct
    FROM teams t
    LEFT JOIN player p ON t.id = p.teams_id
    LEFT JOIN playerstats ps ON p.id = ps.player_id
    GROUP BY t.id, t.name, t.image, t.HeadCoach, t.AsHeadCoach
    ORDER BY avg_points DESC
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Player of the Week (highest PIE rating)
router.get("/player_of_the_week", (req, res) => {
  const sql = `
    SELECT 
      p.id,
      p.name,
      p.nickname,
      p.position,
      p.image,
      t.name as team_name,
      t.image as team_image,
      ps.PIE,
      ps.PPG,
      ps.RPG,
      ps.APG,
      ps.PTS,
      ps.FG_PCT
    FROM player p
    LEFT JOIN playerstats ps ON p.id = ps.player_id
    LEFT JOIN teams t ON p.teams_id = t.id
    WHERE ps.PIE IS NOT NULL AND ps.PIE > 0
    ORDER BY ps.PIE DESC
    LIMIT 1
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Match Statistics Summary
router.get("/match_stats", (req, res) => {
  const sql = `
    SELECT 
      COUNT(*) as total_matches,
      SUM(score1 + score2) as total_points_scored,
      AVG(score1 + score2) as avg_points_per_match,
      MAX(score1) as highest_home_score,
      MAX(score2) as highest_away_score,
      SUM(win) as total_wins,
      SUM(lose) as total_losses
    FROM matches
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

// Get Recent Match History
router.get("/recent_matches", (req, res) => {
  const sql = `
    SELECT 
      m.id,
      m.match_date,
      t1.name as team_home_name,
      t1.image as team_home_image,
      t2.name as team_away_name,
      t2.image as team_away_image,
      m.score1,
      m.score2,
      m.win,
      m.lose
    FROM matches m
    JOIN teams t1 ON m.team_home = t1.id
    JOIN teams t2 ON m.team_away = t2.id
    ORDER BY m.match_date DESC
    LIMIT 10
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Query Error:", err);
      return res.json({ Status: false, Error: "Query Error" });
    }
    return res.json({ Status: true, Result: result });
  });
});

export { router as adminRouter };
