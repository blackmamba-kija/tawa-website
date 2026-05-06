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
            $today = Visitor::whereDate('visited_at', Carbon::today())->count();
            $week = Visitor::where('visited_at', '>=', Carbon::now()->startOfWeek())->count();
            $month = Visitor::where('visited_at', '>=', Carbon::now()->startOfMonth())->count();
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
