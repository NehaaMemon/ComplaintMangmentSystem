<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\Api\ComplaintController;
use App\Http\Controllers\API\ReplyController;
use App\Http\Controllers\API\DashboardController;
use App\Http\Controllers\API\NotificationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // AUTH
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register']);
        Route::post('/login', [AuthController::class, 'login']);
        Route::put('/profile/update/{id}', [AuthController::class,'updateProfile']);
    });

    // PROTECTED ROUTES
    Route::middleware('auth:sanctum')->group(function () {
            Route::get('/dashboard', [DashboardController::class, 'index']);

        // USER COMPLAINTS
        Route::post('/complaints', [ComplaintController::class, 'store']);

        Route::get('/complaints', [ComplaintController::class, 'index']);

        Route::get('/complaints/{id}', [ComplaintController::class, 'show']);

        Route::put('/complaints/{id}', [ComplaintController::class, 'update']);

        Route::delete('/complaints/{id}', [ComplaintController::class, 'destroy']);
        Route::middleware('auth:sanctum')->get('/notifications',[NotificationController::class,'index']
    );
       Route::post(
        '/notifications/{id}/read',
        [NotificationController::class, 'markAsRead']
    );

        // delete complaint image
        Route::delete('/complaint-images/{id}', [ComplaintController::class, 'deleteImage']);


        // Get complaint replies
        Route::get('/replies/{complaint_id}', [ReplyController::class, 'index']);

          Route::post('/replies', [ReplyController::class, 'store']);

          Route::get('/categories', [CategoryController::class, 'index']);
        // ADMIN ONLY (later middleware)
      Route::middleware(['auth:sanctum', 'admin'])->group(function () {
            Route::get('/admin/complaints', [ComplaintController::class, 'adminIndex']);
         Route::post('/complaints/{id}/status', [ComplaintController::class, 'updateStatus']);
            Route::post('/categories', [CategoryController::class, 'store']);
            Route::put('/categories/{id}', [CategoryController::class, 'update']);
            Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
            Route::get('/categories/{id}', [CategoryController::class, 'show']);


        });

        Route::post('/logout', [AuthController::class, 'logout']);
    });
});
Route::middleware('auth:sanctum')->post('/replies', [ReplyController::class, 'store']);

















// Route::prefix('v1')->group(function () {
//     Route::prefix('auth')->group(function () {
//         Route::post('/register', [AuthController::class, 'register']);
//         Route::post('/register', [AuthController::class,'register']);
//         Route::post('/login', [AuthController::class,'login']);

//         Route::middleware('auth:sanctum')->group(function(){
//             Route::post('/logout', [AuthController::class,'logout']);
//         });

//          Route::post('/complaint', [ComplaintController::class, 'store']);
//             Route::get('/complaints', [ComplaintController::class, 'index']);
//     });
// });
// Route::middleware(['auth:sanctum','admin'])->group(function(){

//     Route::post('/reply', [ReplyController::class, 'reply']);
// });
