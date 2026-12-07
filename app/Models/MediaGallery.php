<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Support\Facades\Storage;

class MediaGallery extends Model
{
    protected $table = 'media_galleries';

    protected $fillable = [
        'imageable_type',
        'imageable_id',
        'file_path',
        'caption',
        'is_cover',
        'order',
    ];

    protected $appends = ['url'];

    protected $casts = [
        'is_cover' => 'boolean',
        'order' => 'integer',
    ];

    public function imageable(): MorphTo
    {
        return $this->morphTo();
    }

    public function getUrlAttribute(): string
    {
        if ($this->file_path && Storage::disk('public')->exists($this->file_path)) {
            return Storage::url($this->file_path);
        }

        return asset('images/default-placeholder.png');
    }
}