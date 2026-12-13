-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 13, 2026 at 06:54 AM
-- Server version: 8.4.3
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `onnysalon_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id_booking` int NOT NULL,
  `id_user` int NOT NULL,
  `nama_pemesan` varchar(100) NOT NULL,
  `no_wa` varchar(20) NOT NULL,
  `detail` text,
  `total_harga` decimal(12,2) NOT NULL DEFAULT '0.00',
  `tanggal_booking` datetime NOT NULL,
  `status` enum('menunggu','diproses','selesai','dibatalkan') NOT NULL DEFAULT 'menunggu',
  `catatan_admin` text,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id_booking`, `id_user`, `nama_pemesan`, `no_wa`, `detail`, `total_harga`, `tanggal_booking`, `status`, `catatan_admin`, `created_at`, `updated_at`) VALUES
(1, 1, 'bina', '2837621835', 'iahdiuqgd', 0.00, '2027-01-02 13:11:00', 'dibatalkan', NULL, '2026-12-03 11:09:59', '2026-12-03 12:22:36'),
(2, 1, 'bina', '2837621835', 'mau belajar makeup simple, masih beginner', 0.00, '2026-12-16 23:55:00', 'selesai', NULL, '2026-12-03 11:51:41', '2026-12-03 12:06:38'),
(3, 1, 'cela', '32476345245', 'jwfgiequ', 0.00, '2026-12-10 13:45:00', 'menunggu', NULL, '2026-12-03 12:43:48', '2026-12-03 12:43:48'),
(4, 3, 'pak N.', '32476345245', 'mau suit untuk acara formal', 0.00, '2026-12-19 01:00:00', 'menunggu', NULL, '2026-12-03 12:57:02', '2026-12-03 12:57:02'),
(5, 3, 'pak N.', '32476345245', 'apa ajaaa', 0.00, '2026-12-19 13:00:00', 'menunggu', NULL, '2026-12-03 12:59:45', '2026-12-03 12:59:45'),
(6, 6, 'Si Imut Diva', '082288312601', 'Yang terbaik\n--- RINCIAN HARGA BOOKING ---\nHair Do Reguler: Rp 250.000\nMake Up Reguler: Rp 250.000\nTOTAL: Rp 500.000', 0.00, '2026-12-16 02:00:00', 'menunggu', NULL, '2026-12-09 08:52:03', '2026-12-09 08:52:03'),
(7, 6, 'Si Imut Diva', '082288312601', 'Untuk Pawai yang asik\n--- RINCIAN HARGA BOOKING ---\nSewa Baju Pawai: Rp 250.000\nMake Up Reguler: Rp 250.000\nTOTAL: Rp 500.000', 0.00, '2026-12-25 02:00:00', 'menunggu', NULL, '2026-12-09 08:56:38', '2026-12-09 08:56:38'),
(8, 7, 'siti', '083131313131', 'hjsdgyhas\n--- RINCIAN HARGA BOOKING ---\nSewa Baju Adat: Rp 500.000\nMake Up Reguler: Rp 250.000\nTOTAL: Rp 750.000', 0.00, '2026-12-11 10:07:00', 'diproses', NULL, '2026-12-10 10:07:26', '2026-12-13 04:55:17'),
(9, 9, 'bina', '0811990848', '--- RINCIAN HARGA BOOKING ---\nHair Do Pengantin: Rp 1.500.000\nMake Up Pengantin: Rp 1.500.000\nTOTAL: Rp 3.000.000', 0.00, '2026-12-26 05:00:00', 'selesai', NULL, '2026-12-13 03:55:45', '2026-12-13 03:56:22'),
(10, 9, 'bina', '0811990848', '--- RINCIAN HARGA BOOKING ---\nKursus Hair Do: Rp 5.000.000\nTOTAL: Rp 5.000.000', 0.00, '2026-12-15 04:52:00', 'dibatalkan', NULL, '2026-12-13 04:52:38', '2026-12-13 04:52:48'),
(11, 9, 'bina', '0811990848', '--- RINCIAN HARGA BOOKING ---\nSewa Baju Pawai: Rp 250.000\nTOTAL: Rp 250.000', 0.00, '2026-12-21 04:59:00', 'menunggu', NULL, '2026-12-13 04:59:36', '2026-12-13 04:59:36');

-- --------------------------------------------------------

--
-- Table structure for table `booking_history`
--

CREATE TABLE `booking_history` (
  `id_history` int NOT NULL,
  `id_booking` int NOT NULL,
  `status` enum('menunggu','diproses','selesai','dibatalkan') NOT NULL,
  `keterangan` text,
  `changed_by` int DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `booking_history`
--

INSERT INTO `booking_history` (`id_history`, `id_booking`, `status`, `keterangan`, `changed_by`, `created_at`) VALUES
(1, 1, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-03 11:09:59'),
(2, 1, 'diproses', 'Status diubah menjadi diproses', 2, '2026-12-03 11:10:48'),
(3, 2, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-03 11:51:41'),
(4, 2, 'diproses', 'Status diubah menjadi diproses', 2, '2026-12-03 12:05:45'),
(5, 2, 'selesai', 'Status diubah menjadi selesai', 2, '2026-12-03 12:06:38'),
(6, 1, 'dibatalkan', 'Booking dibatalkan', 1, '2026-12-03 12:22:36'),
(7, 3, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-03 12:43:48'),
(8, 4, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-03 12:57:02'),
(9, 5, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-03 12:59:45'),
(10, 6, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-09 08:52:03'),
(11, 7, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-09 08:56:38'),
(12, 8, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-10 10:07:26'),
(13, 9, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-13 03:55:45'),
(14, 9, 'diproses', 'Status diubah menjadi diproses', 2, '2026-12-13 03:56:15'),
(15, 9, 'selesai', 'Status diubah menjadi selesai', 2, '2026-12-13 03:56:22'),
(16, 10, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-13 04:52:38'),
(17, 10, 'dibatalkan', 'Booking dibatalkan', 9, '2026-12-13 04:52:48'),
(18, 8, 'diproses', 'Status diubah menjadi diproses', 2, '2026-12-13 04:55:17'),
(19, 11, 'menunggu', 'Booking dibuat oleh pelanggan', NULL, '2026-12-13 04:59:36');

-- --------------------------------------------------------

--
-- Table structure for table `booking_services`
--

CREATE TABLE `booking_services` (
  `id_booking_service` int NOT NULL,
  `id_booking` int NOT NULL,
  `id_service` int NOT NULL,
  `id_service_price` int DEFAULT NULL,
  `harga_saat_booking` decimal(12,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `booking_services`
--

INSERT INTO `booking_services` (`id_booking_service`, `id_booking`, `id_service`, `id_service_price`, `harga_saat_booking`) VALUES
(1, 1, 3, NULL, NULL),
(2, 1, 1, NULL, NULL),
(3, 2, 4, NULL, NULL),
(4, 3, 1, NULL, NULL),
(5, 3, 2, NULL, NULL),
(6, 4, 3, NULL, NULL),
(7, 5, 3, NULL, NULL),
(8, 5, 2, NULL, NULL),
(9, 6, 1, NULL, NULL),
(10, 6, 2, NULL, NULL),
(11, 7, 3, NULL, NULL),
(12, 7, 2, NULL, NULL),
(13, 8, 3, NULL, NULL),
(14, 8, 2, NULL, NULL),
(15, 9, 1, NULL, NULL),
(16, 9, 2, NULL, NULL),
(17, 10, 4, NULL, NULL),
(18, 11, 3, NULL, NULL);

--
-- Triggers `booking_services`
--
DELIMITER $$
CREATE TRIGGER `trg_booking_services_after_delete` AFTER DELETE ON `booking_services` FOR EACH ROW BEGIN
  UPDATE bookings
     SET total_harga = (SELECT COALESCE(SUM(harga_saat_booking), 0)
                          FROM booking_services WHERE id_booking = OLD.id_booking)
   WHERE id_booking = OLD.id_booking;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `trg_booking_services_after_insert` AFTER INSERT ON `booking_services` FOR EACH ROW BEGIN
  UPDATE bookings
     SET total_harga = (SELECT COALESCE(SUM(harga_saat_booking), 0)
                          FROM booking_services WHERE id_booking = NEW.id_booking)
   WHERE id_booking = NEW.id_booking;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `trg_booking_services_before_insert` BEFORE INSERT ON `booking_services` FOR EACH ROW BEGIN
  IF NEW.harga_saat_booking IS NULL AND NEW.id_service_price IS NOT NULL THEN
    SET NEW.harga_saat_booking =
      (SELECT harga FROM service_prices WHERE id_service_price = NEW.id_service_price);
  END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `id_reset` int NOT NULL,
  `id_user` int NOT NULL,
  `token` varchar(255) NOT NULL,
  `expired_at` datetime NOT NULL,
  `used_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `registration_otps`
--

CREATE TABLE `registration_otps` (
  `id_registration_otp` int NOT NULL,
  `email` varchar(100) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `no_wa` varchar(20) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `otp_hash` varchar(255) NOT NULL,
  `expires_at` datetime NOT NULL,
  `attempts` int NOT NULL DEFAULT '0',
  `last_sent_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `rentals`
--

CREATE TABLE `rentals` (
  `id_rental` int NOT NULL,
  `id_booking` int NOT NULL,
  `harga_sewa` decimal(12,2) NOT NULL,
  `tanggal_mulai` date NOT NULL,
  `tanggal_jatuh_tempo` date NOT NULL,
  `tanggal_kembali` date DEFAULT NULL,
  `kondisi` enum('belum_kembali','baik','rusak','hilang') NOT NULL DEFAULT 'belum_kembali',
  `hari_terlambat` int NOT NULL DEFAULT '0',
  `denda_keterlambatan` decimal(12,2) NOT NULL DEFAULT '0.00',
  `denda_kondisi` decimal(12,2) NOT NULL DEFAULT '0.00',
  `denda_total` decimal(12,2) NOT NULL DEFAULT '0.00',
  `status_denda` enum('tidak_ada','belum_bayar','lunas') NOT NULL DEFAULT 'tidak_ada',
  `tanggal_bayar` datetime DEFAULT NULL,
  `metode_pembayaran` enum('cash') NOT NULL DEFAULT 'cash',
  `catatan` text,
  `id_admin` int DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ;

--
-- Triggers `rentals`
--
DELIMITER $$
CREATE TRIGGER `trg_rentals_hitung_denda` BEFORE UPDATE ON `rentals` FOR EACH ROW BEGIN
  DECLARE v_late DECIMAL(5,2);
  DECLARE v_rusak DECIMAL(5,2);
  DECLARE v_hilang DECIMAL(5,2);

  IF NEW.tanggal_kembali IS NOT NULL AND NEW.kondisi <> 'belum_kembali' THEN
    SELECT denda_terlambat_per_hari, denda_rusak_percent, denda_hilang_percent
      INTO v_late, v_rusak, v_hilang
      FROM rental_fine_settings ORDER BY id_settings DESC LIMIT 1;

    SET NEW.hari_terlambat = GREATEST(DATEDIFF(NEW.tanggal_kembali, NEW.tanggal_jatuh_tempo), 0);
    SET NEW.denda_keterlambatan = NEW.harga_sewa * (v_late / 100) * NEW.hari_terlambat;

    SET NEW.denda_kondisi = CASE NEW.kondisi
      WHEN 'rusak'  THEN NEW.harga_sewa * (v_rusak / 100)
      WHEN 'hilang' THEN NEW.harga_sewa * (v_hilang / 100)
      ELSE 0
    END;

    SET NEW.denda_total = NEW.denda_keterlambatan + NEW.denda_kondisi;

    IF NEW.denda_total = 0 THEN
      SET NEW.status_denda = 'tidak_ada';
    ELSEIF NEW.status_denda = 'tidak_ada' THEN
      SET NEW.status_denda = 'belum_bayar';
    END IF;
  END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `rental_fine_settings`
--

CREATE TABLE `rental_fine_settings` (
  `id_settings` int NOT NULL,
  `denda_terlambat_per_hari` decimal(5,2) NOT NULL DEFAULT '50.00',
  `denda_rusak_percent` decimal(5,2) NOT NULL DEFAULT '100.00',
  `denda_hilang_percent` decimal(5,2) NOT NULL DEFAULT '100.00',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `rental_fine_settings`
--

INSERT INTO `rental_fine_settings` (`id_settings`, `denda_terlambat_per_hari`, `denda_rusak_percent`, `denda_hilang_percent`, `updated_at`) VALUES
(1, 50.00, 100.00, 100.00, '2026-12-02 14:29:09');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id_review` int NOT NULL,
  `id_user` int NOT NULL,
  `id_booking` int DEFAULT NULL,
  `rating` tinyint NOT NULL,
  `komentar` text,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id_review`, `id_user`, `id_booking`, `rating`, `komentar`, `created_at`) VALUES
(1, 7, NULL, 4, 'bagus', '2026-12-10 09:59:05'),
(2, 7, NULL, 5, 'sesuai ekspektasi', '2026-12-10 10:02:02');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id_service` int NOT NULL,
  `nama_service` varchar(100) NOT NULL,
  `deskripsi` text,
  `gambar` varchar(255) DEFAULT NULL,
  `is_exclusive` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id_service`, `nama_service`, `deskripsi`, `gambar`, `is_exclusive`, `is_active`) VALUES
(1, 'Hairdo', 'Penataan rambut profesional untuk berbagai acara, mulai dari styling kasual hingga pesta dan sanggul tradisional agar tampil memukau.', 'hairdo.jpg', 0, 1),
(2, 'Make Up', 'Tata rias wajah flawless dan tahan lama untuk wisuda, pesta, hingga hari pernikahan menggunakan produk berkualitas tinggi.', 'makeup.jpg', 0, 1),
(3, 'Sewa Baju', 'Koleksi busana elegan mulai dari kebaya modern hingga gaun pesta untuk sempurnakan penampilanmu di momen spesial.', 'sewa_baju.jpg', 0, 1),
(4, 'Kursus', 'Pelatihan kecantikan profesional bersertifikat langsung dari praktisi berpengalaman untuk kamu yang ingin menguasai skill baru atau siap berkarier.', 'kursus.jpg', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `service_prices`
--

CREATE TABLE `service_prices` (
  `id_service_price` int NOT NULL,
  `id_service` int NOT NULL,
  `nama_varian` varchar(100) NOT NULL,
  `harga` decimal(12,2) NOT NULL DEFAULT '0.00',
  `is_active` tinyint NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `service_prices`
--

INSERT INTO `service_prices` (`id_service_price`, `id_service`, `nama_varian`, `harga`, `is_active`) VALUES
(1, 3, 'Adat', 500000.00, 1),
(2, 3, 'Pengantin', 1500000.00, 1),
(3, 3, 'Pawai', 250000.00, 1),
(4, 1, 'Biasa', 250000.00, 1),
(5, 1, 'Pengantin', 1500000.00, 1),
(6, 2, 'Biasa', 250000.00, 1),
(7, 2, 'Pengantin', 1500000.00, 1),
(8, 4, 'Make Up (3 bulan)', 5000000.00, 1),
(9, 4, 'Hair Do (3 bulan)', 5000000.00, 1);

-- --------------------------------------------------------

--
-- Table structure for table `site_settings`
--

CREATE TABLE `site_settings` (
  `setting_key` varchar(50) NOT NULL,
  `setting_value` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `site_settings`
--

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('alamat', 'Baloi Indah, Kec. Lubuk Baja, Kota Batam, Kepulauan Riau'),
('jam_operasional', '08.00 - 20.00'),
('link_wa_pemilik', 'https://wa.me/62XXXXXXXXXX');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id_user` int NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `no_wa` varchar(20) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('admin','customer') NOT NULL DEFAULT 'customer',
  `foto` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id_user`, `nama`, `email`, `no_wa`, `password_hash`, `role`, `foto`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Shabrina Alisya Putri', 'shabrinaalisya@gmail.com', '123456789', '$2b$12$w4eKU1lClQ5i2Qro1B4mf.2yJ7n5nP8lNMOHaYfDm/3IzD4iZgLvO', 'customer', 'avatar3.png', 1, '2026-12-03 09:44:07', '2026-12-10 09:10:55'),
(2, 'admin', 'adminonnysalon@gmail.com', NULL, '$2b$12$lXD9NqlfS9XrdrX5D/GzE.CwTJvLzgFDPorNRBl3M7KoSxHD2EkNm', 'admin', 'avatar1.png', 1, '2026-12-03 10:35:11', '2026-12-10 11:43:00'),
(3, 'pak N.', 'uib@gmail.com', '677676767676', '$2b$12$H8bKz43s275qXq/OjgUnXOFf8o2rn83xNw7jMV/d8Zp9wQM3gRQGS', 'customer', NULL, 1, '2026-12-03 12:54:35', '2026-12-03 12:54:35'),
(4, 'dorakenkun', 'dora@gmail.com', '083192929276', '$2b$12$rfVkSCKl4x6MD2TXMrRdUex3o0J/tzNT4b8e.moUQm4uzj5C7isdu', 'customer', NULL, 1, '2026-12-08 10:21:53', '2026-12-08 10:21:53'),
(5, 'mia', 'miaaulia@gmail.com', '083192662807', '$2b$12$1zeJKlPJ0.XHN0WYcuXLzeyZQ7uw7Gpcjgz13yNKC3iRmG1C4phsG', 'customer', NULL, 1, '2026-12-09 07:01:51', '2026-12-09 07:01:51'),
(6, 'Si Imut Diva', 'divaimut@gmail.com', '082288312601', '$2b$12$vI3c3JBokdvNikv5JxiyrOIVmlDTDNf276BZcr8sVwn5NecNwzrTq', 'customer', NULL, 1, '2026-12-09 08:35:53', '2026-12-09 08:35:53'),
(7, 'siti', 'siti@gmail.com', '083131313131', '$2b$12$MFqnsM3CnapY7QVae.iJtOVXblpD2XMJho4YyjwL.5s67ocrPbBSm', 'customer', 'avatar4.png', 1, '2026-12-10 09:11:54', '2026-12-10 09:36:02'),
(9, 'bina', 'shabrina.archieve@gmail.com', '0811990848', '$2b$12$0ZnxGmMG7BnHKVy9kHmKF.TeuJlMrvDTJSiw7w/IIWAoocf9Mi5fa', 'customer', 'avatar1.png', 1, '2026-12-13 02:26:13', '2026-12-13 02:26:15');

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_booking_counts`
-- (See below for the actual view)
--
CREATE TABLE `v_booking_counts` (
`status` enum('menunggu','diproses','selesai','dibatalkan')
,`jumlah` bigint
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_booking_list`
-- (See below for the actual view)
--
CREATE TABLE `v_booking_list` (
`id_booking` int
,`id_user` int
,`nama_pemesan` varchar(100)
,`no_wa` varchar(20)
,`tanggal_booking` datetime
,`status` enum('menunggu','diproses','selesai','dibatalkan')
,`detail` text
,`layanan` text
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_booking_rincian`
-- (See below for the actual view)
--
CREATE TABLE `v_booking_rincian` (
`id_booking` int
,`nama_service` varchar(100)
,`nama_varian` varchar(100)
,`harga_saat_booking` decimal(12,2)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_rating_summary`
-- (See below for the actual view)
--
CREATE TABLE `v_rating_summary` (
`rata_rata` decimal(5,1)
,`jumlah_ulasan` bigint
);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id_booking`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_tanggal` (`tanggal_booking`),
  ADD KEY `id_user` (`id_user`);

--
-- Indexes for table `booking_history`
--
ALTER TABLE `booking_history`
  ADD PRIMARY KEY (`id_history`),
  ADD KEY `id_booking` (`id_booking`),
  ADD KEY `changed_by` (`changed_by`);

--
-- Indexes for table `booking_services`
--
ALTER TABLE `booking_services`
  ADD PRIMARY KEY (`id_booking_service`),
  ADD UNIQUE KEY `uq_booking_service` (`id_booking`,`id_service`),
  ADD KEY `id_service` (`id_service`),
  ADD KEY `fk_booking_services_price` (`id_service_price`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`id_reset`),
  ADD KEY `idx_token` (`token`),
  ADD KEY `id_user` (`id_user`);

--
-- Indexes for table `registration_otps`
--
ALTER TABLE `registration_otps`
  ADD PRIMARY KEY (`id_registration_otp`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `rentals`
--
ALTER TABLE `rentals`
  ADD PRIMARY KEY (`id_rental`),
  ADD UNIQUE KEY `id_booking` (`id_booking`),
  ADD KEY `id_admin` (`id_admin`);

--
-- Indexes for table `rental_fine_settings`
--
ALTER TABLE `rental_fine_settings`
  ADD PRIMARY KEY (`id_settings`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id_review`),
  ADD UNIQUE KEY `id_booking` (`id_booking`),
  ADD KEY `id_user` (`id_user`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id_service`),
  ADD UNIQUE KEY `nama_service` (`nama_service`);

--
-- Indexes for table `service_prices`
--
ALTER TABLE `service_prices`
  ADD PRIMARY KEY (`id_service_price`),
  ADD UNIQUE KEY `uq_service_varian` (`id_service`,`nama_varian`);

--
-- Indexes for table `site_settings`
--
ALTER TABLE `site_settings`
  ADD PRIMARY KEY (`setting_key`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id_booking` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `booking_history`
--
ALTER TABLE `booking_history`
  MODIFY `id_history` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `booking_services`
--
ALTER TABLE `booking_services`
  MODIFY `id_booking_service` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `password_resets`
--
ALTER TABLE `password_resets`
  MODIFY `id_reset` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `registration_otps`
--
ALTER TABLE `registration_otps`
  MODIFY `id_registration_otp` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `rentals`
--
ALTER TABLE `rentals`
  MODIFY `id_rental` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `rental_fine_settings`
--
ALTER TABLE `rental_fine_settings`
  MODIFY `id_settings` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id_review` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id_service` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `service_prices`
--
ALTER TABLE `service_prices`
  MODIFY `id_service_price` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id_user` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

-- --------------------------------------------------------

--
-- Structure for view `v_booking_counts`
--
DROP TABLE IF EXISTS `v_booking_counts`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_booking_counts`  AS SELECT `bookings`.`status` AS `status`, count(0) AS `jumlah` FROM `bookings` GROUP BY `bookings`.`status` ;

-- --------------------------------------------------------

--
-- Structure for view `v_booking_list`
--
DROP TABLE IF EXISTS `v_booking_list`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_booking_list`  AS SELECT `b`.`id_booking` AS `id_booking`, `b`.`id_user` AS `id_user`, `b`.`nama_pemesan` AS `nama_pemesan`, `b`.`no_wa` AS `no_wa`, `b`.`tanggal_booking` AS `tanggal_booking`, `b`.`status` AS `status`, `b`.`detail` AS `detail`, group_concat(`s`.`nama_service` order by `s`.`id_service` ASC separator ' | ') AS `layanan` FROM ((`bookings` `b` left join `booking_services` `bs` on((`bs`.`id_booking` = `b`.`id_booking`))) left join `services` `s` on((`s`.`id_service` = `bs`.`id_service`))) GROUP BY `b`.`id_booking` ;

-- --------------------------------------------------------

--
-- Structure for view `v_booking_rincian`
--
DROP TABLE IF EXISTS `v_booking_rincian`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_booking_rincian`  AS SELECT `bs`.`id_booking` AS `id_booking`, `s`.`nama_service` AS `nama_service`, `sp`.`nama_varian` AS `nama_varian`, `bs`.`harga_saat_booking` AS `harga_saat_booking` FROM ((`booking_services` `bs` join `services` `s` on((`s`.`id_service` = `bs`.`id_service`))) left join `service_prices` `sp` on((`sp`.`id_service_price` = `bs`.`id_service_price`))) ;

-- --------------------------------------------------------

--
-- Structure for view `v_rating_summary`
--
DROP TABLE IF EXISTS `v_rating_summary`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_rating_summary`  AS SELECT round(avg(`reviews`.`rating`),1) AS `rata_rata`, count(0) AS `jumlah_ulasan` FROM `reviews` ;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`);

--
-- Constraints for table `booking_history`
--
ALTER TABLE `booking_history`
  ADD CONSTRAINT `booking_history_ibfk_1` FOREIGN KEY (`id_booking`) REFERENCES `bookings` (`id_booking`) ON DELETE CASCADE,
  ADD CONSTRAINT `booking_history_ibfk_2` FOREIGN KEY (`changed_by`) REFERENCES `users` (`id_user`) ON DELETE SET NULL;

--
-- Constraints for table `booking_services`
--
ALTER TABLE `booking_services`
  ADD CONSTRAINT `booking_services_ibfk_1` FOREIGN KEY (`id_booking`) REFERENCES `bookings` (`id_booking`) ON DELETE CASCADE,
  ADD CONSTRAINT `booking_services_ibfk_2` FOREIGN KEY (`id_service`) REFERENCES `services` (`id_service`),
  ADD CONSTRAINT `fk_booking_services_price` FOREIGN KEY (`id_service_price`) REFERENCES `service_prices` (`id_service_price`) ON DELETE SET NULL;

--
-- Constraints for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD CONSTRAINT `password_resets_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE CASCADE;

--
-- Constraints for table `rentals`
--
ALTER TABLE `rentals`
  ADD CONSTRAINT `rentals_ibfk_1` FOREIGN KEY (`id_booking`) REFERENCES `bookings` (`id_booking`) ON DELETE CASCADE,
  ADD CONSTRAINT `rentals_ibfk_2` FOREIGN KEY (`id_admin`) REFERENCES `users` (`id_user`) ON DELETE SET NULL;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`id_booking`) REFERENCES `bookings` (`id_booking`) ON DELETE SET NULL;

--
-- Constraints for table `service_prices`
--
ALTER TABLE `service_prices`
  ADD CONSTRAINT `fk_service_prices_service` FOREIGN KEY (`id_service`) REFERENCES `services` (`id_service`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
