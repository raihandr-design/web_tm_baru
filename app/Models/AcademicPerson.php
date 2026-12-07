<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class AcademicPerson extends Model
{
    protected $fillable = [
        'role',
        'name',
        'title_or_company',
        'bio',
        'photo_path',
        'order',
    ];

    // TAMBAHKAN BARIS INI
    protected $appends = ['photo_url'];

    public function getPhotoUrlAttribute(): string
    {
        if ($this->photo_path && Storage::disk('public')->exists($this->photo_path)) {
            return Storage::url($this->photo_path);
        }

        return asset('images/default-avatar.png');
    }
}