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
        Schema::table('news_events', function (Blueprint $table) {
            $table->boolean('show_on_main')->default(false)->after('destination_id');
        });

        Schema::table('announcements', function (Blueprint $table) {
            $table->boolean('show_on_main')->default(false)->after('destination_id');
        });

        Schema::table('publications', function (Blueprint $table) {
            $table->boolean('show_on_main')->default(false)->after('destination_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('news_events', function (Blueprint $table) {
            $table->dropColumn('show_on_main');
        });

        Schema::table('announcements', function (Blueprint $table) {
            $table->dropColumn('show_on_main');
        });

        Schema::table('publications', function (Blueprint $table) {
            $table->dropColumn('show_on_main');
        });
    }
};
