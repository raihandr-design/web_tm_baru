<?php

namespace Database\Seeders;

use App\Models\News;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {

    $this->call([
            HistorySeeder::class,
        ]);
        $newsItems = [
            [
                'slug' => 'pembukaan-gelombang-1-pmb-2026',
                'title' => 'Pembukaan Gelombang I Penerimaan Mahasiswa Baru 2026/2027',
                'category' => 'Akademik',
                'excerpt' => 'Pendaftaran jalur prestasi akademik dan beasiswa penuh kini resmi dibuka secara daring melalui portal PMB.',
                'content' => "Program Studi S1 Teknik Perminyakan resmi membuka penerimaan mahasiswa baru gelombang pertama untuk tahun akademik 2026/2027.\n\nCalon mahasiswa dapat memilih jalur seleksi rapor, jalur prestasi olimpiade sains, maupun jalur reguler. Tersedia potongan biaya pendidikan hingga 100% bagi pendaftar dengan peringkat paralel terbaik di sekolah asal.",
                'published_date' => '12 November 2026',
            ],
            [
                'slug' => 'juara-1-kti-energi-nasional',
                'title' => 'Tim Mahasiswa Raih Juara 1 Kompetisi Karya Tulis Ilmiah Energi Nasional',
                'category' => 'Riset & Inovasi',
                'excerpt' => 'Inovasi terkait efisiensi energi dan kerangka Energy Trilemma berhasil mengungguli puluhan universitas lain.',
                'content' => "Delegasi mahasiswa Himpunan Mahasiswa Teknik Perminyakan (HMTM) berhasil menyabet juara pertama dalam ajang kompetisi karya tulis ilmiah tingkat nasional.\n\nKarya ilmiah tersebut membahas optimalisasi pemanfaatan energi transisi serta keseimbangan aspek ketahanan energi, keterjangkauan, dan keberlanjutan lingkungan (Energy Trilemma).",
                'published_date' => '05 November 2026',
            ],
            [
                'slug' => 'kuliah-umum-k3-industri-migas',
                'title' => 'Kuliah Umum: Keselamatan Kerja (K3) di Industri Migas Modern',
                'category' => 'Kemahasiswaan',
                'excerpt' => 'Menghadirkan praktisi industri nasional untuk membekali mahasiswa dengan standar keselamatan internasional.',
                'content' => "Himpunan mahasiswa menyelenggarakan kuliah umum yang membahas standar Kesehatan dan Keselamatan Kerja (K3) di sektor hulu minyak dan gas bumi bersama praktisi senior industri.\n\nKegiatan ini bertujuan membekali mahasiswa sebelum melaksanakan Kerja Praktik (KP) di lapangan migas maupun panas bumi.",
                'published_date' => '28 Oktober 2026',
            ],
        ];
        $this->call([
       AcademicSeeder::class,
    CourseSeeder::class,
    ]);

        foreach ($newsItems as $item) {
            News::updateOrCreate(
                ['slug' => $item['slug']], // Cek berdasarkan slug agar tidak duplikat
                $item
            );
        }

        
    }
    
}