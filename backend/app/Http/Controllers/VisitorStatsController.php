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
                ->count();

            $week = Visitor::where('visited_at', '>=', Carbon::now()->copy()->startOfWeek())
                ->count();

            $month = Visitor::where('visited_at', '>=', Carbon::now()->copy()->startOfMonth())
                ->count();

            $total = Visitor::count();
        } catch (\Exception $e) {
            $today = $week = $month = $total = 0;
        }

        return response()->json([
            'today'  => $today,
            'week'   => $week,
            'month'  => $month,
            'total'  => $total,
        ]);
    }
}

