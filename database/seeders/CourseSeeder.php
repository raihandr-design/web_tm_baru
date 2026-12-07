<?php

namespace Database\Seeders;

use App\Models\Course;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    public function run(): void
    {
        $courses = [
            // ================= SEMESTER 1 =================
            ['semester' => 1, 'code' => 'TP101', 'name' => 'Matematika Dasar I (Kalkulus)', 'sks' => 3, 'category' => 'Dasar Sains'],
            ['semester' => 1, 'code' => 'TP102', 'name' => 'Fisika Dasar I & Praktikum', 'sks' => 3, 'category' => 'Dasar Sains'],
            ['semester' => 1, 'code' => 'TP103', 'name' => 'Kimia Dasar & Praktikum', 'sks' => 3, 'category' => 'Dasar Sains'],
            ['semester' => 1, 'code' => 'TP104', 'name' => 'Pengantar Teknik Perminyakan', 'sks' => 2, 'category' => 'Keahlian Inti'],
            ['semester' => 1, 'code' => 'TP105', 'name' => 'Geologi Dasar & Praktikum', 'sks' => 3, 'category' => 'Geosains'],
            ['semester' => 1, 'code' => 'MKU01', 'name' => 'Pendidikan Agama & Etika', 'sks' => 2, 'category' => 'Wajib Umum'],
            ['semester' => 1, 'code' => 'MKU02', 'name' => 'Bahasa Inggris Teknik', 'sks' => 2, 'category' => 'Wajib Umum'],
            ['semester' => 1, 'code' => 'MKU03', 'name' => 'Pancasila & Kewarganegaraan', 'sks' => 2, 'category' => 'Wajib Umum'],

            // ================= SEMESTER 2 =================
            ['semester' => 2, 'code' => 'TP201', 'name' => 'Matematika Dasar II', 'sks' => 3, 'category' => 'Dasar Sains'],
            ['semester' => 2, 'code' => 'TP202', 'name' => 'Fisika Dasar II & Praktikum', 'sks' => 3, 'category' => 'Dasar Sains'],
            ['semester' => 2, 'code' => 'TP203', 'name' => 'Mineralogi & Petrologi (+ Praktikum)', 'sks' => 3, 'category' => 'Geosains'],
            ['semester' => 2, 'code' => 'TP204', 'name' => 'Termodinamika Teknik', 'sks' => 3, 'category' => 'Dasar Teknik'],
            ['semester' => 2, 'code' => 'TP205', 'name' => 'Mekanika Fluida', 'sks' => 3, 'category' => 'Dasar Teknik'],
            ['semester' => 2, 'code' => 'TP206', 'name' => 'Pemrograman Komputer & Komputasi', 'sks' => 3, 'category' => 'Dasar Teknik'],
            ['semester' => 2, 'code' => 'MKU04', 'name' => 'Bahasa Indonesia & Penulisan Ilmiah', 'sks' => 2, 'category' => 'Wajib Umum'],

            // ================= SEMESTER 3 =================
            ['semester' => 3, 'code' => 'TP301', 'name' => 'Matematika Teknik Perminyakan', 'sks' => 3, 'category' => 'Dasar Teknik'],
            ['semester' => 3, 'code' => 'TP302', 'name' => 'Geologi Struktur & Sedimentologi', 'sks' => 3, 'category' => 'Geosains'],
            ['semester' => 3, 'code' => 'TP303', 'name' => 'Sifat Fisik Batuan Reservoir & Praktikum', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 3, 'code' => 'TP304', 'name' => 'Sifat Fisik Fluida Reservoir & Praktikum', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 3, 'code' => 'TP305', 'name' => 'Teknik Pemboran I', 'sks' => 3, 'category' => 'Pemboran'],
            ['semester' => 3, 'code' => 'TP306', 'name' => 'Praktikum Lumpur Pemboran', 'sks' => 2, 'category' => 'Pemboran'],
            ['semester' => 3, 'code' => 'TP307', 'name' => 'Statistika & Analisis Data Teknik', 'sks' => 3, 'category' => 'Dasar Teknik'],

            // ================= SEMESTER 4 =================
            ['semester' => 4, 'code' => 'TP401', 'name' => 'Teknik Reservoir I', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 4, 'code' => 'TP402', 'name' => 'Teknik Pemboran II & Penyemenan', 'sks' => 3, 'category' => 'Pemboran'],
            ['semester' => 4, 'code' => 'TP403', 'name' => 'Praktikum Semen Pemboran', 'sks' => 1, 'category' => 'Pemboran'],
            ['semester' => 4, 'code' => 'TP404', 'name' => 'Teknik Produksi I', 'sks' => 3, 'category' => 'Produksi'],
            ['semester' => 4, 'code' => 'TP405', 'name' => 'Penilaian Formasi (Well Logging)', 'sks' => 3, 'category' => 'Geosains'],
            ['semester' => 4, 'code' => 'TP406', 'name' => 'Geologi Minyak & Gas Bumi', 'sks' => 3, 'category' => 'Geosains'],
            ['semester' => 4, 'code' => 'TP407', 'name' => 'Keselamatan & Kesehatan Kerja (K3) Migas', 'sks' => 2, 'category' => 'HSE & Manajemen'],
            ['semester' => 4, 'code' => 'TP408', 'name' => 'Kuliah Lapangan Geologi', 'sks' => 2, 'category' => 'Geosains'],

            // ================= SEMESTER 5 =================
            ['semester' => 5, 'code' => 'TP501', 'name' => 'Teknik Reservoir II', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 5, 'code' => 'TP502', 'name' => 'Teknik Produksi II (Artificial Lift)', 'sks' => 3, 'category' => 'Produksi'],
            ['semester' => 5, 'code' => 'TP503', 'name' => 'Pengujian Sumur (Well Testing)', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 5, 'code' => 'TP504', 'name' => 'Fasilitas Produksi Permukaan', 'sks' => 3, 'category' => 'Produksi'],
            ['semester' => 5, 'code' => 'TP505', 'name' => 'Teknik Gas Bumi', 'sks' => 3, 'category' => 'Produksi'],
            ['semester' => 5, 'code' => 'TP506', 'name' => 'Pemboran Berarah & Horizontal', 'sks' => 3, 'category' => 'Pemboran'],
            ['semester' => 5, 'code' => 'TP507', 'name' => 'Praktikum Teknik Produksi', 'sks' => 2, 'category' => 'Produksi'],

            // ================= SEMESTER 6 =================
            ['semester' => 6, 'code' => 'TP601', 'name' => 'Simulasi Reservoir & Praktikum', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 6, 'code' => 'TP602', 'name' => 'Enhanced Oil Recovery (EOR)', 'sks' => 3, 'category' => 'Reservoir'],
            ['semester' => 6, 'code' => 'TP603', 'name' => 'Komplesi & Kerja Ulang Sumur (Workover)', 'sks' => 3, 'category' => 'Produksi'],
            ['semester' => 6, 'code' => 'TP604', 'name' => 'Ekonomi Migas & Manajemen Proyek', 'sks' => 3, 'category' => 'HSE & Manajemen'],
            ['semester' => 6, 'code' => 'TP605', 'name' => 'Teknik Panas Bumi (Geothermal)', 'sks' => 3, 'category' => 'Energi Terbarukan'],
            ['semester' => 6, 'code' => 'TP606', 'name' => 'Metodologi Penelitian Teknik', 'sks' => 3, 'category' => 'Keahlian Inti'],

            // ================= SEMESTER 7 =================
            ['semester' => 7, 'code' => 'TP701', 'name' => 'Kerja Praktik / Magang Industri', 'sks' => 4, 'category' => 'Keahlian Inti'],
            ['semester' => 7, 'code' => 'TP702', 'name' => 'Perencanaan Pengembangan Lapangan (POD)', 'sks' => 3, 'category' => 'Keahlian Inti'],
            ['semester' => 7, 'code' => 'TP703', 'name' => 'Transisi Energi & CCUS (Carbon Capture)', 'sks' => 3, 'category' => 'Energi Terbarukan'],
            ['semester' => 7, 'code' => 'TP704', 'name' => 'Mata Kuliah Pilihan I', 'sks' => 3, 'category' => 'Pilihan'],
            ['semester' => 7, 'code' => 'TP705', 'name' => 'Mata Kuliah Pilihan II', 'sks' => 3, 'category' => 'Pilihan'],

            // ================= SEMESTER 8 =================
            ['semester' => 8, 'code' => 'TP801', 'name' => 'Seminar Proposal Tugas Akhir', 'sks' => 2, 'category' => 'Tugas Akhir'],
            ['semester' => 8, 'code' => 'TP802', 'name' => 'Skripsi / Tugas Akhir', 'sks' => 6, 'category' => 'Tugas Akhir'],
            ['semester' => 8, 'code' => 'TP803', 'name' => 'Kapita Selekta & Etika Profesi Insinyur', 'sks' => 2, 'category' => 'HSE & Manajemen'],
        ];

        foreach ($courses as $course) {
            Course::updateOrCreate(
                [
                    'code'     => $course['code'],
                    'semester' => $course['semester'],
                ],
                $course
            );
        }
    }
}