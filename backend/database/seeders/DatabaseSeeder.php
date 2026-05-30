<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Force cleanup of Saadani if it exists in any zone
        \App\Models\Destination::where('slug', 'saadani')->orWhere('name', 'like', '%Saadani%')->delete();
        
        User::factory()->create([
            'name' => 'Tawa Admin',
            'email' => 'admin@admin.com',
            'role' => 'admin',
            'password' => bcrypt('password'),
        ]);

        $this->call([
            ZoneSeeder::class,
            InitialDestinationSeeder::class,
            DocumentDestinationsSeeder::class,
            AboutTawaSeeder::class,
            HomeSeeder::class,
        ]);
    }
}
