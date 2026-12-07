<?php

namespace Database\Seeders;

use App\Models\StudentOrganization;
use Illuminate\Database\Seeder;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class StudentOrganizationSeeder extends Seeder
{
    public function run(): void
    {
        if (! Schema::hasTable('student_organizations')) {
            Schema::create('student_organizations', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('short_name')->nullable();
                $table->string('slug')->unique();
                $table->string('period')->nullable();
                $table->string('cabinet_name')->nullable();
                $table->string('leader_name')->nullable();
                $table->string('leader_role')->nullable();
                $table->text('tagline')->nullable();
                $table->text('description');
                $table->text('vision')->nullable();
                $table->text('mission')->nullable();
                $table->json('divisions')->nullable();
                $table->json('programs')->nullable();
                $table->string('contact_email')->nullable();
                $table->string('instagram_handle')->nullable();
                $table->string('logo_path')->nullable();
                $table->string('banner_path')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        $organizations = [
            [
                'name' => 'Himpunan Mahasiswa Teknik Perminyakan',
                'short_name' => 'HMTM SPENTA',
                'slug' => 'hmtm-spenta',
                'period' => '2026/2027',
                'cabinet_name' => 'Kabinet Aryaguna Manggala',
                'leader_name' => 'Ketua Himpunan HMTM SPENTA',
                'leader_role' => 'Ketua Himpunan',
                'tagline' => 'Wadah internal mahasiswa S1 Teknik Perminyakan Universitas Tanri Abeng untuk kepemimpinan, keprofesian, dan kebersamaan.',
                'description' => 'HMTM SPENTA merupakan organisasi kemahasiswaan internal mahasiswa S1 Teknik Perminyakan Universitas Tanri Abeng yang membina kaderisasi, keprofesian migas dan energi, kegiatan olahraga dan seni (Petro Olahraga), serta kewirausahaan dan kemitraan.',
                'vision' => 'Menjadikan HMTM SPENTA sebagai himpunan mahasiswa yang solid, berintegritas, dan berdaya saing di bidang rekayasa energi.',
                'mission' => "Membina karakter, kepemimpinan, dan soliditas antar-angkatan mahasiswa Teknik Perminyakan.\nMenguatkan penguasaan keprofesian, riset, dan literasi energi berkelanjutan.\nMengelola program kerja kreatif, kewirausahaan, kemitraan, dan Petro Olahraga secara berkelanjutan.",
                'divisions' => [
                    'Danadyaksa',
                    'Artha Karya',
                    'Sanggraha',
                    'Prastara',
                    'Citraloka',
                ],
                'programs' => [
                    'Petro Olahraga & Pekan Keakraban HMTM SPENTA',
                    'Seminar & Pelatihan Teknis Hulu Migas dan Transisi Energi',
                    'Program Kewirausahaan & Kemitraan Industri',
                    'Anggota | Koordinator Danadyaksa | Danadyaksa',
                    'Anggota | Koordinator Artha Karya | Artha Karya',
                    'Anggota | Koordinator Sanggraha | Sanggraha',
                    'Anggota | Koordinator Prastara | Prastara',
                    'Anggota | Koordinator Citraloka | Citraloka',
                ],
                'contact_email' => 'hmtm.spenta@tau.ac.id',
                'instagram_handle' => '@hmtm.spenta',
                'logo_path' => null,
                'banner_path' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Ikatan Ahli Teknik Perminyakan Indonesia — Seksi Mahasiswa',
                'short_name' => 'IATMI',
                'slug' => 'iatmi',
                'period' => '2026/2027',
                'cabinet_name' => 'IATMI Student Chapter TAU',
                'leader_name' => 'Ketua Seksi Mahasiswa IATMI TAU',
                'leader_role' => 'Ketua Student Chapter',
                'tagline' => 'Jejaring keprofesian industri hulu migas dan energi bagi mahasiswa Teknik Perminyakan.',
                'description' => 'IATMI jalur mahasiswa menghubungkan mahasiswa Teknik Perminyakan dengan praktisi industri hulu migas, forum teknis nasional, kuliah tamu praktisi, serta pengembangan standar keinsinyuran perminyakan.',
                'vision' => 'Menjadi jembatan utama mahasiswa Teknik Perminyakan menuju jejaring profesional industri hulu migas dan energi.',
                'mission' => "Menyelenggarakan diskusi teknis, bedah kasus lapangan, dan kuliah tamu bersama praktisi migas.\nMendorong keterlibatan mahasiswa dalam forum ilmiah dan jejaring profesional IATMI.\nMembekali mahasiswa dengan wawasan operasional industri, K3, dan tata kelola energi.",
                'divisions' => [
                    'Hubungan Industri & Praktisi',
                    'Pengembangan Teknis & Seminar',
                    'Kompetisi & Delegasi Ilmiah',
                    'Publikasi & Dokumentasi',
                ],
                'programs' => [
                    'Industry Talk & Sharing Session Praktisi Hulu Migas',
                    'Technical Study Group Reservoir, Pemboran & Produksi',
                    'Partisipasi Forum & Kompetisi Keprofesian IATMI',
                    'Anggota | Ketua Student Chapter IATMI TAU | Hubungan Industri & Praktisi',
                    'Anggota | Koordinator Teknis & Seminar | Pengembangan Teknis & Seminar',
                    'Anggota | Koordinator Kompetisi | Kompetisi & Delegasi Ilmiah',
                ],
                'contact_email' => 'iatmi.tau@tau.ac.id',
                'instagram_handle' => '@iatmi.sm.tau',
                'logo_path' => null,
                'banner_path' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Ikatan Alumni Teknik Perminyakan',
                'short_name' => 'IKAPEM',
                'slug' => 'ikapem',
                'period' => '2026/2027',
                'cabinet_name' => 'Pengurus IKAPEM TAU',
                'leader_name' => 'Ketua IKAPEM',
                'leader_role' => 'Ketua Ikatan Alumni',
                'tagline' => 'Sinergi alumni lintas angkatan dengan mahasiswa dan program studi S1 Teknik Perminyakan.',
                'description' => 'IKAPEM merupakan wadah silaturahmi dan kolaborasi para alumni Teknik Perminyakan yang berperan dalam mentoring karier, berbagi pengalaman industri, dukungan kegiatan kemahasiswaan, serta penguatan jejaring profesional lulusan.',
                'vision' => 'Mewujudkan ikatan alumni yang guyub, kontributif, dan berdampak bagi pengembangan karier lulusan serta kemajuan program studi.',
                'mission' => "Mempererat silaturahmi dan komunikasi alumni lintas angkatan.\nMendukung bimbingan karier, magang, dan wawasan industri bagi mahasiswa aktif.\nBerkolaborasi dengan program studi dan himpunan mahasiswa dalam kegiatan akademik maupun sosial.",
                'divisions' => [
                    'Karier, Mentoring & Jejaring Industri',
                    'Pendataan & Silaturahmi Lintas Angkatan',
                    'Kemitraan & Pengembangan Program Studi',
                ],
                'programs' => [
                    'Alumni Sharing & Career Mentoring Session',
                    'Temu Alumni & Jejaring Industri Hulu Migas',
                    'Dukungan Program Akademik & Kemahasiswaan',
                    'Anggota | Ketua IKAPEM | Karier, Mentoring & Jejaring Industri',
                    'Anggota | Sekretaris IKAPEM | Pendataan & Silaturahmi Lintas Angkatan',
                    'Anggota | Koordinator Kemitraan | Kemitraan & Pengembangan Program Studi',
                ],
                'contact_email' => 'ikapem.tau@tau.ac.id',
                'instagram_handle' => '@ikapem.tau',
                'logo_path' => null,
                'banner_path' => null,
                'is_active' => true,
            ],
        ];

        foreach ($organizations as $data) {
            StudentOrganization::query()->updateOrCreate(
                ['slug' => $data['slug']],
                $data
            );
        }
    }
}