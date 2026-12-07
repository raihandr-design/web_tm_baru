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
    Schema::create('lecturers', function (Blueprint $table) {
        $table->id();
        $table->string('name');                 // Nama lengkap & gelar
        $table->string('nidn')->nullable();     // Nomor Induk Dosen Nasional (opsional)
        $table->string('role');                 // Jabatan (misal: Ketua Program Studi)
        $table->string('expertise');            // Bidang keahlian
        $table->string('email')->nullable();
        $table->string('photo')->nullable();    // URL foto profil (opsional)
        $table->integer('order')->default(0);   // Urutan tampil di halaman
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lecturers');
    }
};
