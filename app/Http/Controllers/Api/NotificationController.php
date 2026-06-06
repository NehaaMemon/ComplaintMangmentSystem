<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{


    public function index()
    {
        return Notification::where(
            'user_id',
            auth()->id()
        )
        ->latest()
        ->get();
    }

    public function markAsRead($id)
{
   $notification = Notification::where(
    'id',
    $id
)
->where(
    'user_id',
    auth()->id()
)
->firstOrFail();

    $notification->update([
        'is_read' => true
    ]);

    return response()->json([
        'message' => 'Notification marked as read'
    ]);
}
}

