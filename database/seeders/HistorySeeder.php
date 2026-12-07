<?php

namespace Database\Seeders;

use App\Models\History;
use Illuminate\Database\Seeder;

class HistorySeeder extends Seeder
{
    /**
     * Jalankan seeder linimasa sejarah S1 Teknik Perminyakan TAU.
     */
    public function run(): void
    {
        $items = [
            [
                'year_label' => 'Tahap Pendirian',
                'title' => 'Pembentukan Program Studi S1 Teknik Perminyakan',
                'description' => 'Program Studi S1 Teknik Perminyakan dibentuk di bawah Fakultas Teknik Universitas Tanri Abeng University untuk mencetak sarjana teknik (S.T.) yang menguasai rekayasa hulu migas, eksplorasi, pemboran, produksi, dan manajemen reservoir.',
                'image' => null,
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'year_label' => 'Penguatan Praktikum',
                'title' => 'Pengembangan Laboratorium & Praktikum Keprofesian',
                'description' => 'Penyelenggaraan praktikum dan pengujian teknis di laboratorium untuk mendukung pemahaman mahasiswa pada analisis fluida reservoir, sifat fisik batuan, lumpur dan operasi pemboran, serta simulasi teknik perminyakan.',
                'image' => null,
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'year_label' => 'Kemahasiswaan & Jejaring',
                'title' => 'Aktivasi HMTM TAU & Pembinaan Jejaring Alumni',
                'description' => 'Penguatan organisasi kemahasiswaan HMTM TAU serta hubungan alumni yang berkiprah di sektor energi dan jasa penunjang migas guna memperluas wawasan industri, kepemimpinan, dan kesiapan karier lulusan.',
                'image' => null,
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'year_label' => 'Era Transformasi Energi',
                'title' => 'Adaptasi Kurikulum Berbasis Industri & Keberlanjutan Energi',
                'description' => 'Penyesuaian pembelajaran dan kompetensi lulusan agar relevan dengan dinamika industri migas modern, efisiensi operasi, keselamatan kerja (HSE), serta transisi dan keberlanjutan energi.',
                'image' => null,
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($items as $item) {
            History::updateOrCreate(
                ['title' => $item['title']],
                [
                    'year_label' => $item['year_label'],
                    'description' => $item['description'],
                    'image' => $item['image'],
                    'sort_order' => $item['sort_order'],
                    'is_active' => $item['is_active'],
                ]
            );
        }
    }
}