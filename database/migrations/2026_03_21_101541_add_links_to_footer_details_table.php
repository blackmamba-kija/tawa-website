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
        Schema::table('footer_details', function (Blueprint $table) {
            $table->text('address')->change();
            $table->json('quick_links')->nullable();
            $table->json('top_reserves')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('footer_details', function (Blueprint $table) {
            $table->string('address')->change();
            $table->dropColumn(['quick_links', 'top_reserves']);
        });
    }
};
