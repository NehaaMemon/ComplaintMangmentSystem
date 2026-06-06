<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Complaint;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // =========================
        // ADMIN DASHBOARD
        // =========================

        if ($user->role->name === 'admin') {

            return response()->json([

                // COUNTS
                'total_complaints' =>
                    Complaint::count(),

                'pending_complaints' =>
                    Complaint::whereHas('status', function ($q) {
                        $q->where('name', 'pending');
                    })->count(),

                'in_progress_complaints' =>
                    Complaint::whereHas('status', function ($q) {
                        $q->where('name', 'in_progress');
                    })->count(),

                'resolved_complaints' =>
                    Complaint::whereHas('status', function ($q) {
                        $q->where('name', 'resolved');
                    })->count(),

                'total_categories' =>
                    Category::count(),

                'total_users' =>
                    User::count(),

                // LATEST COMPLAINTS
                'latest_complaints' =>
                    Complaint::with(
                        'user',
                        'category',
                        'status'
                    )
                    ->latest()
                    ->take(5)
                    ->get()
            ]);
        }

        // =========================
        // USER DASHBOARD
        // =========================

        return response()->json([

            // USER TOTAL
            'total_complaints' =>
                Complaint::where(
                    'user_id',
                    $user->id
                )->count(),

            // PENDING
            'pending_complaints' =>
                Complaint::where(
                    'user_id',
                    $user->id
                )
                ->whereHas('status', function ($q) {
                    $q->where('name', 'pending');
                })
                ->count(),

            // IN PROGRESS
            'in_progress_complaints' =>
                Complaint::where(
                    'user_id',
                    $user->id
                )
                ->whereHas('status', function ($q) {
                    $q->where('name', 'in_progress');
                })
                ->count(),

            // RESOLVED
            'resolved_complaints' =>
                Complaint::where(
                    'user_id',
                    $user->id
                )
                ->whereHas('status', function ($q) {
                    $q->where('name', 'resolved');
                })
                ->count(),

            // USER LATEST COMPLAINTS
            'latest_complaints' =>
                Complaint::with(
                    'category',
                    'status'
                )
                ->where(
                    'user_id',
                    $user->id
                )
                ->latest()
                ->take(5)
                ->get()
        ]);
    }
}
