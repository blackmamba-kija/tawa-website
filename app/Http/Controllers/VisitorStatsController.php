<?php

namespace App\Http\Controllers;

use App\Models\Visitor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class VisitorStatsController extends Controller
{
    public function getStats()
    {
        try {
            $today = Visitor::whereDate('visited_at', Carbon::today())
                ->count(DB::raw('DISTINCT ip_address'));

            $week = Visitor::where('visited_at', '>=', Carbon::now()->copy()->startOfWeek())
                ->count(DB::raw('DISTINCT ip_address'));

            $month = Visitor::where('visited_at', '>=', Carbon::now()->copy()->startOfMonth())
                ->count(DB::raw('DISTINCT ip_address'));
        } catch (\Exception $e) {
            $today = $week = $month = 0;
        }

        return response()->json([
            'today'  => $today,
            'week'   => $week,
            'month'  => $month,
        ]);
    }
}

