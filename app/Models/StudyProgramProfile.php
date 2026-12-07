<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudyProgramProfile extends Model
{
    protected $table = 'study_program_profiles';

    protected $fillable = [
        'name', 'degree', 'university', 'description',
        'history', 'vision', 'mission', 'objectives',
        'accreditation', 'accreditation_valid_until',
        'address', 'email', 'phone', 'website',
        'logo_path', 'banner_path', 'is_published',
    ];

    protected $casts = [
        'mission' => 'array',
        'objectives' => 'array',
        'accreditation_valid_until' => 'date',
        'is_published' => 'boolean',
    ];
}