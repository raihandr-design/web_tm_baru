<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alumni', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('graduation_year', 10)->nullable();
            $table->string('sector'); // contoh: Operasi Pemboran & Produksi
            $table->string('role_title'); // contoh: Production Engineer
            $table->string('company')->nullable();
            $table->text('summary')->nullable();
            $table->string('photo')->nullable();
            $table->unsignedInteger('order')->default(1);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alumni');
    }
};