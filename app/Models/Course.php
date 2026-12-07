<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CurriculumCourse extends Model
{
    protected $table = 'courses';

    protected $fillable = [
        'semester',
        'code',
        'name',
        'sks',
        'category',
        'description',
    ];
}