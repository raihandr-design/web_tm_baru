<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('media_galleries')) {
            Schema::create('media_galleries', function (Blueprint $table) {
                $table->id();
                $table->morphs('imageable'); // otomatis membuat imageable_type & imageable_id + index
                $table->string('file_path');
                $table->string('caption')->nullable();
                $table->boolean('is_cover')->default(false); // penanda foto sampul utama
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('media_galleries');
    }
};