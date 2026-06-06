<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{

    public function index()
    {
        return response()->json(Category::latest()->get());
    }


    public function store(Request $request)
    {
        $name = strtolower(trim($request->name));

        $exists = \App\Models\Category::whereRaw('LOWER(name) = ?', [$name])->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Category already exists'
            ], 422);
        }

        $category = \App\Models\Category::create([
            'name' => $name
        ]);

        return response()->json([
            'message' => 'Category created successfully',
            'data'    => $category
        ], 201);
    }

    public function show($id)
{
    $category = Category::findOrFail($id);

    return response()->json($category);
}

    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $request->validate([
            'name' => 'required|unique:categories,name,' . $id
        ]);

        $category->update([
            'name' => $request->name
        ]);

        return response()->json([
            'message' => 'Category updated successfully',
            'data'    => $category
        ]);
    }

    public function destroy(string $id)
    {
        Category::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Category deleted successfully'
        ]);
    }
}
