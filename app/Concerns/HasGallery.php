<?php

namespace App\Traits;

use App\Models\MediaGallery;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\MorphOne;

trait HasGallery
{
    /**
     * Semua foto milik model ini, diurutkan dari cover lalu order.
     */
    public function galleries(): MorphMany
    {
        return $this->morphMany(MediaGallery::class, 'imageable')
            ->orderByDesc('is_cover')
            ->orderBy('order');
    }

    /**
     * Satu foto sampul utama (jika tidak ada yang ditandai is_cover, ambil yang pertama).
     */
    public function coverPhoto(): MorphOne
    {
        return $this->morphOne(MediaGallery::class, 'imageable')
            ->orderByDesc('is_cover')
            ->orderBy('order');
    }

    /**
     * Helper langsung ambil URL sampul utama: $model->cover_url
     */
    public function getCoverUrlAttribute(): string
    {
        $cover = $this->relationLoaded('coverPhoto')
            ? $this->coverPhoto
            : $this->coverPhoto()->first();

        return $cover ? $cover->url : asset('images/default-placeholder.png');
    }
}