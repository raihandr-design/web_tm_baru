-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 07, 2026 at 07:44 AM
-- Server version: 8.4.3
-- PHP Version: 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `teknikminyak`
--

-- --------------------------------------------------------

--
-- Table structure for table `alumni`
--

CREATE TABLE `alumni` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `graduation_year` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sector` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role_title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `alumni`
--

INSERT INTO `alumni` (`id`, `name`, `graduation_year`, `sector`, `role_title`, `company`, `summary`, `photo`, `order`, `created_at`, `updated_at`) VALUES
(3, 'Siti Rahmawati, S.T.', '2021', 'Jasa & Teknologi Migas', 'Field Engineer - Well Construction', 'SLB (Schlumberger)', NULL, NULL, 2, '2026-11-15 12:37:37', '2026-11-15 12:37:37'),
(4, 'Rizky Maulana, S.T.', '2022', 'Hulu Migas', 'Junior Reservoir Engineer', 'Medco E&P Indonesia', NULL, NULL, 3, '2026-11-15 12:37:37', '2026-11-15 12:37:37'),
(5, 'Nadia Putri Utami, S.T.', '2023', 'Pemerintahan & Kebijakan Energi', 'Analis Konservasi & Transisi Energi', 'Kementerian ESDM', NULL, NULL, 4, '2026-11-15 12:37:37', '2026-11-15 12:37:37'),
(7, '34t34', 'dfvdvfd', 'vffdvfdascasvchjv', 'avchcjsdvs', 'svsdvds', NULL, 'alumni/WulZkCBOSXlful4kJbDPbAzFQMLk6BSlasMd4d3A.jpg', 5, '2026-11-30 07:51:37', '2026-11-30 07:51:37'),
(8, 'rehan', '2027', 'sales engineering', 'priduction', 'pertamina', NULL, NULL, 6, '2026-12-04 09:32:17', '2026-12-04 09:32:17'),
(9, 'wqdqdq', '20100', 'jasa & teknologi migas', 'qfqfq', 'qfwqfqqwfq', NULL, NULL, 6, '2026-12-04 18:05:54', '2026-12-04 18:05:54');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` bigint UNSIGNED NOT NULL,
  `semester` tinyint UNSIGNED NOT NULL,
  `code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sks` tinyint UNSIGNED NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `order` int NOT NULL DEFAULT '1',
  `description` text COLLATE utf8mb4_unicode_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `semester`, `code`, `name`, `sks`, `category`, `created_at`, `updated_at`, `order`, `description`) VALUES
(1, 1, 'TP101', 'Matematika Dasar I (Kalkulus)', 3, 'Dasar Sains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(2, 1, 'TP102', 'Fisika Dasar I & Praktikum', 3, 'Dasar Sains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(3, 1, 'TP103', 'Kimia Dasar & Praktikum', 3, 'Dasar Sains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(4, 1, 'TP104', 'Pengantar Teknik Perminyakan', 2, 'Keahlian Inti', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(5, 1, 'TP105', 'Geologi Dasar & Praktikum', 3, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(6, 1, 'MKU01', 'Pendidikan Agama & Etika', 2, 'Wajib Umum', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(7, 1, 'MKU02', 'Bahasa Inggris Teknik', 2, 'Wajib Umum', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(8, 1, 'MKU03', 'Pancasila & Kewarganegaraan', 2, 'Wajib Umum', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(9, 2, 'TP201', 'Matematika Dasar II', 3, 'Dasar Sains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(10, 2, 'TP202', 'Fisika Dasar II & Praktikum', 3, 'Dasar Sains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(11, 2, 'TP203', 'Mineralogi & Petrologi (+ Praktikum)', 3, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(12, 2, 'TP204', 'Termodinamika Teknik', 3, 'Dasar Teknik', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(13, 2, 'TP205', 'Mekanika Fluida', 3, 'Dasar Teknik', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(14, 2, 'TP206', 'Pemrograman Komputer & Komputasi', 3, 'Dasar Teknik', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(15, 2, 'MKU04', 'Bahasa Indonesia & Penulisan Ilmiah', 2, 'Wajib Umum', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(16, 3, 'TP301', 'Matematika Teknik Perminyakan', 3, 'Dasar Teknik', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(17, 3, 'TP302', 'Geologi Struktur & Sedimentologi', 3, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(18, 3, 'TP303', 'Sifat Fisik Batuan Reservoir & Praktikum', 3, 'Reservoir', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(19, 3, 'TP304', 'Sifat Fisik Fluida Reservoir & Praktikum', 3, 'Reservoir', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(20, 3, 'TP305', 'Teknik Pemboran I', 3, 'Pemboran', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(21, 3, 'TP306', 'Praktikum Lumpur Pemboran', 2, 'Pemboran', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(22, 3, 'TP307', 'Statistika & Analisis Data Teknik', 3, 'Dasar Teknik', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(23, 4, 'TP401', 'Teknik Reservoir I', 3, 'Reservoir', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(24, 4, 'TP402', 'Teknik Pemboran II & Penyemenan', 3, 'Pemboran', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(25, 4, 'TP403', 'Praktikum Semen Pemboran', 1, 'Pemboran', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(26, 4, 'TP404', 'Teknik Produksi I', 3, 'Produksi', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(27, 4, 'TP405', 'Penilaian Formasi (Well Logging)', 3, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(28, 4, 'TP406', 'Geologi Minyak & Gas Bumi', 3, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(29, 4, 'TP407', 'Keselamatan & Kesehatan Kerja (K3) Migas', 2, 'HSE & Manajemen', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(30, 4, 'TP408', 'Kuliah Lapangan Geologi', 2, 'Geosains', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(31, 5, 'TP501', 'Teknik Reservoir II', 3, 'Reservoir', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(32, 5, 'TP502', 'Teknik Produksi II (Artificial Lift)', 3, 'Produksi', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(33, 5, 'TP503', 'Pengujian Sumur (Well Testing)', 3, 'Reservoir', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(34, 5, 'TP504', 'Fasilitas Produksi Permukaan', 3, 'Produksi', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(35, 5, 'TP505', 'Teknik Gas Bumi', 3, 'Produksi', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(36, 5, 'TP506', 'Pemboran Berarah & Horizontal', 3, 'Pemboran', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(37, 5, 'TP507', 'Praktikum Teknik Produksi', 2, 'Produksi', '2026-11-30 06:41:25', '2026-11-30 06:41:25', 1, NULL),
(38, 6, 'TP601', 'Simulasi Reservoir & Praktikum', 3, 'Reservoir', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(39, 6, 'TP602', 'Enhanced Oil Recovery (EOR)', 3, 'Reservoir', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(40, 6, 'TP603', 'Komplesi & Kerja Ulang Sumur (Workover)', 3, 'Produksi', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(41, 6, 'TP604', 'Ekonomi Migas & Manajemen Proyek', 3, 'HSE & Manajemen', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(42, 6, 'TP605', 'Teknik Panas Bumi (Geothermal)', 3, 'Energi Terbarukan', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(43, 6, 'TP606', 'Metodologi Penelitian Teknik', 3, 'Keahlian Inti', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(44, 7, 'TP701', 'Kerja Praktik / Magang Industri', 4, 'Keahlian Inti', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(45, 7, 'TP702', 'Perencanaan Pengembangan Lapangan (POD)', 3, 'Keahlian Inti', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(46, 7, 'TP703', 'Transisi Energi & CCUS (Carbon Capture)', 3, 'Energi Terbarukan', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(47, 7, 'TP704', 'Mata Kuliah Pilihan I', 3, 'Pilihan', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(48, 7, 'TP705', 'Mata Kuliah Pilihan II', 3, 'Pilihan', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(49, 8, 'TP801', 'Seminar Proposal Tugas Akhir', 2, 'Tugas Akhir', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(50, 8, 'TP802', 'Skripsi / Tugas Akhir', 6, 'Tugas Akhir', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(51, 8, 'TP803', 'Kapita Selekta & Etika Profesi Insinyur', 2, 'HSE & Manajemen', '2026-11-30 06:41:26', '2026-11-30 06:41:26', 1, NULL),
(52, 1, '2849243', 'svcsvsd', 2, 'Wajib Prodi', '2026-11-30 07:41:00', '2026-11-30 07:41:00', 1, 'svsdvsdvdsv'),
(53, 8, 'vsvdsds2t4t3', 'acacsacsacas', 2, 'Wajib Prodi', '2026-12-06 08:15:15', '2026-12-06 08:15:15', 1, 'acascsacsacsacac'),
(54, 11, 'qcascacss', 'sdvsvsvs', 2, 'Wajib Universitas', '2026-12-06 08:17:15', '2026-12-06 08:17:15', 1, 'svdsvsvsvds');

-- --------------------------------------------------------

--
-- Table structure for table `curriculum_courses`
--

CREATE TABLE `curriculum_courses` (
  `id` bigint UNSIGNED NOT NULL,
  `semester` tinyint UNSIGNED NOT NULL,
  `code` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sks` tinyint UNSIGNED NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `histories`
--

CREATE TABLE `histories` (
  `id` bigint UNSIGNED NOT NULL,
  `year_label` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int UNSIGNED NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `histories`
--

INSERT INTO `histories` (`id`, `year_label`, `title`, `description`, `image`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Tahap Pendirian', 'Pembentukan Program Studi S1 Teknik Perminyakan', 'Program Studi S1 Teknik Perminyakan dibentuk di bawah Fakultas Teknik Universitas Tanri Abeng University untuk mencetak sarjana teknik (S.T.) yang menguasai rekayasa hulu migas, eksplorasi, pemboran, produksi, dan manajemen reservoir.', NULL, 1, 1, '2026-12-06 02:45:52', '2026-12-06 02:45:52'),
(2, 'Penguatan Praktikum', 'Pengembangan Laboratorium & Praktikum Keprofesian', 'Penyelenggaraan praktikum dan pengujian teknis di laboratorium untuk mendukung pemahaman mahasiswa pada analisis fluida reservoir, sifat fisik batuan, lumpur dan operasi pemboran, serta simulasi teknik perminyakan.', NULL, 2, 1, '2026-12-06 02:45:52', '2026-12-06 02:45:52'),
(3, 'Kemahasiswaan & Jejaring', 'Aktivasi HMTM TAU & Pembinaan Jejaring Alumni', 'Penguatan organisasi kemahasiswaan HMTM TAU serta hubungan alumni yang berkiprah di sektor energi dan jasa penunjang migas guna memperluas wawasan industri, kepemimpinan, dan kesiapan karier lulusan.', NULL, 3, 1, '2026-12-06 02:45:52', '2026-12-06 02:45:52'),
(4, 'Era Transformasi Energi', 'Adaptasi Kurikulum Berbasis Industri & Keberlanjutan Energi', 'Penyesuaian pembelajaran dan kompetensi lulusan agar relevan dengan dinamika industri migas modern, efisiensi operasi, keselamatan kerja (HSE), serta transisi dan keberlanjutan energi.', NULL, 4, 1, '2026-12-06 02:45:52', '2026-12-06 02:45:52'),
(5, 'qfqfqqfqw', 'qfwqfqfwqfqwfwq', 'qwfqwfqfqwfwqfqwwqfqqw', 'histories/JawTk7DL6QD7MWsUrjqhZeAf9zeLry4ttARnfMqA.jpg', 13, 1, '2026-12-06 03:12:33', '2026-12-06 03:12:33');

-- --------------------------------------------------------

--
-- Table structure for table `hmtm_divisions`
--

CREATE TABLE `hmtm_divisions` (
  `id` bigint UNSIGNED NOT NULL,
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `head_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hmtm_programs`
--

CREATE TABLE `hmtm_programs` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `detail` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `laboratories`
--

CREATE TABLE `laboratories` (
  `id` bigint UNSIGNED NOT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `equipment` text COLLATE utf8mb4_unicode_ci,
  `head_of_lab` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `modules` text COLLATE utf8mb4_unicode_ci,
  `safety_notes` text COLLATE utf8mb4_unicode_ci,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `laboratories`
--

INSERT INTO `laboratories` (`id`, `code`, `name`, `slug`, `summary`, `description`, `equipment`, `head_of_lab`, `image`, `created_at`, `updated_at`, `modules`, `safety_notes`, `photo`) VALUES
(1, 'LAB-01', 'Laboratorium Geologi Dasar & Batuan', 'lab-geologi-dasar-batuan', NULL, 'Praktikum identifikasi mineral, uji kekerasan (scratch test), pengujian HCl, serta klasifikasi batuan sedimen dan metamorf.', NULL, 'Rina Marlina, S.T., M.Eng.', 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=800&q=80', '2026-11-15 04:54:59', '2026-11-15 04:54:59', NULL, NULL, NULL),
(2, 'LAB-02', 'Laboratorium Analisis Fluida Reservoir', 'lab-analisis-fluida-reservoir', NULL, 'Pengujian sifat fisik fluida hidrokarbon (viskositas, densitas, PVT) dan analisis sampel inti batuan (core analysis).', NULL, 'Dr. Ir. Hendra Wijaya, M.T.', 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80', '2026-11-15 04:54:59', '2026-11-15 04:54:59', NULL, NULL, NULL),
(3, 'LAB-03', 'Laboratorium Teknik Pemboran & K3', 'lab-teknik-pemboran-k3', NULL, 'Simulasi lumpur pemboran (drilling mud), hidrolika pemboran, serta penerapan standar Keselamatan dan Kesehatan Kerja (K3) Migas.', NULL, 'Ir. Bambang Sutrisno, M.Sc.', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', '2026-11-15 04:54:59', '2026-11-15 04:54:59', NULL, NULL, NULL),
(4, '324234', 'vsdvdsv', 'vsdvdsv-7mrw', NULL, '32r2r2', '2r2r23', 'dvsvsdv', 'laboratories/UAiJZLrExM7mSO8wz1BGKVXTY3vnJXykassGu4QV.jpg', '2026-11-30 06:12:01', '2026-11-30 06:12:01', '32r2323r', '23r32r2', NULL),
(6, '35353', '25235', '25235-yong', NULL, '353453', 'sdfsfds', '353543', 'laboratories/34nmVB8Wsl9aKW2zub7SwkjX0keeKuHfWkUHe65D.jpg', '2026-11-30 06:14:56', '2026-11-30 06:14:56', 'dsfsdfds', 'sdfsdfds', NULL),
(7, 'LAB-TDR', 'lab tidur', 'lab-tidur-w82j', NULL, 'NGAPAIN AJA BEBAS', 'KASUR', 'REHAN', 'laboratories/gNR2gTLIxXljMB2Vk0faCkwDGJD62cOKrHQroEA2.jpg', '2026-11-30 07:53:22', '2026-11-30 07:53:22', 'TIDUR LAH', 'GA ADA', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `lecturers`
--

CREATE TABLE `lecturers` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nidn` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expertise` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `lecturers`
--

INSERT INTO `lecturers` (`id`, `name`, `nidn`, `role`, `expertise`, `email`, `photo`, `order`, `created_at`, `updated_at`) VALUES
(7, 'Rina Kusumawardani, S.T., M.Eng.', '0422038502', 'Sekretaris Program Studi', 'Teknik Pemboran & Fluida Komplesi', NULL, NULL, 2, '2026-11-15 12:29:36', '2026-11-15 12:29:36'),
(8, 'Fajar Nugroho, S.T., M.T.', '0411118903', 'Dosen Tetap', 'Teknik Produksi & Artificial Lift', NULL, NULL, 3, '2026-11-15 12:29:36', '2026-11-15 12:29:36'),
(9, 'Dian Permatasari, S.Si., M.T.', '0409069104', 'Kepala Laboratorium', 'Geologi Migas & Petrofisika', NULL, NULL, 4, '2026-11-15 12:29:36', '2026-11-30 08:02:39'),
(10, 'vsvsvs', 'svsdvdsvs', 'Dosen Tetap', 'svsdvsdvsd', NULL, 'lecturers/3qMPmNyCspdnPTdJKNmYDFEBzDnqzMmqRJNdtSf7.png', 5, '2026-11-30 02:04:03', '2026-11-30 02:04:03'),
(11, 'rean', '10025016', 'Dosen migas', 'tidur', NULL, 'lecturers/b8oEE69YVdYXytVWdeACGM547k1IhBK3pQIv36sJ.jpg', 6, '2026-11-30 07:52:36', '2026-11-30 07:52:36'),
(12, 'Dr. Laras Destiani Pratiwi, S.T., M.Eng.', '762716371381', 'Dosen Tetap', 'Teknik Perminyakan', NULL, NULL, 7, '2026-12-04 01:55:04', '2026-12-04 01:55:04'),
(13, 'ssfdvfevev', 'vdfvdvfdvfd', 'Dosen Tetap', 'dvdvdfvdfvfdv', NULL, 'lecturers/wdmrUac8yQuEgB3qrlZPPKEiZK5U2GfJYtxiQTI5.jpg', 7, '2026-12-06 08:39:48', '2026-12-06 08:39:48');

-- --------------------------------------------------------

--
-- Table structure for table `media_galleries`
--

CREATE TABLE `media_galleries` (
  `id` bigint UNSIGNED NOT NULL,
  `imageable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `imageable_id` bigint UNSIGNED NOT NULL,
  `file_path` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `caption` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_cover` tinyint(1) NOT NULL DEFAULT '0',
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2024_01_01_000000_create_passkeys_table', 1),
(5, '2025_08_14_170933_add_two_factor_columns_to_users_table', 1),
(6, '2026_01_27_000001_create_teams_table', 1),
(7, '2026_01_27_000002_add_current_team_id_to_users_table', 1),
(8, '2026_11_14_123805_create_personal_access_tokens_table', 1),
(9, '2026_11_15_101840_create_study_program_profiles_table', 2),
(10, '2026_11_15_114029_create_programs_table', 3),
(11, '2026_11_15_114039_create_news_table', 3),
(12, '2026_11_15_115210_create_lecturers_table', 3),
(13, '2026_11_15_115221_create_laboratories_table', 3),
(14, '2026_11_15_150459_create_prodi_profiles_table', 4),
(15, '2026_11_15_150508_create_organization_structures_table', 4),
(16, '2026_11_15_150514_create_alumni_table', 4),
(17, '2026_11_15_152520_create_profile_management_tables', 5),
(18, '2026_11_15_164821_add_details_to_laboratories_and_create_hmtm_tables', 6),
(19, '2026_11_15_184439_reate_media_galleries_table', 7),
(20, '2026_11_15_191227_add_photo_column_to_all_tables', 8),
(21, '2026_11_15_192221_create_academic_tables', 9),
(22, '2026_11_30_082535_add_published_at_to_news_table', 10),
(23, '2026_11_30_083517_make_image_nullable_in_laboratories_table', 11),
(24, '2026_11_30_084500_ensure_media_columns_exist_on_content_tables', 11),
(25, '2026_11_30_130951_add_missing_columns_to_laboratories_table', 12),
(26, '2026_11_30_132104_create_curriculum_courses_table', 13),
(27, '2026_11_30_133357_create_courses_table', 14),
(28, '2026_11_30_143744_add_order_to_courses_table', 15),
(29, '2026_11_30_144010_add_description_to_courses_table', 16),
(30, '2026_12_04_151709_create_sliders_table', 17),
(31, '2026_12_04_210318_drop_unique_slug_from_student_organizations_table', 18),
(32, '2026_12_06_093743_2026_12_06_000001_create_histories_table', 19);

-- --------------------------------------------------------

--
-- Table structure for table `news`
--

CREATE TABLE `news` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `excerpt` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `published_date` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `published_at` timestamp NULL DEFAULT NULL,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `news`
--

INSERT INTO `news` (`id`, `title`, `slug`, `category`, `excerpt`, `content`, `published_date`, `created_at`, `updated_at`, `published_at`, `photo`, `image`) VALUES
(1, 'Pembukaan Gelombang I Penerimaan Mahasiswa Baru 2026/2027', 'pembukaan-gelombang-1-pmb-2026', 'Akademik', 'Pendaftaran jalur prestasi akademik dan beasiswa penuh kini resmi dibuka secara daring melalui portal PMB.', 'Program Studi S1 Teknik Perminyakan resmi membuka penerimaan mahasiswa baru gelombang pertama untuk tahun akademik 2026/2027.\n\nCalon mahasiswa dapat memilih jalur seleksi rapor, jalur prestasi olimpiade sains, maupun jalur reguler. Tersedia potongan biaya pendidikan hingga 100% bagi pendaftar dengan peringkat paralel terbaik di sekolah asal.', '12 November 2026', '2026-11-15 05:11:55', '2026-11-15 05:11:55', NULL, NULL, NULL),
(2, 'Tim Mahasiswa Raih Juara 1 Kompetisi Karya Tulis Ilmiah Energi Nasional', 'juara-1-kti-energi-nasional', 'Riset & Inovasi', 'Inovasi terkait efisiensi energi dan kerangka Energy Trilemma berhasil mengungguli puluhan universitas lain.', 'Delegasi mahasiswa Himpunan Mahasiswa Teknik Perminyakan (HMTM) berhasil menyabet juara pertama dalam ajang kompetisi karya tulis ilmiah tingkat nasional.\n\nKarya ilmiah tersebut membahas optimalisasi pemanfaatan energi transisi serta keseimbangan aspek ketahanan energi, keterjangkauan, dan keberlanjutan lingkungan (Energy Trilemma).', '05 November 2026', '2026-11-15 05:11:55', '2026-11-15 05:11:55', NULL, NULL, NULL),
(3, 'Kuliah Umum: Keselamatan Kerja (K3) di Industri Migas Modern', 'kuliah-umum-k3-industri-migas', 'Kemahasiswaan', 'Menghadirkan praktisi industri nasional untuk membekali mahasiswa dengan standar keselamatan internasional.', 'Himpunan mahasiswa menyelenggarakan kuliah umum yang membahas standar Kesehatan dan Keselamatan Kerja (K3) di sektor hulu minyak dan gas bumi bersama praktisi senior industri.\n\nKegiatan ini bertujuan membekali mahasiswa sebelum melaksanakan Kerja Praktik (KP) di lapangan migas maupun panas bumi.', '28 Oktober 2026', '2026-11-15 05:11:55', '2026-11-15 05:11:55', NULL, NULL, NULL),
(6, 'jojo ganteng', 'acmdsbvcsd-ls0j', 'ngasal aja', 'gosip', 'gosip', '2026-11-30', '2026-11-30 07:51:57', '2026-12-02 02:42:06', '2026-11-29 17:00:00', NULL, 'news/axvu0PKgZMYoSDk9yDMZT87NHQ5Kj5eoc5tgKwvF.jpg'),
(7, 'bitaaa cantikk bgtt pcrnyaa louis ganteng', 'ngasal-aja-nann', 'bita cantik', 'qfdqfjqfq', 'qfdqfjqfq', '2026-12-04', '2026-12-04 01:45:50', '2026-12-04 01:46:53', '2026-12-03 17:00:00', NULL, 'news/eDeliYEj1IRRAX3Vs3pK7tQC2RFAiv9WgLxsYMIk.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `organization_structures`
--

CREATE TABLE `organization_structures` (
  `id` bigint UNSIGNED NOT NULL,
  `position` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `official_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `scope` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `order` int UNSIGNED NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization_structures`
--

INSERT INTO `organization_structures` (`id`, `position`, `official_name`, `scope`, `order`, `created_at`, `updated_at`) VALUES
(4, 'Ketua Prodi', 'siapa aja lah', 'ngapain ya', 1, '2026-12-04 12:47:37', '2026-12-04 12:47:37');

-- --------------------------------------------------------

--
-- Table structure for table `passkeys`
--

CREATE TABLE `passkeys` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `credential_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `credential` json NOT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prodi_profiles`
--

CREATE TABLE `prodi_profiles` (
  `id` bigint UNSIGNED NOT NULL,
  `vision` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `missions` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `accreditation_status` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `accreditation_note` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prodi_profiles`
--

INSERT INTO `prodi_profiles` (`id`, `vision`, `missions`, `accreditation_status`, `accreditation_note`, `created_at`, `updated_at`) VALUES
(1, 'rwhehrehre\nfwgegerge\negergegeg\nacsvsdkjvbsd\nsdvdnbdfbd', 'wgewgwegwegew\nqfdqfwfwef\nwfwfsacvasvcja\nacasbcabcsa', 'Terakreditasi Baik Sekali', 'wgwgewgwgweg', '2026-11-15 09:13:33', '2026-11-30 08:59:31');

-- --------------------------------------------------------

--
-- Table structure for table `programs`
--

CREATE TABLE `programs` (
  `id` bigint UNSIGNED NOT NULL,
  `tag` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `degree` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('hR02OBuwuyAPjjgmN8jb5kgAlzW9CmyLsBFlSCZj', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJHSndzT003djFiYVlQcDJUdHE5MkNCY0ZQQkV3QzVNemdKY0RQQ2RSIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwIiwicm91dGUiOiJob21lIn0sIl9mbGFzaCI6eyJvbGQiOltdLCJuZXciOltdfX0=', 1796621997),
('TezsQQqgaDJ1FAE7eaJOKJPGPrpO5eUgK7AD28j1', 3, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJORkhaN2t4Tks0ZjhQUDlGa0swWVprMU9SSUF1dHhvczJxVVlPRGI5IiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119LCJfcHJldmlvdXMiOnsidXJsIjoiaHR0cDpcL1wvMTI3LjAuMC4xOjgwMDBcL3Byb2ZpbFwvMTIiLCJyb3V0ZSI6InByb2ZpbGUuc2hvdyJ9LCJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI6MywicGFzc3dvcmRfaGFzaF93ZWIiOiJhMzhhNTI1MGFlNThlNzI3YzAxMjI2MTFlYWE1OGE3NzE0NWJjZDczNTM5ZDZkOGUyNjY2NjcwYjdhOGRmMjI2In0=', 1796572763);

-- --------------------------------------------------------

--
-- Table structure for table `sliders`
--

CREATE TABLE `sliders` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image_path` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `button_text` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int UNSIGNED NOT NULL DEFAULT '1',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sliders`
--

INSERT INTO `sliders` (`id`, `title`, `subtitle`, `image_path`, `button_text`, `button_url`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
(4, 'wvfdbfdbd', 'sbsdbdfbfdbfd', 'sliders/z3ny64pmO7vrISQRzWgXzH8KXWCdr94tttmv1qyF.jpg', NULL, NULL, 4, 1, '2026-12-04 09:05:24', '2026-12-04 09:05:24'),
(5, 'bwbewgre', 'eegregrege', 'sliders/3JiT1kDuEDyDUPp1GeU6R56eg5NlWV4rxeoK2os9.jpg', NULL, NULL, 3, 1, '2026-12-04 09:35:45', '2026-12-04 09:35:45'),
(6, 'nkjnjkvfdf', 'dfdmnb,mfdb', 'sliders/ohRcsTaiVw65Nw5EAIU1niJPbujYNDS7ex3qNK67.jpg', 'dbfdbfdbfd', 'dbfdbdbd', 0, 1, '2026-12-04 10:53:05', '2026-12-04 10:53:05'),
(7, 'jbkbqkfbqkfwqfbwqk', 'qfqfwqfqfqw', 'sliders/eBXyIJOL9YNOxlRJYv0HpHZ4SkobRR933b5ZTg9v.jpg', 'jelajahi', '/laboratorium', 1, 1, '2026-12-04 14:50:58', '2026-12-04 14:50:58');

-- --------------------------------------------------------

--
-- Table structure for table `student_organizations`
--

CREATE TABLE `student_organizations` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `period` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cabinet_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `leader_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `leader_role` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tagline` text COLLATE utf8mb4_unicode_ci,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `vision` text COLLATE utf8mb4_unicode_ci,
  `mission` text COLLATE utf8mb4_unicode_ci,
  `divisions` json DEFAULT NULL,
  `programs` json DEFAULT NULL,
  `contact_email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `instagram_handle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logo_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `banner_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `student_organizations`
--

INSERT INTO `student_organizations` (`id`, `name`, `short_name`, `slug`, `period`, `cabinet_name`, `leader_name`, `leader_role`, `tagline`, `description`, `vision`, `mission`, `divisions`, `programs`, `contact_email`, `instagram_handle`, `logo_path`, `banner_path`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Himpunan Mahasiswa Teknik Perminyakan', 'HMTM SPENTA', 'hmtm-spenta', '2026/2027', 'Kabinet Aryaguna Manggala', 'Ketua Himpunan HMTM SPENTA', 'Ketua Himpunan', 'Wadah internal mahasiswa S1 Teknik Perminyakan Universitas Tanri Abeng untuk kepemimpinan, keprofesian, dan kebersamaan.', 'HMTM SPENTA merupakan organisasi kemahasiswaan internal mahasiswa S1 Teknik Perminyakan Universitas Tanri Abeng yang membina kaderisasi, keprofesian migas dan energi, kegiatan olahraga dan seni (Petro Olahraga), serta kewirausahaan dan kemitraan.', 'Menjadikan HMTM SPENTA sebagai himpunan mahasiswa yang solid, berintegritas, dan berdaya saing di bidang rekayasa energi.', 'Membina karakter, kepemimpinan, dan soliditas antar-angkatan mahasiswa Teknik Perminyakan.\nMenguatkan penguasaan keprofesian, riset, dan literasi energi berkelanjutan.\nMengelola program kerja kreatif, kewirausahaan, kemitraan, dan Petro Olahraga secara berkelanjutan.', '[\"Danadyaksa\", \"Artha Karya\", \"Sanggraha\", \"Prastara\", \"Citraloka\"]', '[\"Petro Olahraga & Pekan Keakraban HMTM SPENTA\", \"Seminar & Pelatihan Teknis Hulu Migas dan Transisi Energi\", \"Program Kewirausahaan & Kemitraan Industri\", \"Anggota | Koordinator Danadyaksa | Danadyaksa\", \"Anggota | Koordinator Artha Karya | Artha Karya\", \"Anggota | Koordinator Sanggraha | Sanggraha\", \"Anggota | Koordinator Prastara | Prastara\", \"Anggota | Koordinator Citraloka | Citraloka\"]', 'hmtm.spenta@tau.ac.id', '@hmtm.spenta', NULL, NULL, 1, '2026-12-04 12:06:40', '2026-12-04 12:06:40'),
(2, 'Ikatan Ahli Teknik Perminyakan Indonesia — Seksi Mahasiswa', 'IATMI', 'iatmi', '2026/2027', 'IATMI Student Chapter TAU', 'Ketua Seksi Mahasiswa IATMI TAU', 'Ketua Student Chapter', 'Jejaring keprofesian industri hulu migas dan energi bagi mahasiswa Teknik Perminyakan.', 'IATMI jalur mahasiswa menghubungkan mahasiswa Teknik Perminyakan dengan praktisi industri hulu migas, forum teknis nasional, kuliah tamu praktisi, serta pengembangan standar keinsinyuran perminyakan.', 'Menjadi jembatan utama mahasiswa Teknik Perminyakan menuju jejaring profesional industri hulu migas dan energi.', 'Menyelenggarakan diskusi teknis, bedah kasus lapangan, dan kuliah tamu bersama praktisi migas.\nMendorong keterlibatan mahasiswa dalam forum ilmiah dan jejaring profesional IATMI.\nMembekali mahasiswa dengan wawasan operasional industri, K3, dan tata kelola energi.', '[\"Hubungan Industri & Praktisi\", \"Pengembangan Teknis & Seminar\", \"Kompetisi & Delegasi Ilmiah\", \"Publikasi & Dokumentasi\"]', '[\"Industry Talk & Sharing Session Praktisi Hulu Migas\", \"Technical Study Group Reservoir, Pemboran & Produksi\", \"Partisipasi Forum & Kompetisi Keprofesian IATMI\", \"Anggota | Ketua Student Chapter IATMI TAU | Hubungan Industri & Praktisi\", \"Anggota | Koordinator Teknis & Seminar | Pengembangan Teknis & Seminar\", \"Anggota | Koordinator Kompetisi | Kompetisi & Delegasi Ilmiah\"]', 'iatmi.tau@tau.ac.id', '@iatmi.sm.tau', NULL, NULL, 1, '2026-12-04 12:06:40', '2026-12-04 12:06:40'),
(3, 'Ikatan Alumni Teknik Perminyakan', 'IKAPEM', 'ikapem', '2026/2027', 'Pengurus IKAPEM TAU', 'Ketua IKAPEM', 'Ketua Ikatan Alumni', 'Sinergi alumni lintas angkatan dengan mahasiswa dan program studi S1 Teknik Perminyakan.', 'IKAPEM merupakan wadah silaturahmi dan kolaborasi para alumni Teknik Perminyakan yang berperan dalam mentoring karier, berbagi pengalaman industri, dukungan kegiatan kemahasiswaan, serta penguatan jejaring profesional lulusan.', 'Mewujudkan ikatan alumni yang guyub, kontributif, dan berdampak bagi pengembangan karier lulusan serta kemajuan program studi.', 'Mempererat silaturahmi dan komunikasi alumni lintas angkatan.\nMendukung bimbingan karier, magang, dan wawasan industri bagi mahasiswa aktif.\nBerkolaborasi dengan program studi dan himpunan mahasiswa dalam kegiatan akademik maupun sosial.', '[\"Karier, Mentoring & Jejaring Industri\", \"Pendataan & Silaturahmi Lintas Angkatan\", \"Kemitraan & Pengembangan Program Studi\"]', '[\"Alumni Sharing & Career Mentoring Session\", \"Temu Alumni & Jejaring Industri Hulu Migas\", \"Dukungan Program Akademik & Kemahasiswaan\", \"Anggota | Ketua IKAPEM | Karier, Mentoring & Jejaring Industri\", \"Anggota | Sekretaris IKAPEM | Pendataan & Silaturahmi Lintas Angkatan\", \"Anggota | Koordinator Kemitraan | Kemitraan & Pengembangan Program Studi\"]', 'ikapem.tau@tau.ac.id', '@ikapem.tau', NULL, NULL, 1, '2026-12-04 12:06:40', '2026-12-04 12:06:40'),
(9, 'qhgewgwe', 'IATMI', 'iatmi', '2026/2027', 'FQF', 'vsdvdsq', NULL, 'qfqfqsac', 'acsacsacsa', 'sacasxcav', 'avwqfkbv', '[]', '[]', NULL, 'avasvsavsa', NULL, NULL, 1, '2026-12-04 14:05:31', '2026-12-04 14:05:31'),
(10, 'GFWGDWVS', 'IATMI', 'iatmi', '2026/2027', 'SVSDSVDS', 'SVDSVDSVDS', NULL, 'SVDSVDSVDS', 'SVDSVDSVDS', 'SVDSVDSVSDV', 'SVDSVSVS', '[]', '[]', NULL, 'SVSDVSDVS', NULL, NULL, 1, '2026-12-04 14:07:58', '2026-12-04 14:07:58'),
(11, 'wkhwjhbgww', 'HMTM SPENTA', 'hmtm-spenta', '2027/2028', 'qfqfqwfq', 'qfqfqfwq', 'qwfqfwqfqw', 'qfqfqwfwq', 'qfnjqflwqfwq', 'qfqfwqfqfwqfq', 'qfqfqw\r\nqfqfqwfwq\r\nwqfwqfqwq\r\nqfqwf\r\nwqf', '[\"qfqf\", \"qwfqwfwq\", \"fwqfwqf\", \"wqfqfq\", \"f\"]', '[\"qfwq\", \"wqfqw\", \"fqfwq\", \"fqfq\", \"fwqfq\", \"fq\"]', 'qfqwfwqfwqf@wfvfqfwqfew', 'qfqfwqfqwfqw', 'organizations/logos/vqCBh6c8smRaQ08N3N9QlwQMNaYew257wVZ4LjpV.jpg', 'organizations/banners/sF0JyO3zqX2wtIbbwX1371JlAfe1B8qM04vHBnCI.jpg', 1, '2026-12-04 14:13:45', '2026-12-04 14:13:45'),
(12, 'qfwqfqcwqwqq', 'HMTM SPENTA', 'hmtm-spenta', 'fqwfqfq', 'qwfqwfqw', 'qwfwqfwqf', 'qfwqfwqfwq', 'qfwqfwqf', 'qfwqfqwfwq', 'qfqfwqfq', 'qfwqfqfwq', '[\"qfqwfwq\"]', '[\"qfqwfwqfq\"]', 'qfqwfwqfwq@fwqfqwf', 'wqfqwfqfwq', NULL, NULL, 1, '2026-12-04 14:26:36', '2026-12-04 14:26:36'),
(13, 'wbwbegjewgew', 'IKAPEM', 'ikapem', 'qfqfq', 'fqfqfqwfqw', 'qfqfwqfwq', 'fwqfqfwq', 'qfqfqfq', 'fqwfwqfqfwq', 'qfqwfqfq', 'fqwfqfqw', '[\"qfqwf\", \"qfqwf\", \"qfqfq\", \"fqfqf\", \"q\"]', '[\"qfqwfqw\", \"fwqfqf\", \"qfqf\", \"qfq\", \"Anggota | qwf\", \"Anggota | qwfqw\", \"Anggota | fqwf\", \"Anggota | qfq\", \"Anggota | fqf\", \"Anggota | wq\"]', 'qfqwfwqfwq@wdqfqw', 'qfqfwqfwq', NULL, NULL, 1, '2026-12-04 14:37:55', '2026-12-04 14:37:55');

-- --------------------------------------------------------

--
-- Table structure for table `study_program_profiles`
--

CREATE TABLE `study_program_profiles` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `degree` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'S1',
  `university` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Universitas Tanri Abeng',
  `description` text COLLATE utf8mb4_unicode_ci,
  `history` longtext COLLATE utf8mb4_unicode_ci,
  `vision` longtext COLLATE utf8mb4_unicode_ci,
  `mission` json DEFAULT NULL,
  `objectives` json DEFAULT NULL,
  `accreditation` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `accreditation_valid_until` date DEFAULT NULL,
  `address` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `website` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logo_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `banner_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `study_program_profiles`
--

INSERT INTO `study_program_profiles` (`id`, `name`, `degree`, `university`, `description`, `history`, `vision`, `mission`, `objectives`, `accreditation`, `accreditation_valid_until`, `address`, `email`, `phone`, `website`, `logo_path`, `banner_path`, `is_published`, `created_at`, `updated_at`) VALUES
(1, 'Teknik Perminyakan', 'S1', 'Universitas Tanri Abeng', 'Program Studi Teknik Perminyakan Universitas Tanri Abeng.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-11-15 04:02:26', '2026-11-15 04:02:26');

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_personal` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `teams`
--

INSERT INTO `teams` (`id`, `name`, `slug`, `is_personal`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Test User\'s Team', 'durgan-veum-and-marks', 1, '2026-11-15 05:09:56', '2026-11-15 05:09:56', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `team_invitations`
--

CREATE TABLE `team_invitations` (
  `id` bigint UNSIGNED NOT NULL,
  `code` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `team_id` bigint UNSIGNED NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `invited_by` bigint UNSIGNED NOT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `accepted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_members`
--

CREATE TABLE `team_members` (
  `id` bigint UNSIGNED NOT NULL,
  `team_id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `current_team_id` bigint UNSIGNED DEFAULT NULL,
  `two_factor_secret` text COLLATE utf8mb4_unicode_ci,
  `two_factor_recovery_codes` text COLLATE utf8mb4_unicode_ci,
  `two_factor_confirmed_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `current_team_id`, `two_factor_secret`, `two_factor_recovery_codes`, `two_factor_confirmed_at`, `remember_token`, `created_at`, `updated_at`) VALUES
(3, 'Admin', 'admin@example.com', NULL, '$2y$12$qEwHOq9hAxzaurM3HVVhUO0kb.BcL.BrItcBQ/dW1dXnvg0YkGcFC', NULL, NULL, NULL, NULL, NULL, '2026-11-30 01:04:23', '2026-11-30 01:04:23'),
(6, 'ehan', 'raihan.dr@student.tau.ac.id', NULL, '$2y$12$CYIVX992qRmsLUYAJtWWqetprdG8qT0F2APTh1QnjaM1lAdSWaIZ6', NULL, NULL, NULL, NULL, NULL, '2026-12-04 13:20:26', '2026-12-04 13:20:26');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alumni`
--
ALTER TABLE `alumni`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `curriculum_courses`
--
ALTER TABLE `curriculum_courses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `curriculum_courses_code_unique` (`code`),
  ADD KEY `curriculum_courses_semester_index` (`semester`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `histories`
--
ALTER TABLE `histories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hmtm_divisions`
--
ALTER TABLE `hmtm_divisions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hmtm_programs`
--
ALTER TABLE `hmtm_programs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `laboratories`
--
ALTER TABLE `laboratories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `laboratories_slug_unique` (`slug`);

--
-- Indexes for table `lecturers`
--
ALTER TABLE `lecturers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `media_galleries`
--
ALTER TABLE `media_galleries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `media_galleries_imageable_type_imageable_id_index` (`imageable_type`,`imageable_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `news`
--
ALTER TABLE `news`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `news_slug_unique` (`slug`);

--
-- Indexes for table `organization_structures`
--
ALTER TABLE `organization_structures`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `passkeys`
--
ALTER TABLE `passkeys`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `passkeys_credential_id_unique` (`credential_id`),
  ADD KEY `passkeys_user_id_index` (`user_id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `prodi_profiles`
--
ALTER TABLE `prodi_profiles`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `programs`
--
ALTER TABLE `programs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `programs_slug_unique` (`slug`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `sliders`
--
ALTER TABLE `sliders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `student_organizations`
--
ALTER TABLE `student_organizations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `study_program_profiles`
--
ALTER TABLE `study_program_profiles`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `teams_slug_unique` (`slug`);

--
-- Indexes for table `team_invitations`
--
ALTER TABLE `team_invitations`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `team_invitations_code_unique` (`code`),
  ADD KEY `team_invitations_team_id_foreign` (`team_id`),
  ADD KEY `team_invitations_invited_by_foreign` (`invited_by`);

--
-- Indexes for table `team_members`
--
ALTER TABLE `team_members`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `team_members_team_id_user_id_unique` (`team_id`,`user_id`),
  ADD KEY `team_members_user_id_foreign` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_current_team_id_foreign` (`current_team_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `alumni`
--
ALTER TABLE `alumni`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `curriculum_courses`
--
ALTER TABLE `curriculum_courses`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `histories`
--
ALTER TABLE `histories`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `hmtm_divisions`
--
ALTER TABLE `hmtm_divisions`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `hmtm_programs`
--
ALTER TABLE `hmtm_programs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `laboratories`
--
ALTER TABLE `laboratories`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `lecturers`
--
ALTER TABLE `lecturers`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `media_galleries`
--
ALTER TABLE `media_galleries`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=33;

--
-- AUTO_INCREMENT for table `news`
--
ALTER TABLE `news`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `organization_structures`
--
ALTER TABLE `organization_structures`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `passkeys`
--
ALTER TABLE `passkeys`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prodi_profiles`
--
ALTER TABLE `prodi_profiles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `programs`
--
ALTER TABLE `programs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sliders`
--
ALTER TABLE `sliders`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `student_organizations`
--
ALTER TABLE `student_organizations`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `study_program_profiles`
--
ALTER TABLE `study_program_profiles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `teams`
--
ALTER TABLE `teams`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `team_invitations`
--
ALTER TABLE `team_invitations`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `team_members`
--
ALTER TABLE `team_members`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `passkeys`
--
ALTER TABLE `passkeys`
  ADD CONSTRAINT `passkeys_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `team_invitations`
--
ALTER TABLE `team_invitations`
  ADD CONSTRAINT `team_invitations_invited_by_foreign` FOREIGN KEY (`invited_by`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `team_invitations_team_id_foreign` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `team_members`
--
ALTER TABLE `team_members`
  ADD CONSTRAINT `team_members_team_id_foreign` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `team_members_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_current_team_id_foreign` FOREIGN KEY (`current_team_id`) REFERENCES `teams` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
