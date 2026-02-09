-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306:3306
-- Generation Time: Feb 09, 2026 at 11:38 AM
-- Server version: 10.4.25-MariaDB
-- PHP Version: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `banking_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `accounts`
--

CREATE TABLE `accounts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `type` enum('Savings') DEFAULT 'Savings',
  `balance` decimal(12,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `accounts`
--

INSERT INTO `accounts` (`id`, `user_id`, `type`, `balance`, `created_at`) VALUES
(1, 7, 'Savings', '5000.00', '2026-01-01 14:58:34'),
(2, 6, 'Savings', '15000.00', '2026-01-01 14:59:18'),
(4, 10, 'Savings', '2000.00', '2026-01-01 15:00:16'),
(5, 11, 'Savings', '500.00', '2026-01-01 15:00:39');

-- --------------------------------------------------------

--
-- Table structure for table `cards`
--

CREATE TABLE `cards` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `number` varchar(16) NOT NULL,
  `type` enum('Debit','Credit') NOT NULL,
  `status` enum('Active','Locked') NOT NULL DEFAULT 'Active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `cards`
--

INSERT INTO `cards` (`id`, `user_id`, `number`, `type`, `status`) VALUES
(1, 6, '4111111111111234', 'Debit', 'Active'),
(2, 6, '4111111111111235', 'Credit', 'Active'),
(3, 7, '4111111111111236', 'Debit', 'Active'),
(4, 10, '4111111111111237', 'Debit', 'Active'),
(5, 11, '4111111111111238', 'Debit', 'Active');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `recipient` varchar(100) NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `user_id`, `recipient`, `amount`, `date`) VALUES
(1, 7, '10', '55.00', '2026-01-11 18:07:23'),
(2, 7, '10', '1.00', '2026-01-11 18:11:03'),
(3, 7, '6', '1.00', '2026-01-11 18:13:04'),
(4, 7, '10', '22.00', '2026-01-11 18:15:46'),
(5, 7, '10', '1.00', '2026-01-11 18:18:26'),
(6, 10, '7', '123.00', '2026-01-11 18:19:47'),
(7, 10, '6', '12.00', '2026-01-11 18:23:27'),
(8, 10, '6', '1.00', '2026-01-11 18:25:39'),
(9, 10, '6', '1.00', '2026-01-11 18:27:48'),
(10, 10, '7', '12.00', '2026-01-11 18:30:33'),
(11, 10, '6', '1.00', '2026-01-11 18:33:39'),
(12, 10, '6', '1.00', '2026-01-12 15:35:39'),
(13, 10, '11', '1.00', '2026-01-12 15:40:48'),
(14, 10, '6', '25.00', '2026-01-12 15:48:32'),
(15, 10, '6', '1.00', '2026-01-12 15:56:33'),
(16, 10, '6', '1.00', '2026-01-12 15:59:48'),
(17, 10, '6', '1.00', '2026-01-12 16:08:12'),
(18, 10, '6', '1.00', '2026-01-12 16:10:40'),
(19, 10, '6', '12.00', '2026-01-12 16:14:43'),
(20, 10, '6', '12.00', '2026-01-12 16:22:25'),
(21, 10, '6', '1.00', '2026-01-12 16:40:35'),
(22, 10, '6', '12.00', '2026-01-12 16:53:07'),
(23, 10, '6', '1.00', '2026-01-12 17:03:02'),
(24, 7, '6', '1.00', '2026-01-18 14:57:36'),
(25, 7, '6', '1.00', '2026-01-18 18:51:59'),
(26, 7, '6', '1.00', '2026-01-19 15:45:02'),
(27, 7, '6', '1.00', '2026-01-19 15:45:37'),
(28, 7, '6', '1.00', '2026-01-19 16:48:46'),
(29, 7, '10', '1.00', '2026-01-19 16:55:46'),
(30, 10, '7', '12.00', '2026-01-19 17:10:32');

-- --------------------------------------------------------

--
-- Table structure for table `transactions1`
--

CREATE TABLE `transactions1` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `txn_type` enum('Credit','Debit') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `balance_after` decimal(10,2) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `transactions1`
--

INSERT INTO `transactions1` (`id`, `user_id`, `txn_type`, `amount`, `balance_after`, `description`, `created_at`) VALUES
(1, 6, 'Credit', '5000.00', '5000.00', 'Initial Deposit', '2026-01-01 15:55:03'),
(2, 7, 'Debit', '1500.00', '3500.00', 'Grocery Shopping', '2026-01-01 15:55:03'),
(3, 10, 'Credit', '2000.00', '5500.00', 'Salary Credit', '2026-01-01 15:55:03'),
(4, 11, 'Debit', '800.00', '4700.00', 'Electricity Bill', '2026-01-01 15:55:03'),
(5, 7, 'Debit', '55.00', '2945.00', 'choco', '2026-01-11 18:07:23'),
(6, 10, 'Credit', '55.00', '5000.01', 'choco', '2026-01-11 18:07:23'),
(7, 7, 'Debit', '1.00', '2944.00', 'pulse chocolate', '2026-01-11 18:11:03'),
(8, 10, 'Credit', '1.00', '5000.01', 'pulse chocolate', '2026-01-11 18:11:03'),
(9, 7, 'Debit', '1.00', '2943.00', 'mango bite', '2026-01-11 18:13:04'),
(10, 6, 'Credit', '1.00', '5000.00', 'mango bite', '2026-01-11 18:13:04'),
(11, 7, 'Debit', '22.00', '2921.00', 'maggie', '2026-01-11 18:15:46'),
(12, 10, 'Credit', '22.00', '5000.01', 'maggie', '2026-01-11 18:15:46'),
(13, 7, 'Debit', '1.00', '2920.00', 'chocolate', '2026-01-11 18:18:26'),
(14, 10, 'Credit', '1.00', '5000.01', 'chocolate', '2026-01-11 18:18:26'),
(15, 10, 'Debit', '123.00', '4877.01', 'rice food packet', '2026-01-11 18:19:47'),
(16, 7, 'Credit', '123.00', '2920.00', 'rice food packet', '2026-01-11 18:19:47'),
(17, 10, 'Debit', '12.00', '4865.01', 'maggie', '2026-01-11 18:23:27'),
(18, 6, 'Credit', '12.00', '5000.00', 'maggie', '2026-01-11 18:23:27'),
(19, 10, 'Debit', '1.00', '4864.01', 'rent', '2026-01-11 18:25:39'),
(20, 6, 'Credit', '1.00', '5000.00', 'rent', '2026-01-11 18:25:39'),
(21, 10, 'Debit', '1.00', '4863.01', 'rent', '2026-01-11 18:27:48'),
(22, 6, 'Credit', '1.00', '5000.00', 'rent', '2026-01-11 18:27:48'),
(23, 10, 'Debit', '12.00', '4851.01', 'rent', '2026-01-11 18:30:33'),
(24, 7, 'Credit', '12.00', '2920.00', 'rent', '2026-01-11 18:30:33'),
(25, 10, 'Debit', '1.00', '4850.01', 'rent', '2026-01-11 18:33:39'),
(26, 6, 'Credit', '1.00', '5000.00', 'rent', '2026-01-11 18:33:39'),
(27, 10, 'Debit', '1.00', '4849.01', 'mehendi cone', '2026-01-12 15:35:39'),
(28, 6, 'Credit', '1.00', '5000.00', 'mehendi cone', '2026-01-12 15:35:39'),
(29, 10, 'Debit', '1.00', '4848.01', 'pulse choclate', '2026-01-12 15:40:48'),
(30, 11, 'Credit', '1.00', '3000.00', 'pulse choclate', '2026-01-12 15:40:48'),
(31, 10, 'Debit', '25.00', '4823.01', 'ice cream', '2026-01-12 15:48:32'),
(32, 6, 'Credit', '25.00', '5000.00', 'ice cream', '2026-01-12 15:48:32'),
(33, 10, 'Debit', '1.00', '4822.01', 'chocochips', '2026-01-12 15:56:33'),
(34, 6, 'Credit', '1.00', '5000.00', 'chocochips', '2026-01-12 15:56:33'),
(35, 10, 'Debit', '1.00', '4821.01', 'choco', '2026-01-12 15:59:48'),
(36, 6, 'Credit', '1.00', '5000.00', 'choco', '2026-01-12 15:59:48'),
(37, 10, 'Debit', '1.00', '4820.01', 'grocery', '2026-01-12 16:08:12'),
(38, 6, 'Credit', '1.00', '5000.00', 'grocery', '2026-01-12 16:08:12'),
(39, 10, 'Debit', '1.00', '4819.01', 'Transfer to harsh', '2026-01-12 16:10:40'),
(40, 6, 'Credit', '1.00', '5000.00', 'Received from dhruvi', '2026-01-12 16:10:40'),
(41, 10, 'Debit', '12.00', '4807.01', 'choco', '2026-01-12 16:14:43'),
(42, 6, 'Credit', '12.00', '5000.00', 'choco', '2026-01-12 16:14:43'),
(43, 10, 'Debit', '12.00', '4795.01', 'Transfer to harsh', '2026-01-12 16:22:25'),
(44, 6, 'Credit', '12.00', '5000.00', 'Received from dhruvi', '2026-01-12 16:22:25'),
(45, 10, 'Debit', '1.00', '4794.01', 'Transfer to harsh', '2026-01-12 16:40:35'),
(46, 6, 'Credit', '1.00', '5000.00', 'Received from dhruvi', '2026-01-12 16:40:35'),
(47, 10, 'Debit', '12.00', '4782.01', 'chocolate', '2026-01-12 16:53:07'),
(48, 6, 'Credit', '12.00', '5000.00', 'chocolate', '2026-01-12 16:53:07'),
(49, 10, 'Debit', '1.00', '4781.01', 'Transfer to harsh', '2026-01-12 17:03:02'),
(50, 6, 'Credit', '1.00', '5000.00', 'Received from dhruvi', '2026-01-12 17:03:02'),
(51, 7, 'Debit', '1.00', '2919.00', 'Transfer to harsh', '2026-01-18 14:57:36'),
(52, 6, 'Credit', '1.00', '5000.00', 'Received from rajvi', '2026-01-18 14:57:36'),
(53, 7, 'Debit', '1.00', '2918.00', 'ring', '2026-01-18 18:51:59'),
(54, 6, 'Credit', '1.00', '5000.00', 'ring', '2026-01-18 18:51:59'),
(55, 7, 'Debit', '1.00', '2917.00', 'chips', '2026-01-19 15:45:02'),
(56, 6, 'Credit', '1.00', '5000.00', 'chips', '2026-01-19 15:45:02'),
(57, 7, 'Debit', '1.00', '2916.00', 'Transfer to harsh', '2026-01-19 15:45:37'),
(58, 6, 'Credit', '1.00', '5000.00', 'Received from rajvi', '2026-01-19 15:45:37'),
(59, 7, 'Debit', '1.00', '2915.00', 'Transfer to harsh', '2026-01-19 16:48:46'),
(60, 6, 'Credit', '1.00', '5000.00', 'Received from rajvi', '2026-01-19 16:48:46'),
(61, 7, 'Debit', '1.00', '2914.00', 'Transfer to dhruvi', '2026-01-19 16:55:46'),
(62, 10, 'Credit', '1.00', '4781.01', 'Received from rajvi', '2026-01-19 16:55:46'),
(63, 10, 'Debit', '12.00', '4769.01', 'Transfer to rajvi', '2026-01-19 17:10:32'),
(64, 7, 'Credit', '12.00', '2914.00', 'Received from dhruvi', '2026-01-19 17:10:32'),
(65, 7, 'Credit', '100.00', '3014.00', 'Admin deposit', '2026-01-20 14:30:57'),
(66, 6, 'Credit', '12.00', '5012.00', 'Admin deposit', '2026-01-20 14:40:15'),
(67, 6, 'Debit', '12.00', '5000.00', 'sms charges', '2026-01-20 15:39:01'),
(68, 14, 'Debit', '12.00', '988.00', 'Transfer to rajvi', '2026-01-21 16:43:02'),
(69, 7, 'Credit', '12.00', '3014.00', 'Received from undefined', '2026-01-21 16:43:02'),
(70, 15, 'Credit', '12.00', '5012.00', 'deposit', '2026-01-21 16:51:26'),
(71, 16, 'Credit', '10.00', '2010.00', 'Admin deposit', '2026-01-21 19:03:30'),
(72, 16, 'Debit', '10.00', '2000.00', 'sms charg', '2026-01-21 19:04:07'),
(73, 7, 'Debit', '1.00', '3013.00', 'Transfer to harsh', '2026-02-03 19:03:30'),
(74, 6, 'Credit', '1.00', '5000.00', 'Received from undefined', '2026-02-03 19:03:30'),
(75, 10, 'Debit', '1.00', '4768.01', 'Transfer to rajvi', '2026-02-03 19:05:24'),
(76, 7, 'Credit', '1.00', '3013.00', 'Received from undefined', '2026-02-03 19:05:24'),
(77, 14, 'Debit', '1.00', '987.00', 'Transfer to dhruvi', '2026-02-03 19:06:50'),
(78, 10, 'Credit', '1.00', '4768.01', 'Received from undefined', '2026-02-03 19:06:50'),
(79, 11, 'Debit', '1.00', '2999.00', 'Transfer to nisha', '2026-02-03 19:08:08'),
(80, 14, 'Credit', '1.00', '987.00', 'Received from undefined', '2026-02-03 19:08:08'),
(81, 7, 'Debit', '12.00', '3001.00', 'chocolate', '2026-02-05 19:39:41'),
(82, 6, 'Credit', '12.00', '5000.00', 'chocolate', '2026-02-05 19:39:41'),
(83, 7, 'Credit', '1000.00', '4001.00', 'fees', '2026-02-05 20:07:14'),
(84, 7, 'Debit', '12.00', '3989.00', 'sms charges', '2026-02-05 20:09:42'),
(85, 7, 'Debit', '12.00', '3977.00', 'sms charges', '2026-02-05 20:10:13'),
(86, 20, 'Debit', '1.00', '1199.00', 'Transfer to rajvi', '2026-02-07 19:21:59'),
(87, 7, 'Credit', '1.00', '3977.00', 'Received from undefined', '2026-02-07 19:21:59');

-- --------------------------------------------------------

--
-- Table structure for table `users1`
--

CREATE TABLE `users1` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `balance` decimal(12,2) DEFAULT 0.00,
  `transaction_pin` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users1`
--

INSERT INTO `users1` (`id`, `name`, `email`, `password`, `created_at`, `balance`, `transaction_pin`) VALUES
(6, 'harsh', 'harsh@gmail.com', '$2b$10$KIH5vYlgP3VQotrEx.V/B.2h1/ldFy62U6bzPE1k8sShXONFaYKZa', '2025-12-28 06:57:19', '5000.00', NULL),
(7, 'rajvi', 'rajvigorakhiya@gmail.com', '$2b$10$xN7mxvmu4PrFYRoe72TgVuxcupWdMx.xMdcrzAnh1PCdBWiCYBM9m', '2025-12-28 08:29:04', '3977.00', '$2b$10$YYn/et902KRfYZTD.eAxj.UKCMrIzOPXTZXCVVMsis.Xj6VT1pNYS'),
(10, 'dhruvi', 'dhruvi@gmail.com', '$2b$10$yPQEHOUsU/dKfV2OuJQadOOC45eUfKKTxL.3SmUBAshJDqyV/29GK', '2025-12-28 13:22:57', '4768.01', '$2b$10$PTiLWV5mA4IPgPGadnhsseRhSVkQ7kpKglat8F7ai9Ia80fJVImO.'),
(11, 'tulsi', 'tulsi@gmail.com', '$2b$10$GFwHvnPHbJ8xaB4o8Xz/ouUr9yAutVGfP4sL3e7MOJukfAnZmP2Ga', '2025-12-28 14:35:02', '2999.00', '$2b$10$JxggZI2Y/ydVqNTF4mJVq.EBaLrRvIug2HIfXXFLiWUzbWOK2hkZq'),
(14, 'nisha', 'nisha@gmail.com', '$2b$10$5crtx0MJKi5KoNYdpogonOI9uZ1o99FcwMVpDu0Yy3rpIuICUvVOa', '2026-01-21 15:28:29', '987.00', '$2b$10$MkGFSbfTt/6YzkQdbly2LOiT4Pff/tW6W2ODa2aCpTZLVjQI7DbQS'),
(15, 'mihir', 'mihir@gmail.com', '$2b$10$x6WPqUWgRHxvXM8j9Klh2u7Txnbx0SUCBMA5J1ll/9wpvLM6seaMu', '2026-01-21 16:50:46', '5012.00', NULL),
(16, 'jaya', 'jaya@gmail.com', NULL, '2026-01-21 19:02:48', '2000.00', NULL),
(17, 'aaryan', 'aaryan@gmail.com', '$2b$10$1ceTd5JJ6xqNsZQNP1KTxOUbMA.Q4kEEant2swUElFho5cftlHcKi', '2026-02-03 19:11:08', '1000.00', NULL),
(18, 'simba', 'simba@gmail.com', '$2b$10$oD9RuFrEUxwLhABjmakQ2.UOBtVvkoZZa1uckJU/U74volkH4edLG', '2026-02-03 19:20:47', '1200.00', NULL),
(19, 'shiv', 'shiv@gmail.com', '$2b$10$3/wC5/GhOyLuerzdrlPP8.Yv/eS8FecLI1j.rRPw.v06DXUOCWsA2', '2026-02-03 19:35:25', '1200.00', NULL),
(20, 'pragati', 'pragati@gmail.com', '$2b$10$OAw/ypX2adGxwByFPHMQ1.uGR2TW37Z5ZjBU7B/C0hxWBLkG8HuHG', '2026-02-07 19:18:56', '1199.00', '$2b$10$UM0pDBlNfJvaYVqbruquDeqJdeYSOgJLmEIXlt3qHiLaEtidgAPIy');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `accounts`
--
ALTER TABLE `accounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_accounts_user` (`user_id`);

--
-- Indexes for table `cards`
--
ALTER TABLE `cards`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `transactions1`
--
ALTER TABLE `transactions1`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users1`
--
ALTER TABLE `users1`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `accounts`
--
ALTER TABLE `accounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `cards`
--
ALTER TABLE `cards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `transactions1`
--
ALTER TABLE `transactions1`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=88;

--
-- AUTO_INCREMENT for table `users1`
--
ALTER TABLE `users1`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `accounts`
--
ALTER TABLE `accounts`
  ADD CONSTRAINT `fk_accounts_user` FOREIGN KEY (`user_id`) REFERENCES `users1` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cards`
--
ALTER TABLE `cards`
  ADD CONSTRAINT `cards_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users1` (`id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users1` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
