<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('news') && ! Schema::hasColumn('news', 'image')) {
            Schema::table('news', function (Blueprint $table) {
                $table->string('image')->nullable();
            });
        }

        if (Schema::hasTable('laboratories') && ! Schema::hasColumn('laboratories', 'image')) {
            Schema::table('laboratories', function (Blueprint $table) {
                $table->string('image')->nullable();
            });
        }

        if (Schema::hasTable('lecturers') && ! Schema::hasColumn('lecturers', 'photo')) {
            Schema::table('lecturers', function (Blueprint $table) {
                $table->string('photo')->nullable();
            });
        }

        if (Schema::hasTable('alumni') && ! Schema::hasColumn('alumni', 'photo')) {
            Schema::table('alumni', function (Blueprint $table) {
                $table->string('photo')->nullable();
            });
        }
    }

    public function down(): void
    {
        //
    }
};