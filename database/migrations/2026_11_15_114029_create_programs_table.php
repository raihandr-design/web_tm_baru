<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('programs', function (Blueprint $table) {
        $table->id();
        $table->string('tag');          // Contoh: Fakultas Teknik
        $table->string('title');        // Contoh: Teknik Perminyakan & Energi
        $table->string('slug')->unique();
        $table->text('description');
        $table->string('degree');       // Contoh: Sarjana (S1) • Akreditasi Unggul
        $table->string('image');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('programs');
    }
};
