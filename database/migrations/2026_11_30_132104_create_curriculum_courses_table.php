
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('curriculum_courses', function (Blueprint $table) {
            $table->id();

            $table->unsignedTinyInteger('semester');
            $table->string('code', 30)->unique();
            $table->string('name');
            $table->unsignedTinyInteger('sks');
            $table->string('category', 100);
            $table->text('description')->nullable();
            $table->unsignedInteger('order')->default(1);

            $table->timestamps();

            $table->index('semester');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('curriculum_courses');
    }
};
