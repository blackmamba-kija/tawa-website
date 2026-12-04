<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ChatbotLog;
use Illuminate\Support\Facades\Validator;

class ChatbotController extends Controller
{
    public function logInteraction(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'query' => 'required|string',
            'intent' => 'nullable|string',
            'response' => 'nullable|string',
            'rating' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 422);
        }

        try {
            $log = ChatbotLog::create([
                'user_ip' => $request->ip(),
                'query' => $request->input('query'),
                'intent' => $request->input('intent'),
                'response' => $request->input('response'),
                'rating' => $request->input('rating'),
            ]);

            return response()->json(['success' => true, 'log_id' => $log->id]);
        } catch (\Exception $e) {
            \Log::error('Chatbot log error: ' . $e->getMessage());
            return response()->json(['success' => false, 'message' => 'Failed to log interaction'], 500);
        }
    }
}
