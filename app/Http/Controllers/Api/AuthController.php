<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{

   public function register(Request $request)
{
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|min:6'
    ]);

    $role = Role::where('name', 'user')->first();

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role_id' => $role->id
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'User Registered',
        'token' => $token,
        'user' => $user
    ]);
}


    public function updateProfile(Request $request,string $id)
{
    $user = User::findOrFail($id);

    $request->validate([
        'name' => 'required|string|max:255',
        'email' => [
            'required',
            'email',
            \Illuminate\Validation\Rule::unique('users')->ignore($user->id)
        ],
        'password' => 'nullable|min:6'
    ]);

    $data = [
        'name' => $request->name,
        'email' => $request->email,
    ];

    // password optional
    if($request->filled('password')){
        $data['password'] = Hash::make($request->password);
    }

    $user->update($data);

    return response()->json([
        'message' => 'Profile updated successfully',
        'user' => $user
    ]);
}

public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if(!Auth::attempt($request->only('email','password'))){
        return response()->json(['error'=>'Invalid Credentials'],401);
    }

    $user = Auth::user();

    // Token
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Login Successful',
        'token' => $token,
        'user' => $user->load('role')
    ]);
}
public function logout(Request $request)
{
    $request->user()->currentAccessToken()->delete();

    return response()->json(['message'=>'Logged out']);
}
}

