<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('laboratories', function (Blueprint $table) {
            // Mengecek satu per satu agar tidak error jika kolom lain sudah ada
            if (!Schema::hasColumn('laboratories', 'equipment')) {
                $table->text('equipment')->nullable()->after('description');
            }
            if (!Schema::hasColumn('laboratories', 'modules')) {
                $table->text('modules')->nullable()->after('equipment');
            }
            if (!Schema::hasColumn('laboratories', 'safety_notes')) {
                $table->text('safety_notes')->nullable()->after('modules');
            }
            if (!Schema::hasColumn('laboratories', 'summary')) {
                $table->text('summary')->nullable()->after('slug');
            }
        });
    }

    public function down(): void
    {
        Schema::table('laboratories', function (Blueprint $table) {
            $table->dropColumn(['equipment', 'modules', 'safety_notes', 'summary']);
        });
    }
};