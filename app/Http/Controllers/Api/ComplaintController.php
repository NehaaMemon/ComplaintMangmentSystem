<?php

namespace App\Http\Controllers\Api;

use App\Events\MessageSent;
use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\ComplaintImage;
use App\Models\Notification;
use App\Models\Status;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ComplaintController extends Controller
{
    // =========================
    // CREATE COMPLAINT
    // =========================
    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string',
            'images.*'    => 'image|mimes:jpg,jpeg,png|max:2048'
        ]);

        $status = Status::where('name', 'pending')->first();

        $complaint = Complaint::create([
            'user_id'     => Auth::id(),
            'category_id' => $request->category_id,
            'status_id'   => $status->id,
            'description' => $request->description
        ]);

        // upload images
        if ($request->hasFile('images')) {

            foreach ($request->file('images') as $image) {

                $path = $image->store('complaints', 'public');

                ComplaintImage::create([
                    'complaint_id' => $complaint->id,
                    'image_path'   => $path
                ]);
            }
        }
// dd($request->hasFile('images'));
$admins = User::where('role_id', 1)->get();

foreach ($admins as $admin) {

    Notification::create([
        'user_id' => $admin->id,
        'title' => 'New Complaint',
        'message' => 'New complaint submitted by ' . Auth::user()->name,
        'is_read' => false,
    ]);
}
        broadcast(new MessageSent("New complaint created"));

    return response()->json([
        'message' => 'Complaint submitted successfully'
    ]);
    }

    // =========================
    // USER COMPLAINT LIST
    // =========================
    public function index()
    {
        $user = Auth::user();

        if ($user->role->name === 'admin') {

            $complaints = Complaint::with([
                'user',
                'category',
                'status',
                'images'
            ])->latest()->paginate(10);

        } else {

            $complaints = Complaint::where('user_id', $user->id)
                ->with([
                    'category',
                    'status',
                    'images'
                ])
                ->latest()
                ->paginate(10);
        }

        return response()->json($complaints);
    }

    // =========================
    // SINGLE COMPLAINT
    // =========================
    public function show($id)
    {
        $complaint = Complaint::with([
            'user',
            'category',
            'status',
            'images',
            'replies.user'
        ])->findOrFail($id);

        $user = Auth::user();

        if (
            $complaint->user_id !== $user->id &&
            $user->role->name !== 'admin'
        ) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        return response()->json($complaint);
    }

    // =========================
    // UPDATE COMPLAINT
    // =========================
    public function update(Request $request, $id)
{
    $request->validate([
        'category_id' => 'required|exists:categories,id',
        'description' => 'required|string',
        'images.*'    => 'image|mimes:jpg,jpeg,png|max:2048'
    ]);

    $complaint = Complaint::with('images', 'status')->findOrFail($id);

    $user = Auth::user();

    if ($complaint->user_id !== $user->id && $user->role->name !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 403);
    }

    if ($complaint->status->name !== 'pending') {
        return response()->json(['message' => 'Only pending complaints can be updated'], 403);
    }

    // 1. update text data
    $complaint->update([
        'category_id' => $request->category_id,
        'description' => $request->description
    ]);

    // 2. DELETE OLD IMAGES (IMPORTANT PART)
    if ($request->hasFile('images')) {

        foreach ($complaint->images as $oldImage) {
            Storage::disk('public')->delete($oldImage->image_path);
            $oldImage->delete();
        }

        // 3. ADD NEW IMAGES
        foreach ($request->file('images') as $image) {
            $path = $image->store('complaints', 'public');

            ComplaintImage::create([
                'complaint_id' => $complaint->id,
                'image_path'   => $path
            ]);
        }
    }

    return response()->json([
        'message' => 'Complaint updated successfully',
        'data' => $complaint->load('images')
    ]);
}

    // =========================
    // DELETE IMAGE
    // =========================
    public function deleteImage($id)
    {
        $image = ComplaintImage::findOrFail($id);

        $complaint = Complaint::findOrFail($image->complaint_id);

        $user = Auth::user();

        if (
            $complaint->user_id !== $user->id &&
            $user->role->name !== 'admin'
        ) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        // delete from storage

        foreach ($complaint->images as $img) {
    Storage::disk('public')->delete($img->image_path);
}

        // delete from db
        $image->delete();

        return response()->json([
            'message' => 'Image deleted successfully'
        ]);
    }

    // =========================
    // DELETE COMPLAINT
    // =========================
    public function destroy($id)
    {
        $complaint = Complaint::with('images', 'status')
            ->findOrFail($id);

        $user = Auth::user();

        if (
            $complaint->user_id !== $user->id &&
            $user->role->name !== 'admin'
        ) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        if ($complaint->status->name !== 'pending') {
            return response()->json([
                'message' => 'Processed complaint cannot be deleted'
            ], 403);
        }

        // delete images
        foreach ($complaint->images as $img) {

            Storage::disk('public')
                ->delete($img->image_path);
        }

        $complaint->delete();

        return response()->json([
            'message' => 'Complaint deleted successfully'
        ]);
    }

    // =========================
    // ADMIN STATUS UPDATE
    // =========================

public function updateStatus(Request $request, $id)
{
    $request->validate([
        'status_id' => 'required|exists:statuses,id'
    ]);

    $complaint = Complaint::findOrFail($id);

    $complaint->update([
        'status_id' => $request->status_id
    ]);

    $status = Status::find($request->status_id);

    Notification::create([
        'user_id' => $complaint->user_id,
        'complaint_id' => $complaint->id,
        'title' => 'Complaint Status Updated',
        'message' => "Your complaint status changed to {$status->name}"
    ]);

    return response()->json([
        'message' => 'Status Updated'
    ]);
}


}
