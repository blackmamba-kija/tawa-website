<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('media_videos', function (Blueprint $table) {
            $table->string('video_url')->nullable()->change();
            $table->string('video_file_path')->nullable()->after('video_url');
            $table->boolean('is_youtube')->default(true)->after('video_file_path');
        });
    }

    public function down(): void
    {
        Schema::table('media_videos', function (Blueprint $table) {
            $table->string('video_url')->nullable(false)->change();
            $table->dropColumn(['video_file_path', 'is_youtube']);
        });
    }
};
