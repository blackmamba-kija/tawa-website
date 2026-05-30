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
        Schema::table('users', function (Blueprint $table) {
            $table->string('zone_slug')->nullable()->after('role');
        });

        Schema::table('destinations', function (Blueprint $table) {
            $table->string('zone_slug')->nullable()->after('slug');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('zone_slug');
        });

        Schema::table('destinations', function (Blueprint $table) {
            $table->dropColumn('zone_slug');
        });
    }
};
