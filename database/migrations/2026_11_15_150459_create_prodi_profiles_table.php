<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('prodi_profiles', function (Blueprint $table) {
            $table->id();
            $table->text('vision');
            $table->text('missions'); // simpan per baris (newline)
            $table->string('accreditation_status')->nullable();
            $table->text('accreditation_note')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prodi_profiles');
    }
};