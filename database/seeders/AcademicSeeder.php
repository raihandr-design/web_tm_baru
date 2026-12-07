<?php

namespace Database\Seeders;

use App\Models\Alumni;
use App\Models\Laboratory;
use App\Models\Lecturer;
use App\Models\News;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class AcademicSeeder extends Seeder
{
    public function run(): void
    {
        /* =========================================================
         * 1. DATA DOSEN (lecturers)
         * ========================================================= */
        $lecturers = [
            [
                'name'      => 'Dr. Ir. Hendra Wijaya, M.T.',
                'nidn'      => '0415087801',
                'expertise' => 'Teknik Reservoir & Simulasi Aliran Fluida',
                'bio'       => 'Fokus pada karakterisasi batuan reservoir karbonat, Enhanced Oil Recovery (EOR), dan pemodelan simulasi reservoir.',
                'photo'     => null,
                'order'     => 1,
            ],
            [
                'name'      => 'Rina Kusumawardani, S.T., M.Eng.',
                'nidn'      => '0422038502',
                'expertise' => 'Teknik Pemboran & Fluida Komplesi',
                'bio'       => 'Meneliti optimasi lumpur pemboran ramah lingkungan, stabilitas lubang bor, serta desain sumur berarah.',
                'photo'     => null,
                'order'     => 2,
            ],
            [
                'name'      => 'Fajar Nugroho, S.T., M.T.',
                'nidn'      => '0411118903',
                'expertise' => 'Teknik Produksi & Artificial Lift',
                'bio'       => 'Spesialisasi pada analisis nodal sumur produksi, desain Electric Submersible Pump (ESP), dan stimulasi sumur.',
                'photo'     => null,
                'order'     => 3,
            ],
            [
                'name'      => 'Dian Permatasari, S.Si., M.T.',
                'nidn'      => '0409069104',
                'expertise' => 'Geologi Migas & Petrofisika',
                'bio'       => 'Mengampu mata kuliah Geologi Dasar, Mineralogi & Petrologi, serta evaluasi formasi berbasis well logging.',
                'photo'     => null,
                'order'     => 4,
            ],
        ];

        foreach ($lecturers as $lecturer) {
            Lecturer::updateOrCreate(
                ['name' => $lecturer['name']],
                $this->filterColumns('lecturers', $lecturer)
            );
        }

        /* =========================================================
         * 2. DATA ALUMNI (alumnis)
         * ========================================================= */
$alumnis = [
            [
                'name'            => 'Dimas Aditya Pratama, S.T.',
                'graduation_year' => '2020',
                'company'         => 'PT Pertamina Hulu Rokan',
                'role_title'      => 'Petroleum & Production Engineer',
                'sector'          => 'Hulu Migas',
                'bio'             => 'Aktif di himpunan mahasiswa semasa kuliah dan kini menangani optimasi produksi lapangan migas.',
                'photo'           => null,
                'order'           => 1,
            ],
            [
                'name'            => 'Siti Rahmawati, S.T.',
                'graduation_year' => '2021',
                'company'         => 'SLB (Schlumberger)',
                'role_title'      => 'Field Engineer - Well Construction',
                'sector'          => 'Jasa & Teknologi Migas',
                'bio'             => 'Berpengalaman dalam operasi penyemenan sumur dan pengukuran parameter pemboran lapangan.',
                'photo'           => null,
                'order'           => 2,
            ],
            [
                'name'            => 'Rizky Maulana, S.T.',
                'graduation_year' => '2022',
                'company'         => 'Medco E&P Indonesia',
                'role_title'      => 'Junior Reservoir Engineer',
                'sector'          => 'Hulu Migas',
                'bio'             => 'Terlibat dalam evaluasi cadangan migas dan monitoring tekanan reservoir jangka panjang.',
                'photo'           => null,
                'order'           => 3,
            ],
            [
                'name'            => 'Nadia Putri Utami, S.T.',
                'graduation_year' => '2023',
                'company'         => 'Kementerian ESDM',
                'role_title'      => 'Analis Konservasi & Transisi Energi',
                'sector'          => 'Pemerintahan & Kebijakan Energi',
                'bio'             => 'Fokus pada kajian keberlanjutan energi, pengurangan emisi metana, dan tata kelola hulu migas.',
                'photo'           => null,
                'order'           => 4,
            ],
        ];
        $alumniTable = Schema::hasTable('alumnis') ? 'alumnis' : 'alumni';

        foreach ($alumnis as $alumni) {
            Alumni::updateOrCreate(
                ['name' => $alumni['name']],
                $this->filterColumns($alumniTable, $alumni)
            );
        }

        /* =========================================================
         * 3. DATA LABORATORIUM (laboratories)
         * ========================================================= */
       /* =========================================================
         * 3. DATA LABORATORIUM (laboratories)
         * ========================================================= */
        $laboratories = [
            [
                'code'         => 'LAB-GEO',
                'name'         => 'Laboratorium Geologi & Petrologi',
                'slug'         => Str::slug('Laboratorium Geologi & Petrologi'),
                'head_of_lab'  => 'Dian Permatasari, S.Si., M.T.',
                'description'  => 'Fasilitas praktikum identifikasi mineral, klasifikasi batuan beku, sedimen, dan metamorf, serta analisis sampel inti batuan (core).',
                'modules'      => "1. Uji Kekerasan Gores (Skala Mohs) & Reaksi Asam HCl\n2. Klasifikasi Batuan Sedimen & Metamorf\n3. Interpretasi Peta Geologi & Penampang Stratigrafi",
                'safety_notes' => 'Wajib menggunakan jas laboratorium, sarung tangan nitril saat uji HCl 10%, dan kacamata pelindung.',
                'photo'        => null,
            ],
            [
                'code'         => 'LAB-RES',
                'name'         => 'Laboratorium Analisis Fluida & Batuan Reservoir',
                'slug'         => Str::slug('Laboratorium Analisis Fluida & Batuan Reservoir'),
                'head_of_lab'  => 'Dr. Ir. Hendra Wijaya, M.T.',
                'description'  => 'Dilengkapi peralatan pengukuran porositas, permeabilitas, saturasi fluida, serta analisis sifat fisik minyak dan air formasi.',
                'modules'      => "1. Pengukuran Porositas & Permeabilitas Core\n2. Uji Densitas (°API Gravity) & Viskositas Minyak\n3. Analisis Salinitas Air Formasi",
                'safety_notes' => 'Gunakan masker respirator saat bekerja dengan pelarut hidrokarbon dan pastikan exhaust fan menyala.',
                'photo'        => null,
            ],
            [
                'code'         => 'LAB-DRL',
                'name'         => 'Laboratorium Lumpur Pemboran & Penyemenan',
                'slug'         => Str::slug('Laboratorium Lumpur Pemboran & Penyemenan'),
                'head_of_lab'  => 'Rina Kusumawardani, S.T., M.Eng.',
                'description'  => 'Sarana pengujian reologi lumpur pemboran (mud weight, plastic viscosity, yield point) dan kekuatan bubur semen pemboran.',
                'modules'      => "1. Pengukuran Densitas Lumpur dengan Mud Balance\n2. Uji Viskositas Menggunakan Marsh Funnel & Viscometer\n3. Pengujian Filtration Loss (API Filter Press)",
                'safety_notes' => 'Hindari kontak langsung dengan aditif kimia lumpur dan bersihkan peralatan segera setelah praktikum.',
                'photo'        => null,
            ],
        ];

        foreach ($laboratories as $lab) {
            Laboratory::updateOrCreate(
                ['slug' => $lab['slug']],
                $this->filterColumns('laboratories', $lab)
            );
        }

        /* =========================================================
         * 4. DATA BERITA & KEGIATAN (news)
         * ========================================================= */
        $newsList = [
            [
                'title'    => 'Kunjungan Lapangan Geologi & Singkapan Batuan Sedimen',
                'category' => 'Akademik & Praktikum',
                'content'  => 'Mahasiswa Teknik Perminyakan melaksanakan field trip pemetaan singkapan batuan sedimen untuk mengamati langsung struktur perlapisan, porositas visual, dan potensi batuan induk maupun reservoir.',
                'photo'    => null,
                'order'    => 1,
            ],
            [
                'title'    => 'Seminar Nasional K3 Industri Hulu Migas & Transisi Energi',
                'category' => 'Seminar & K3',
                'content'  => 'Himpunan mahasiswa menyelenggarakan kuliah tamu bersama praktisi industri mengenai penerapan standar keselamatan kerja (HSE) di area operasi pemboran serta strategi menghadapi trilema energi.',
                'photo'    => null,
                'order'    => 2,
            ],
            [
                'title'    => 'Coaching Clinic Kompetisi Paper & Poster Ilmiah Nasional',
                'category' => 'Kompetisi',
                'content'  => 'Pelatihan penyusunan abstrak, metodologi riset energi berkelanjutan, dan perancangan poster akademik untuk mempersiapkan delegasi mahasiswa di ajang kompetisi tingkat nasional.',
                'photo'    => null,
                'order'    => 3,
            ],
        ];

        foreach ($newsList as $item) {
            News::updateOrCreate(
                ['title' => $item['title']],
                $this->filterColumns('news', $item)
            );
        }
    }

    /**
     * Menyaring key array agar hanya kolom yang benar-benar ada di tabel yang dimasukkan.
     */
    private function filterColumns(string $table, array $attributes): array
    {
        if (! Schema::hasTable($table)) {
            return $attributes;
        }

        $existingColumns = Schema::getColumnListing($table);

        return array_intersect_key($attributes, array_flip($existingColumns));
    }
}