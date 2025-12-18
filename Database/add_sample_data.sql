-- Add More Sample Teams
INSERT INTO `teams` (`name`, `image`, `AsHeadCoach`, `Trainer`, `HeadCoach`) VALUES
('Detroit Pistons', 'image_1718992665536.png', 'Associate Coach', 'Physical Therapist', 'Dwane Casey'),
('Phoenix Suns', 'image_1718992665536.png', 'Assistant Coach', 'Athletic Trainer', 'Monty Williams'),
('Denver Nuggets', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Michael Malone'),
('Portland Trail Blazers', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Chauncey Billups'),
('Sacramento Kings', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Mike Brown'),
('Memphis Grizzlies', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Taylor Jenkins'),
('New Orleans Pelicans', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Willie Green'),
('San Antonio Spurs', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Gregg Popovich'),
('Oklahoma City Thunder', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Mark Daigneault'),
('Utah Jazz', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Will Hardy'),
('Orlando Magic', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Jamahl Mosley'),
('Washington Wizards', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Wes Unseld Jr.'),
('Cleveland Cavaliers', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'J.B. Bickerstaff'),
('New York Knicks', 'image_1718992665536.png', 'Assistant Coach', 'Trainer', 'Tom Thibodeau');

-- Add More Sample Players (Make sure teams_id exists)
INSERT INTO `player` (`name`, `nickname`, `age`, `height`, `weight`, `position`, `num`, `birthday`, `experience`, `country`, `teams_id`, `image`) VALUES
-- Team 1 (Chicago Bulls) - More players
('Lonnie Walker IV', NULL, 25, '193', '95', 'Shooting Guard', 8, '1999-01-19', '5 years', 'USA', 1, 'image_1721899126047.png'),
('Patrick Williams', NULL, 23, '201', '97', 'Small Forward', 44, '2001-08-26', '3 years', 'USA', 1, 'image_1721899126047.png'),

-- Team 15 (Golden State Warriors) - More players  
('Dante DiVincenzo', NULL, 27, '193', '93', 'Shooting Guard', 0, '1997-01-31', '6 years', 'USA', 15, 'image_1719015013206.png'),
('Andrew Wiggins', NULL, 29, '201', '89', 'Small Forward', 22, '1995-02-23', '9 years', 'Canada', 15, 'image_1719015124161.png'),

-- Team 16 (Indiana Pacers) - Add players
('Tyrese Haliburton', NULL, 24, '196', '84', 'Point Guard', 0, '2000-02-29', '3 years', 'USA', 16, 'image_1718990400559.webp'),
('Myles Turner', NULL, 28, '213', '111', 'Center', 33, '1996-03-24', '8 years', 'USA', 16, 'image_1718990362581.webp'),

-- Team 17 (Boston Celtics) - Add players
('Jayson Tatum', NULL, 26, '203', '95', 'Small Forward', 0, '1998-03-03', '6 years', 'USA', 17, 'image_1718990591734.webp'),
('Jaylen Brown', NULL, 27, '198', '101', 'Shooting Guard', 7, '1996-10-24', '7 years', 'USA', 17, 'image_1718990743453.webp'),

-- Team 18 (Milwaukee Bucks) - Add players
('Giannis Antetokounmpo', 'The Greek Freak', 30, '211', '110', 'Power Forward', 34, '1994-12-06', '10 years', 'Greece', 18, 'image_1718990845341.webp'),
('Damian Lillard', 'Dame Time', 34, '188', '88', 'Point Guard', 0, '1990-07-15', '12 years', 'USA', 18, 'image_1718991450343.webp'),

-- Team 19 (Minnesota Timberwolves) - Add players
('Anthony Edwards', NULL, 22, '193', '102', 'Shooting Guard', 1, '2001-08-05', '3 years', 'USA', 19, 'image_1718991555865.webp'),
('Karl-Anthony Towns', 'KAT', 28, '213', '112', 'Center', 32, '1995-11-15', '8 years', 'Dominican Republic', 19, 'image_1718991841470.webp'),

-- Team 20 (Miami Heat) - Add players
('Jimmy Butler', NULL, 34, '201', '104', 'Small Forward', 22, '1989-09-14', '12 years', 'USA', 20, 'image_1718991927174.webp'),
('Bam Adebayo', NULL, 26, '206', '116', 'Center', 13, '1997-07-18', '6 years', 'USA', 20, 'image_1718991986448.webp'),

-- Team 21 (Los Angeles Lakers) - Add players
('LeBron James', 'King James', 39, '206', '113', 'Power Forward', 23, '1984-12-30', '20 years', 'USA', 21, 'image_1718990400559.webp'),
('Anthony Davis', NULL, 31, '208', '115', 'Center', 3, '1993-03-11', '11 years', 'USA', 21, 'image_1718990634792.webp'),

-- Team 22 (Dallas Mavericks) - Add players
('Luka Doncic', NULL, 25, '201', '104', 'Point Guard', 77, '1999-02-28', '5 years', 'Slovenia', 22, 'image_1718994088014.png'),
('Kyrie Irving', NULL, 32, '188', '88', 'Point Guard', 11, '1992-03-23', '12 years', 'Australia', 22, 'image_1718994295154.png'),

-- Team 23 (Charlotte Hornets) - Add players
('LaMelo Ball', NULL, 22, '201', '82', 'Point Guard', 1, '2001-08-22', '3 years', 'USA', 23, 'image_1718994643249.png'),
('Gordon Hayward', NULL, 34, '201', '102', 'Small Forward', 20, '1990-03-23', '13 years', 'USA', 23, 'image_1718994621809.webp'),

-- Team 24 (Atlanta Hawks) - Add players
('Trae Young', NULL, 25, '185', '82', 'Point Guard', 11, '1998-09-19', '5 years', 'USA', 24, 'image_1719014756840.webp'),
('Dejounte Murray', NULL, 27, '196', '82', 'Point Guard', 5, '1996-09-19', '6 years', 'USA', 24, 'image_1719014902020.png'),

-- Team 25 (Houston Rockets) - Add players
('Alperen Sengun', NULL, 22, '211', '110', 'Center', 28, '2002-07-25', '2 years', 'Turkey', 25, 'image_1719015013206.png'),
('Jalen Green', NULL, 22, '193', '84', 'Shooting Guard', 4, '2002-02-09', '2 years', 'USA', 25, 'image_1719015124161.png');

-- Add Player Stats for New Players
INSERT INTO `playerstats` (`player_id`, `PPG`, `RPG`, `APG`, `PIE`, `GP`, `MIN`, `PTS`, `FGM`, `FGA`, `FG_PCT`, `ThreePM`, `ThreePA`, `ThreeP_PCT`, `FTM`, `FTA`, `FT_PCT`, `OREB`, `DREB`, `REB`, `AST`, `TOV`, `STL`, `BLK`, `PF`, `FP`, `DD2`, `TD3`) VALUES
(36, 24.5, 4.2, 3.1, 15.8, 72, 32.5, 1764, 680, 1450, 46.9, 180, 520, 34.6, 224, 280, 80.0, 0.8, 3.4, 4.2, 3.1, 2.1, 1.2, 0.3, 2.8, 1850, 8, 2),
(37, 18.2, 7.8, 1.8, 14.2, 68, 35.2, 1238, 480, 1050, 45.7, 95, 280, 33.9, 183, 210, 87.1, 2.1, 5.7, 7.8, 1.8, 1.8, 1.0, 1.2, 3.1, 1620, 12, 0),
(38, 16.8, 4.5, 3.4, 12.5, 75, 28.3, 1260, 455, 1020, 44.6, 195, 550, 35.5, 155, 170, 91.2, 0.5, 4.0, 4.5, 3.4, 1.7, 1.5, 0.5, 2.9, 1520, 5, 1),
(39, 22.1, 5.1, 2.7, 16.3, 70, 32.8, 1547, 585, 1280, 45.7, 145, 380, 38.2, 232, 260, 89.2, 1.2, 3.9, 5.1, 2.7, 2.3, 1.1, 0.6, 3.0, 1780, 9, 2),
(40, 27.4, 5.8, 6.3, 21.5, 73, 37.2, 1998, 740, 1620, 45.7, 280, 730, 38.4, 238, 280, 85.0, 0.7, 5.1, 5.8, 6.3, 3.1, 1.5, 0.4, 2.8, 2450, 15, 3),
(41, 19.8, 9.2, 1.9, 17.3, 72, 33.5, 1426, 550, 1150, 47.8, 45, 150, 30.0, 281, 335, 83.9, 3.5, 5.7, 9.2, 1.9, 2.0, 0.8, 1.8, 3.2, 1910, 25, 0),
(42, 30.6, 7.2, 6.7, 24.8, 71, 37.1, 2173, 820, 1750, 46.9, 240, 650, 36.9, 293, 345, 84.9, 0.5, 6.7, 7.2, 6.7, 3.8, 1.8, 0.5, 2.9, 2780, 20, 4),
(43, 26.4, 4.8, 5.9, 20.1, 75, 36.5, 1980, 740, 1620, 45.7, 220, 600, 36.7, 280, 320, 87.5, 0.4, 4.4, 4.8, 5.9, 2.8, 1.3, 0.3, 2.6, 2450, 12, 1),
(44, 28.3, 5.2, 4.8, 22.9, 74, 36.8, 2094, 780, 1680, 46.4, 210, 580, 36.2, 324, 380, 85.3, 0.6, 4.6, 5.2, 4.8, 2.9, 1.7, 0.7, 3.1, 2650, 18, 3),
(45, 22.8, 11.5, 2.9, 23.1, 70, 34.3, 1596, 600, 1280, 46.9, 95, 290, 32.8, 301, 350, 86.0, 4.2, 7.3, 11.5, 2.9, 3.0, 0.8, 1.9, 3.4, 2180, 42, 0),
(46, 31.2, 5.7, 6.2, 25.3, 68, 38.5, 2122, 780, 1700, 45.9, 280, 720, 38.9, 282, 330, 85.5, 0.9, 4.8, 5.7, 6.2, 3.5, 1.9, 1.1, 2.5, 2790, 22, 5),
(47, 22.4, 10.1, 3.2, 21.7, 72, 34.8, 1613, 580, 1250, 46.4, 70, 250, 28.0, 383, 470, 81.5, 3.8, 6.3, 10.1, 3.2, 2.5, 0.7, 1.5, 3.3, 2160, 35, 0),
(48, 34.5, 8.2, 7.5, 28.5, 65, 38.7, 2243, 850, 1820, 46.7, 315, 820, 38.4, 228, 265, 86.0, 1.1, 7.1, 8.2, 7.5, 4.2, 1.8, 0.6, 2.8, 2950, 28, 6),
(49, 27.9, 11.7, 4.0, 24.8, 71, 35.2, 1981, 720, 1450, 49.7, 85, 220, 38.6, 456, 540, 84.4, 4.1, 7.6, 11.7, 4.0, 2.8, 0.9, 2.0, 2.9, 2680, 45, 0),
(50, 26.8, 7.5, 6.1, 23.4, 73, 36.1, 1956, 710, 1620, 43.8, 260, 720, 36.1, 276, 330, 83.6, 1.2, 6.3, 7.5, 6.1, 3.3, 1.5, 0.8, 2.7, 2520, 19, 4),
(51, 25.9, 6.8, 5.5, 22.6, 74, 35.8, 1917, 700, 1590, 44.0, 230, 650, 35.4, 287, 340, 84.4, 1.0, 5.8, 6.8, 5.5, 3.1, 1.4, 0.6, 2.8, 2480, 17, 3),
(52, 30.4, 4.3, 11.2, 26.8, 70, 38.9, 2128, 760, 1750, 43.4, 345, 920, 37.5, 263, 310, 84.8, 0.5, 3.8, 4.3, 11.2, 4.5, 1.9, 0.3, 2.6, 2890, 10, 2),
(53, 28.7, 4.8, 5.7, 24.1, 72, 37.5, 2066, 750, 1680, 44.6, 285, 750, 38.0, 281, 330, 85.2, 0.6, 4.2, 4.8, 5.7, 2.8, 1.6, 0.4, 2.9, 2710, 15, 3),
(54, 23.8, 6.4, 8.9, 24.3, 76, 36.2, 1809, 650, 1480, 43.9, 205, 580, 35.3, 304, 360, 84.4, 0.8, 5.6, 6.4, 8.9, 3.9, 2.1, 0.9, 2.5, 2590, 18, 4),
(55, 32.1, 9.8, 3.1, 27.4, 69, 36.8, 2215, 800, 1620, 49.4, 90, 280, 32.1, 525, 640, 82.0, 4.5, 5.3, 9.8, 3.1, 2.9, 1.2, 1.8, 3.2, 2820, 38, 1),
(56, 21.6, 4.5, 3.8, 16.2, 73, 31.5, 1577, 570, 1300, 43.8, 200, 560, 35.7, 237, 280, 84.6, 0.6, 3.9, 4.5, 3.8, 2.2, 1.1, 0.5, 2.6, 1940, 8, 1),
(57, 31.5, 8.1, 6.5, 26.9, 67, 39.2, 2111, 790, 1770, 44.6, 260, 700, 37.1, 271, 320, 84.7, 1.2, 6.9, 8.1, 6.5, 3.8, 2.0, 0.7, 2.9, 2980, 25, 5),
(58, 17.3, 12.8, 3.7, 22.6, 74, 32.4, 1280, 470, 980, 48.0, 10, 40, 25.0, 330, 400, 82.5, 5.2, 7.6, 12.8, 3.7, 2.5, 0.9, 2.5, 3.6, 2150, 55, 0),
(59, 22.7, 5.4, 2.8, 15.8, 75, 30.2, 1703, 600, 1350, 44.4, 180, 480, 37.5, 323, 380, 85.0, 0.8, 4.6, 5.4, 2.8, 2.4, 1.3, 0.7, 3.1, 2120, 11, 2),
(60, 29.8, 6.3, 5.9, 25.1, 71, 38.3, 2116, 780, 1690, 46.2, 260, 690, 37.7, 296, 350, 84.6, 0.9, 5.4, 6.3, 5.9, 3.2, 1.7, 0.8, 2.8, 2780, 21, 4),
(61, 25.3, 4.8, 4.2, 20.3, 74, 33.8, 1872, 680, 1520, 44.7, 220, 600, 36.7, 292, 340, 85.9, 0.5, 4.3, 4.8, 4.2, 2.6, 1.4, 0.6, 2.9, 2450, 14, 2);

-- Add Sample Matches
INSERT INTO `matches` (`team_home`, `team_away`, `score1`, `score2`, `win`, `lose`, `match_played`, `match_date`) VALUES
(17, 1, 115, 108, 1, 0, 1, '2024-09-15 19:00:00'),
(21, 15, 112, 110, 1, 0, 1, '2024-09-16 20:30:00'),
(25, 18, 105, 99, 1, 0, 1, '2024-09-17 18:00:00'),
(19, 20, 98, 102, 0, 1, 1, '2024-09-18 19:00:00'),
(16, 22, 120, 118, 1, 0, 1, '2024-09-19 20:00:00'),
(17, 23, 115, 105, 1, 0, 1, '2024-09-20 19:30:00'),
(15, 24, 108, 112, 0, 1, 1, '2024-09-21 20:00:00'),
(18, 21, 125, 122, 1, 0, 1, '2024-09-22 19:00:00'),
(1, 19, 104, 98, 1, 0, 1, '2024-09-23 18:30:00'),
(20, 16, 99, 103, 0, 1, 1, '2024-09-24 20:00:00'),
(22, 17, 118, 120, 0, 1, 1, '2024-09-25 19:00:00'),
(23, 15, 112, 110, 1, 0, 1, '2024-09-26 20:30:00'),
(24, 18, 108, 115, 0, 1, 1, '2024-09-27 19:30:00'),
(21, 1, 111, 109, 1, 0, 1, '2024-09-28 20:00:00'),
(19, 25, 97, 105, 0, 1, 1, '2024-09-29 18:00:00'),
(16, 20, 124, 119, 1, 0, 1, '2024-09-30 19:00:00'),
(17, 18, 117, 115, 1, 0, 1, '2024-10-01 20:30:00'),
(15, 21, 113, 111, 1, 0, 1, '2024-10-02 19:30:00'),
(22, 23, 116, 112, 1, 0, 1, '2024-10-03 20:00:00'),
(1, 24, 120, 114, 1, 0, 1, '2024-10-04 19:00:00');


