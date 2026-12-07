<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class StudentOrganization extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'short_name',
        'slug',
        'period',
        'cabinet_name',
        'leader_name',
        'leader_role',
        'tagline',
        'description',
        'vision',
        'mission',
        'divisions',
        'programs',
        'contact_email',
        'instagram_handle',
        'logo_path',
        'banner_path',
        'is_active',
    ];

    protected $casts = [
        'divisions' => 'array',
        'programs' => 'array',
        'is_active' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::creating(function (StudentOrganization $organization) {
            if (blank($organization->slug)) {
                $organization->slug = static::generateUniqueSlug(
                    $organization->short_name ?: $organization->name
                );
            }
        });
    }

    public static function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name) ?: 'organisasi-kemahasiswaan';
        $slug = $baseSlug;
        $counter = 1;

        while (
            static::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}