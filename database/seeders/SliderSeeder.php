<?php

namespace Database\Seeders;

use App\Models\Slider;
use Illuminate\Database\Seeder;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        $slides = [
            [
                'title'       => 'Program Studi Teknik Perminyakan',
                'subtitle'    => 'Mencetak insinyur unggul di bidang eksplorasi, pemboran, teknik reservoir, dan energi berkelanjutan.',
                'image_path'  => '/images/sliders/slide-1.jpg',
                'button_text' => 'Lihat Kurikulum',
                'button_url'  => '/kurikulum',
                'sort_order'  => 1,
                'is_active'   => true,
            ],
            [
                'title'       => 'Laboratorium & Praktikum Terpadu',
                'subtitle'    => 'Dukungan praktikum lumpur pemboran, petrofisika batuan reservoir, fluida, dan produksi migas.',
                'image_path'  => '/images/sliders/slide-2.jpg',
                'button_text' => 'Jelajahi Laboratorium',
                'button_url'  => '/laboratorium',
                'sort_order'  => 2,
                'is_active'   => true,
            ],
            [
                'title'       => 'Inovasi Energi & Transisi Berkelanjutan',
                'subtitle'    => 'Mengintegrasikan ketahanan energi konvensional dengan riset panas bumi, CCUS, dan keselamatan kerja (K3).',
                'image_path'  => '/images/sliders/slide-3.jpg',
                'button_text' => 'Berita Akademik',
                'button_url'  => '/berita',
                'sort_order'  => 3,
                'is_active'   => true,
            ],
        ];

        foreach ($slides as $slide) {
            Slider::updateOrCreate(
                ['title' => $slide['title']],
                $slide
            );
        }
    }
}