<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProdiProfile extends Model
{
    protected $fillable = [
        'vision',
        'missions',
        'accreditation_status',
        'accreditation_note',
    ];
}