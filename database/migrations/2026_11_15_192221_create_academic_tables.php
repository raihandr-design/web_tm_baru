<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('alumni')) {
            Schema::create('alumni', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('graduation_year', 10)->nullable();
                $table->string('company')->nullable();
                $table->string('position')->nullable();
                $table->text('bio')->nullable();
                $table->string('photo')->nullable();
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('lecturers')) {
            Schema::create('lecturers', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('nidn', 50)->nullable();
                $table->string('expertise')->nullable();
                $table->text('bio')->nullable();
                $table->string('photo')->nullable();
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('news')) {
            Schema::create('news', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('category', 100)->default('Kegiatan');
                $table->text('content');
                $table->string('photo')->nullable();
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('alumnis');
        Schema::dropIfExists('lecturers');
        Schema::dropIfExists('news');
    }
};