<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Alumni extends Model
{
    protected $table = 'alumni';

  protected $fillable = [
    'name',
    'graduation_year',
    'company',
    'role_title',
    'sector',
    'bio',
    'photo',
    'order',
];
    protected $appends = ['photo_url'];

    public function getPhotoUrlAttribute(): string
    {
        return $this->photo ? Storage::url($this->photo) : asset('images/default-avatar.png');
    }
}