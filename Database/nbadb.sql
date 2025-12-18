-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 04, 2024 at 03:21 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `nbadb`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(140) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `email`, `password`) VALUES
(1, 'admin@gmail.com', '12345');

-- --------------------------------------------------------

--
-- Table structure for table `login`
--

CREATE TABLE `login` (
  `id` int(3) NOT NULL,
  `name` varchar(50) NOT NULL,
  `email` varchar(60) NOT NULL,
  `password` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `login`
--

INSERT INTO `login` (`id`, `name`, `email`, `password`) VALUES
(0, 'Abdessamadd', 'ka2rouchi.abd@gmail.com', '$2b$10$I8wnZj8rsROyN'),
(1, 'abdessamad', 'abdessamad@gmail.com', '12345678');

-- --------------------------------------------------------

--
-- Table structure for table `matches`
--

CREATE TABLE `matches` (
  `id` int(11) NOT NULL,
  `team_home` int(11) NOT NULL,
  `team_away` int(11) NOT NULL,
  `score1` int(11) NOT NULL,
  `score2` int(11) NOT NULL,
  `win` int(11) NOT NULL,
  `lose` int(11) NOT NULL,
  `match_played` int(11) NOT NULL,
  `match_date` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `matches`
--

INSERT INTO `matches` (`id`, `team_home`, `team_away`, `score1`, `score2`, `win`, `lose`, `match_played`, `match_date`) VALUES
(5, 1, 18, 99, 98, 3, 1, 4, '2024-06-30 20:00:00'),
(6, 15, 25, 102, 100, 3, 2, 5, '2024-07-10 17:00:00'),
(7, 18, 19, 98, 103, 2, 4, 6, '2024-08-01 16:00:00'),
(9, 1, 15, 122, 125, 3, 2, 5, '2024-07-10 18:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `player`
--

CREATE TABLE `player` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `nickname` varchar(255) DEFAULT NULL,
  `age` int(11) DEFAULT NULL,
  `height` varchar(20) DEFAULT NULL,
  `weight` varchar(20) DEFAULT NULL,
  `position` varchar(50) DEFAULT NULL,
  `num` int(11) DEFAULT NULL,
  `birthday` date DEFAULT NULL,
  `experience` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `teams_id` int(11) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `deleted` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `player`
--

INSERT INTO `player` (`id`, `name`, `nickname`, `age`, `height`, `weight`, `position`, `num`, `birthday`, `experience`, `country`, `teams_id`, `image`, `deleted`) VALUES
(12, 'Andrew', ' Funk', 24, '196', '90', ' Point Guard ', 0, '1999-08-21', '1 ', 'USA', 1, 'image_1718999324572.png', 0),
(13, 'Lonzo ', 'Ball', 26, '196', '87', ' Point Guard ', 2, '2000-02-16', '5 ', 'USA', 1, 'image_1718990400559.webp', 0),
(14, 'Andre ', 'Drummond', 30, '210', '126', 'Center', 3, '1993-08-10', '11 ', 'USA', 1, 'image_1718990362581.webp', 0),
(15, 'Jevon', ' Carter', 28, '203', '91', ' Point Guard ', 5, '1994-02-28', '5', 'USA', 1, 'image_1718990634792.webp', 0),
(16, 'Alex', ' Caruso', 30, '196', '87', ' Shooting Guard', 6, '1004-02-28', '30', 'USA', 1, 'image_1718990591734.webp', 0),
(17, 'Zach ', 'LaVine', 29, '196', '87', 'Shooting Guard ', 8, '1995-03-10', '9', 'USA', 1, 'image_1718990743453.webp', 0),
(18, 'Nikola ', 'Vucevic', 33, '196', '90', ' Point Guard ', 9, '1990-09-12', '12', 'USA', 1, 'image_1718990845341.webp', 0),
(19, 'DeMar', ' DeRozan', 34, '210', '102', 'Power Forward ', 11, '1989-08-07', '14', 'USA', 1, 'image_1718991450343.webp', 0),
(20, 'Ayo', ' Dosunmu', 24, '196', '90', 'Power Forward ', 12, '2000-01-17', '2', 'USA', 1, 'image_1718991555865.webp', 0),
(21, 'Torrey ', 'Craig', 33, '210', '102', 'Small Forward', 13, '1990-12-19', '6', 'USA', 1, 'image_1718991841470.webp', 0),
(22, 'Julian Phillips', 'Julian Phillips', 20, '99', '94', 'Power Forward ', 15, '2003-11-05', 'R', 'USA', 1, 'image_1718991927174.webp', 0),
(23, 'Onuralp', ' Bitim', 25, '95', '90', 'Small Forward', 17, '1999-03-31', 'R', 'USA', 1, 'image_1718991986448.webp', 0),
(24, 'Gary ', 'Payton II', 31, '199', '102', ' Shooting Guard', 1, '1992-06-04', '7', 'USA', 15, 'image_1718994088014.png', 0),
(25, 'Jonathan ', 'Kuminga', 21, '2.01', '102', 'Small Forward', 0, '2002-07-27', '2', 'USA', 15, 'image_1718994295154.png', 0),
(26, 'Brandin ', 'Podziemski', 21, '102', '199', ' Shooting Guard', 2, '2002-02-25', 'R', 'USA', 15, 'image_1718994643249.png', 0),
(28, 'Chris ', 'Paul', 39, '183', '79', ' Shooting Guard', 18, '1985-07-02', '18', 'USA', 15, 'image_1718994621809.webp', 0),
(29, 'Moses ', 'Moody', 22, '210', '110', ' Shooting Guard', 4, '2002-03-31', '2', 'USA', 15, 'image_1719014756840.webp', 0),
(30, 'Kevon', ' Looney', 28, '199', '102', 'Power Forward ', 5, '1996-02-06', '2', 'USA', 15, 'image_1719014902020.png', 0),
(31, 'Klay ', 'Thompson', 34, '196', '102', ' Point Guard ', 11, '1990-02-08', '10', 'USA', 15, 'image_1719015013206.png', 0),
(32, 'Usman ', 'Garuba', 22, '198', '102', 'Small Forward', 12, '2002-03-09', '2', 'Spain', 15, 'image_1719015124161.png', 0),
(35, 'abdessamad', 'mouad ', 24, '196', '90', ' Point Guard ', 23, '2000-04-04', '2 years', 'USA', 24, 'image_1721899126047.png', 0);

-- --------------------------------------------------------

--
-- Table structure for table `playerstats`
--

CREATE TABLE `playerstats` (
  `id` int(11) NOT NULL,
  `player_id` int(11) DEFAULT NULL,
  `PPG` float(5,2) DEFAULT NULL,
  `RPG` float(5,2) DEFAULT NULL,
  `APG` float(5,2) DEFAULT NULL,
  `PIE` float(5,2) DEFAULT NULL,
  `GP` float(5,2) DEFAULT NULL,
  `MIN` float(5,2) DEFAULT NULL,
  `PTS` float(5,2) DEFAULT NULL,
  `FGM` float(5,2) DEFAULT NULL,
  `FGA` float(5,2) DEFAULT NULL,
  `FG_PCT` float(5,2) DEFAULT NULL,
  `ThreePM` float(5,2) DEFAULT NULL,
  `ThreePA` float(5,2) DEFAULT NULL,
  `ThreeP_PCT` float(5,2) DEFAULT NULL,
  `FTM` float(5,2) DEFAULT NULL,
  `FTA` float(5,2) DEFAULT NULL,
  `FT_PCT` float(5,2) DEFAULT NULL,
  `OREB` float(5,2) DEFAULT NULL,
  `DREB` float(5,2) DEFAULT NULL,
  `REB` float(5,2) DEFAULT NULL,
  `AST` float(5,2) DEFAULT NULL,
  `TOV` float(5,2) DEFAULT NULL,
  `STL` float(5,2) DEFAULT NULL,
  `BLK` float(5,2) DEFAULT NULL,
  `PF` float(5,2) DEFAULT NULL,
  `FP` float(5,2) DEFAULT NULL,
  `DD2` float(5,2) DEFAULT NULL,
  `TD3` float(5,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `playerstats`
--

INSERT INTO `playerstats` (`id`, `player_id`, `PPG`, `RPG`, `APG`, `PIE`, `GP`, `MIN`, `PTS`, `FGM`, `FGA`, `FG_PCT`, `ThreePM`, `ThreePA`, `ThreeP_PCT`, `FTM`, `FTA`, `FT_PCT`, `OREB`, `DREB`, `REB`, `AST`, `TOV`, `STL`, `BLK`, `PF`, `FP`, `DD2`, `TD3`) VALUES
(9, 12, 19.10, 4.50, 5.10, 9.90, 9.00, 36.00, 13.00, 42.00, 5.00, 16.00, 31.00, 2.00, 25.00, 1.00, 2.00, 50.00, 0.00, 2.00, 2.00, 4.00, 1.00, 0.00, 4.00, 3.00, 0.00, 0.00, 0.00),
(10, 13, 13.00, 5.40, 5.10, 9.70, 11.00, 36.00, 13.00, 42.00, 5.00, 16.00, 31.00, 2.00, 25.00, 1.00, 2.00, 50.00, 0.00, 2.00, 2.00, 4.00, 1.00, 0.00, 4.00, 3.00, 0.00, 0.00, 0.00),
(12, 14, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 33.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 33.00, 3.00, 3.00, 3.00, 3.00, 33.00, 3.00, 3.00, 3.00, 3.00, 3.00),
(13, 15, 4.00, 4.00, 4.00, 44.00, 44.00, 4.00, 4.00, 4.00, 44.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 44.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00),
(15, 20, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 66.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00, 6.00),
(16, 16, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 55.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00),
(17, 24, 7.00, 7.00, 7.00, 7.00, 7.00, 77.00, 7.00, 4.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 4.00, 4.00, 44.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00, 4.00),
(18, 25, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 3.30, 0.00, 0.00, 3.30, 0.00, 3.30, 3.30),
(19, 26, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 11.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 11.00, 1.00, 1.00, 1.00, 1.00, 1.00),
(20, 28, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 5.00, 2.00, 3.00, 3.00, 3.00, 3.00, 3.00, 3.00, 32.00, 2.00, 2.00, 2.00, 2.00, 2.00, 2.00, 2.00, 2.00, 2.00),
(21, 29, 8.00, 8.00, 8.00, 8.00, 8.00, 8.00, 8.00, 8.00, 6.00, 6.00, 6.00, 6.00, 5.00, 5.00, 5.00, 5.00, 5.00, 4.00, 4.00, 4.00, 4.00, 3.00, 3.00, 3.00, 3.00, 2.00, 2.00);

-- --------------------------------------------------------

--
-- Table structure for table `playersummarystats`
--

CREATE TABLE `playersummarystats` (
  `id` int(11) NOT NULL,
  `player_id` int(11) DEFAULT NULL,
  `PPG` float DEFAULT NULL,
  `RPG` float DEFAULT NULL,
  `APG` float DEFAULT NULL,
  `PIE` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `AsHeadCoach` varchar(50) NOT NULL,
  `Trainer` varchar(50) NOT NULL,
  `HeadCoach` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teams`
--

INSERT INTO `teams` (`id`, `name`, `image`, `AsHeadCoach`, `Trainer`, `HeadCoach`) VALUES
(1, 'Chicago Bulls', 'image_1717346726670.png', 'Billy Schmidt', 'Chris Fleming', 'Billy Donovan'),
(15, 'Golden State  Warriors', 'image_1718992665536.png', 'Ron Adams', 'Drew Yoder', 'Steve Kerr'),
(16, 'Indiana  Pacers', 'image_1718992822651.png', 'Lloyd Pierce', 'Carl Eaton', 'Rick Carlisle'),
(17, '	Boston Celtics', 'image_1718992939298.png', 'Tony Dobbins', 'Art Horne', 'Joe Mazzulla'),
(18, 'Milwaukee Bucks', 'image_1718993027671.png', ' Coach Vin Baker', 'Scott Faust', 'Doc Rivers'),
(19, 'Minnesota Timberwolves', 'image_1718993094065.png', 'Elston Turner', ' Gregg Farnam', 'Chris Finch'),
(20, 'Miami Heat', 'image_1718993210818.png', 'Caron Butler', 'Wes Brown', 'Erik Spoelstra'),
(21, 'Los Angeles Lakers', 'image_1718993271079.png', 'Keith Vaney', 'Roger Sancho', 'Eric Hughes'),
(22, 'Dallas Mavericks', 'image_1718993377258.png', 'Marko Milic', ' Dionne Calhoun', ' Jason Kidd'),
(23, 'Charlotte Hornets', 'image_1718993467667.png', 'Rex Walters', ' Joe Sharpe', 'Steve Clifford'),
(24, 'Atlanta Hawks', 'image_1718993539454.png', 'Bryan Bailey', 'Scottie Parker', ' Quin Snyder'),
(25, 'Houston Rocket', 'image_1718993589764.png', 'Ben Sullivan', ' Jason Biles', 'Ime Udoka'),
(27, 'test', 'image_1721899166031.webp', 'mouad ', 'marah', 'abdessamad');

-- --------------------------------------------------------

--
-- Table structure for table `teamswithplayers`
--

CREATE TABLE `teamswithplayers` (
  `team_id` int(11) NOT NULL DEFAULT 0,
  `team_name` varchar(255) NOT NULL,
  `HeadCoach` varchar(50) NOT NULL,
  `AsHeadCoach` varchar(50) NOT NULL,
  `Trainer` varchar(50) NOT NULL,
  `team_image` varchar(255) DEFAULT NULL,
  `player_id` int(11) DEFAULT 0,
  `player_name` varchar(255),
  `nickname` varchar(255) DEFAULT NULL,
  `age` int(11) DEFAULT NULL,
  `height` varchar(20) DEFAULT NULL,
  `weight` varchar(20) DEFAULT NULL,
  `position` varchar(50) DEFAULT NULL,
  `num` int(11) DEFAULT NULL,
  `birthday` date DEFAULT NULL,
  `experience` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `player_image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teamswithplayers`
--

INSERT INTO `teamswithplayers` (`team_id`, `team_name`, `HeadCoach`, `AsHeadCoach`, `Trainer`, `team_image`, `player_id`, `player_name`, `nickname`, `age`, `height`, `weight`, `position`, `num`, `birthday`, `experience`, `country`, `player_image`) VALUES
(4, 'Warriors', '', '', '', 'image_1717346650682.png', 2, 'Stephen ', 'Curry', 28, '188 cm', '80 kg', 'MB', 30, '2000-02-02', '55years', 'JAPAN', 'image_1717346783313.webp'),
(5, 'Lakers', '', '', '', 'image_1717346840752.png', 5, 'James', 'LeBron', 39, '2.06 m', '113 kg', 'PF', 23, '2000-02-02', '11 years', 'USA', 'image_1717366765298.jpg'),
(6, 'Milwaukee Buck', '', '', '', 'image_1717346859760.png', 7, 'Stephen ', 'karrouchi', 33, '2.06 m', '113 kg', 'OP', 3, '2000-03-03', '11 years', 'maroc', 'image_1717608190300.jpg'),
(1, 'Chicago Bulls', '', '', '', 'image_1717346726670.png', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(12, 'dsfdsf', 'dasdaQQ', 'dsadasd', 'adasdas', 'image_1717614660111.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `login`
--
ALTER TABLE `login`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `matches`
--
ALTER TABLE `matches`
  ADD PRIMARY KEY (`id`),
  ADD KEY `matches_ibfk_1` (`team_home`),
  ADD KEY `matches_ibfk_2` (`team_away`);

--
-- Indexes for table `player`
--
ALTER TABLE `player`
  ADD PRIMARY KEY (`id`),
  ADD KEY `teams_id` (`teams_id`);

--
-- Indexes for table `playerstats`
--
ALTER TABLE `playerstats`
  ADD PRIMARY KEY (`id`),
  ADD KEY `playerstats_ibfk_1` (`player_id`);

--
-- Indexes for table `playersummarystats`
--
ALTER TABLE `playersummarystats`
  ADD PRIMARY KEY (`id`),
  ADD KEY `player_id` (`player_id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `matches`
--
ALTER TABLE `matches`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `player`
--
ALTER TABLE `player`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `playerstats`
--
ALTER TABLE `playerstats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `playersummarystats`
--
ALTER TABLE `playersummarystats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `teams`
--
ALTER TABLE `teams`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `matches`
--
ALTER TABLE `matches`
  ADD CONSTRAINT `matches_ibfk_1` FOREIGN KEY (`team_home`) REFERENCES `teams` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `matches_ibfk_2` FOREIGN KEY (`team_away`) REFERENCES `teams` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `player`
--
ALTER TABLE `player`
  ADD CONSTRAINT `player_ibfk_1` FOREIGN KEY (`teams_id`) REFERENCES `teams` (`id`);

--
-- Constraints for table `playerstats`
--
ALTER TABLE `playerstats`
  ADD CONSTRAINT `playerstats_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `player` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `playersummarystats`
--
ALTER TABLE `playersummarystats`
  ADD CONSTRAINT `playersummarystats_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `player` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
