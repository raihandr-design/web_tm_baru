<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->unsignedTinyInteger('semester'); // 1 - 8
            $table->string('code', 20);              // Contoh: TP101
            $table->string('name');                  // Nama mata kuliah
            $table->unsignedTinyInteger('sks');      // Jumlah SKS (1 - 6)
            $table->string('category', 100);         // Bidang keahlian
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};