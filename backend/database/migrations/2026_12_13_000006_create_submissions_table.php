<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('submissions', function (Blueprint $table) {
            $table->id();
            $table->string('form_key', 60)->index();
            $table->json('data');
            $table->string('status', 20)->default('new')->index();
            $table->text('notes')->nullable();
            $table->string('page', 200)->nullable();
            $table->string('ip_hash', 64)->nullable();
            $table->string('user_agent', 255)->nullable();
            $table->unsignedInteger('form_version')->nullable();
            $table->string('dedupe_hash', 64)->nullable()->index();
            $table->string('import_hash', 64)->nullable()->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('submissions');
    }
};
