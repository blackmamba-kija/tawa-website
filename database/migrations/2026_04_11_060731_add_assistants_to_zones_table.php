<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('zones', function (Blueprint $table) {
            $table->json('assistants')->nullable()->after('commander_image');
        });
    }

    public function down()
    {
        Schema::table('zones', function (Blueprint $table) {
            $table->dropColumn('assistants');
        });
    }
};
