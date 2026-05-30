<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('home_sliders', function (Blueprint $table) {
            // 'image' | 'youtube'
            $table->string('type')->default('image')->after('is_active');
            $table->string('youtube_url')->nullable()->after('type');
            // make image_path nullable since youtube slides won't have one
            $table->string('image_path')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('home_sliders', function (Blueprint $table) {
            $table->dropColumn(['type', 'youtube_url']);
            $table->string('image_path')->nullable(false)->change();
        });
    }
};
