<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\ComplaintReply;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReplyController extends Controller
{
   public function store(Request $request)
{
    $request->validate([
        'complaint_id' => 'required|exists:complaints,id',
        'message' => 'required'
    ]);

    $complaint = Complaint::findOrFail($request->complaint_id);

    $user = Auth::user();

    // SECURITY
    if (
        $complaint->user_id !== $user->id &&
        $user->role->name !== 'admin'
    ) {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $reply = ComplaintReply::create([
        'complaint_id' => $complaint->id,
        'user_id' => $user->id,
        'message' => $request->message
    ]);

    return response()->json([
        'message' => 'Reply added successfully',
        'data'    => $reply->load('user')
    ], 201);
}



    public function index(string $complaint_id)
{
    $complaint = Complaint::findOrFail($complaint_id);

    $user = Auth::user();

    // SECURITY CHECK
    if (
        $complaint->user_id !== $user->id &&
        $user->role->name !== 'admin'
    ) {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $replies = ComplaintReply::where('complaint_id', $complaint_id)
        ->with('user')
        ->latest()
        ->get();

    return response()->json($replies);
}
}
