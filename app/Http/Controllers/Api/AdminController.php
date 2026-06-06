<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Complaint;
use App\Models\ComplaintReply;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
        // change status
       

        public function reply(Request $request)
    {
        $request->validate([
            'complaint_id' => 'required|exists:complaints,id',
            'message' => 'required'
        ]);



        $complaint = Complaint::findOrFail($request->complaint_id);

        ComplaintReply::create([
            'complaint_id' => $complaint->id,
            'user_id' => Auth::id(), // admin id
            'message' => $request->message
        ]);

        return response()->json(['message'=>'Reply Added by Admin']);
    }

    public function store(Request $request)
{
    $request->validate([
        'name' => 'required'
    ]);

    Category::create([
        'name' => $request->name
    ]);

    return response()->json(['message' => 'Category Created']);
}
}
