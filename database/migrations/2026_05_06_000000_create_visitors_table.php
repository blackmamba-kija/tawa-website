<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('visitors', function (Blueprint $规划) {
            $规划->id();
            $规划->string('ip_address', 45)->nullable();
            $规划->text('user_agent')->nullable();
            $规划->timestamp('visited_at')->useCurrent();
            $规划->index('visited_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('visitors');
    }
};
