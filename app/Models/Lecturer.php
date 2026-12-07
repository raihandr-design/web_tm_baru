<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Lecturer extends Model
{
    protected $fillable = ['name', 'nidn', 'role', 'expertise', 'bio', 'photo', 'order'];
    protected $appends = ['photo_url'];

    public function getPhotoUrlAttribute(): string
    {
        return $this->photo ? Storage::url($this->photo) : asset('images/default-avatar.png');
    }
}