<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class News extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'excerpt',
        'published_at',
        'published_date',
        'content',
        'image',
    ];

    protected static function booted(): void
    {
        static::creating(function (News $news) {
            if (empty($news->slug)) {
                $news->slug = Str::slug($news->title) . '-' . Str::lower(Str::random(4));
            }
            if (empty($news->excerpt)) {
                $news->excerpt = Str::limit(strip_tags($news->content), 160);
            }
            if (empty($news->published_date)) {
                $news->published_date = $news->published_at ?? now()->toDateString();
            }
        });

        static::updating(function (News $news) {
            if (empty($news->excerpt)) {
                $news->excerpt = Str::limit(strip_tags($news->content), 160);
            }
            if (! empty($news->published_at)) {
                $news->published_date = $news->published_at;
            }
        });
    }
}