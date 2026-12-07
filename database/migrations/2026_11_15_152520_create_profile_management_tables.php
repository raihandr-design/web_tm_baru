<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('prodi_profiles')) {
            Schema::create('prodi_profiles', function (Blueprint $table) {
                $table->id();
                $table->text('vision');
                $table->text('missions');
                $table->string('accreditation_status')->nullable();
                $table->text('accreditation_note')->nullable();
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('organization_structures')) {
            Schema::create('organization_structures', function (Blueprint $table) {
                $table->id();
                $table->string('position');
                $table->string('official_name')->nullable();
                $table->text('scope');
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('alumni')) {
            Schema::create('alumni', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('graduation_year', 10)->nullable();
                $table->string('sector');
                $table->string('role_title');
                $table->string('company')->nullable();
                $table->text('summary')->nullable();
                $table->string('photo')->nullable();
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('alumni');
        Schema::dropIfExists('organization_structures');
        Schema::dropIfExists('prodi_profiles');
    }
};