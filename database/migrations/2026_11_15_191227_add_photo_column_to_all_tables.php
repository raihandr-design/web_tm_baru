<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Sesuaikan nama tabel jika di database Anda berbeda (misal: lecturers / dosens, news / beritas)
        $tables = ['lecturers', 'alumnis', 'laboratories', 'news', 'hmtm_programs'];

        foreach ($tables as $tableName) {
            if (Schema::hasTable($tableName) && ! Schema::hasColumn($tableName, 'photo')) {
                Schema::table($tableName, function (Blueprint $table) {
                    $table->string('photo')->nullable();
                });
            }
        }
    }

    public function down(): void
    {
        $tables = ['lecturers', 'alumnis', 'laboratories', 'news', 'hmtm_programs'];

        foreach ($tables as $tableName) {
            if (Schema::hasTable($tableName) && Schema::hasColumn($tableName, 'photo')) {
                Schema::table($tableName, function (Blueprint $table) {
                    $table->dropColumn('photo');
                });
            }
        }
    }
};