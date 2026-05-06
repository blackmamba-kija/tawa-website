<?php

namespace App\Http\Controllers;

use App\Models\Visitor;
use Illuminate\Http\Request;
use Carbon\Carbon;

class VisitorStatsController extends Controller
{
    public function getStats()
    {
        try {
            $today = Visitor::whereDate('visited_at', Carbon::today())
                ->distinct('ip_address')
                ->count();
            $week = Visitor::where('visited_at', '>=', Carbon::now()->startOfWeek())
                ->distinct('ip_address')
                ->count();
            $month = Visitor::where('visited_at', '>=', Carbon::now()->startOfMonth())
                ->distinct('ip_address')
                ->count();
        } catch (\Exception $e) {
            $today = $week = $month = 0;
        }

        return response()->json([
            'today' => $today,
            'week' => $week,
            'month' => $month,
        ]);
    }
}
