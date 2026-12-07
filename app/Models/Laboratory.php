<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Laboratory extends Model
{
    use HasFactory;

    protected $table = 'laboratories';

    protected $fillable = [
        'name',
        'code',
        'head_of_lab',
        'description',
        'equipment',
        'modules',
        'safety_notes',
        'image',
        'slug',
        'summary',
    ];
}