
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('study_program_profiles', function (Blueprint $table) {
            $table->id();

            // Identitas program studi
            $table->string('name');
            $table->string('degree')->default('S1');
            $table->string('university')->default('Universitas Tanri Abeng');

            // Informasi profil
            $table->text('description')->nullable();
            $table->longText('history')->nullable();
            $table->longText('vision')->nullable();
            $table->json('mission')->nullable();
            $table->json('objectives')->nullable();

            // Akreditasi
            $table->string('accreditation')->nullable();
            $table->date('accreditation_valid_until')->nullable();

            // Kontak
            $table->string('address')->nullable();
            $table->string('email')->nullable();
            $table->string('phone', 30)->nullable();
            $table->string('website')->nullable();

            // Media
            $table->string('logo_path')->nullable();
            $table->string('banner_path')->nullable();

            // Status publikasi
            $table->boolean('is_published')->default(false);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('study_program_profiles');
    }
};
