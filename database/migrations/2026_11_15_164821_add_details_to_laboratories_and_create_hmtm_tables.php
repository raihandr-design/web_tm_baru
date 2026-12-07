<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('laboratories')) {
            Schema::table('laboratories', function (Blueprint $table) {
                if (! Schema::hasColumn('laboratories', 'code')) {
                    $table->string('code', 50)->nullable();
                }
                if (! Schema::hasColumn('laboratories', 'head_of_lab')) {
                    $table->string('head_of_lab')->nullable();
                }
                if (! Schema::hasColumn('laboratories', 'modules')) {
                    $table->text('modules')->nullable();
                }
                if (! Schema::hasColumn('laboratories', 'safety_notes')) {
                    $table->text('safety_notes')->nullable();
                }
            });
        }

        if (! Schema::hasTable('hmtm_divisions')) {
            Schema::create('hmtm_divisions', function (Blueprint $table) {
                $table->id();
                $table->string('code', 50); // contoh: BPH, KEILMUAN, PSDM
                $table->string('name');
                $table->string('head_name')->nullable(); // Ketua Divisi / Kahim
                $table->text('description');
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('hmtm_programs')) {
            Schema::create('hmtm_programs', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('category', 100); // contoh: Akademik & Teknis, Kaderisasi
                $table->text('detail');
                $table->unsignedInteger('order')->default(1);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('laboratories')) {
            Schema::table('laboratories', function (Blueprint $table) {
                $columns = ['code', 'head_of_lab', 'modules', 'safety_notes'];
                foreach ($columns as $column) {
                    if (Schema::hasColumn('laboratories', $column)) {
                        $table->dropColumn($column);
                    }
                }
            });
        }

        Schema::dropIfExists('hmtm_programs');
        Schema::dropIfExists('hmtm_divisions');
    }
};