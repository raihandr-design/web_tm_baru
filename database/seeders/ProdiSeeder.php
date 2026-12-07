<?php

namespace Database\Seeders;

use App\Models\Lecturer;
use App\Models\Laboratory;
use Illuminate\Database\Seeder;

class ProdiSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed Data Dosen Pengajar
        Lecturer::insert([
            [
                'name' => 'Dr. Ir. Hendra Wijaya, M.T.',
                'nidn' => '0412058001',
                'role' => 'Ketua Program Studi',
                'expertise' => 'Teknik Reservoir & Simulasi',
                'email' => 'hendra.wijaya@kampus.ac.id',
                'order' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Rina Marlina, S.T., M.Eng.',
                'nidn' => '0422088502',
                'role' => 'Sekretaris Program Studi',
                'expertise' => 'Geologi Minyak & Gas Bumi',
                'email' => 'rina.marlina@kampus.ac.id',
                'order' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Ir. Bambang Sutrisno, M.Sc.',
                'nidn' => '0410117803',
                'role' => 'Kepala Laboratorium',
                'expertise' => 'Teknik Pemboran & K3 Migas',
                'email' => 'bambang.sutrisno@kampus.ac.id',
                'order' => 3,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Dian Pratama, S.T., M.T.',
                'nidn' => '0405039004',
                'role' => 'Koordinator Riset & Jurnal',
                'expertise' => 'Transisi Energi & Panas Bumi',
                'email' => 'dian.pratama@kampus.ac.id',
                'order' => 4,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // 2. Seed Data Laboratorium
        Laboratory::insert([
            [
                'code' => 'LAB-01',
                'name' => 'Laboratorium Geologi Dasar & Batuan',
                'slug' => 'lab-geologi-dasar-batuan',
                'description' => 'Praktikum identifikasi mineral, uji kekerasan (scratch test), pengujian HCl, serta klasifikasi batuan sedimen dan metamorf.',
                'head_of_lab' => 'Rina Marlina, S.T., M.Eng.',
                'image' => 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=800&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'code' => 'LAB-02',
                'name' => 'Laboratorium Analisis Fluida Reservoir',
                'slug' => 'lab-analisis-fluida-reservoir',
                'description' => 'Pengujian sifat fisik fluida hidrokarbon (viskositas, densitas, PVT) dan analisis sampel inti batuan (core analysis).',
                'head_of_lab' => 'Dr. Ir. Hendra Wijaya, M.T.',
                'image' => 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'code' => 'LAB-03',
                'name' => 'Laboratorium Teknik Pemboran & K3',
                'slug' => 'lab-teknik-pemboran-k3',
                'description' => 'Simulasi lumpur pemboran (drilling mud), hidrolika pemboran, serta penerapan standar Keselamatan dan Kesehatan Kerja (K3) Migas.',
                'head_of_lab' => 'Ir. Bambang Sutrisno, M.Sc.',
                'image' => 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}