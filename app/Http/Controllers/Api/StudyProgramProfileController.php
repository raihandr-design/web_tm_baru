<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StudyProgramProfile;
use Illuminate\Http\Request;

class StudyProgramProfileController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         $profiles = StudyProgramProfile::where('is_published', true)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data profil berhasil diambil.',
            'data' => $profiles,
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $profile = StudyProgramProfile::where('is_published', true)
            ->find($id);

        if (!$profile) {
            return response()->json([
                'success' => false,
                'message' => 'Profil tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $profile,
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
          $validated = $request->validate([
            'name' => 'required|string|max:255',
            'degree' => 'required|string|max:50',
            'university' => 'required|string|max:255',
            'description' => 'nullable|string',
            'history' => 'nullable|string',
            'vision' => 'nullable|string',
            'mission' => 'nullable|array',
            'objectives' => 'nullable|array',
            'accreditation' => 'nullable|string|max:100',
            'accreditation_valid_until' => 'nullable|date',
            'address' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:30',
            'website' => 'nullable|url|max:255',
            'logo_path' => 'nullable|string|max:255',
            'banner_path' => 'nullable|string|max:255',
            'is_published' => 'sometimes|boolean',
        ]);

        $profile = StudyProgramProfile::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil ditambahkan.',
            'data' => $profile,
        ], 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
         $profile = StudyProgramProfile::find($id);

        if (!$profile) {
            return response()->json([
                'success' => false,
                'message' => 'Profil tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'degree' => 'sometimes|required|string|max:50',
            'university' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'history' => 'nullable|string',
            'vision' => 'nullable|string',
            'mission' => 'nullable|array',
            'objectives' => 'nullable|array',
            'accreditation' => 'nullable|string|max:100',
            'accreditation_valid_until' => 'nullable|date',
            'address' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:30',
            'website' => 'nullable|url|max:255',
            'logo_path' => 'nullable|string|max:255',
            'banner_path' => 'nullable|string|max:255',
            'is_published' => 'sometimes|boolean',
        ]);

        $profile->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil diperbarui.',
            'data' => $profile->fresh(),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
         $profile = StudyProgramProfile::find($id);

        if (!$profile) {
            return response()->json([
                'success' => false,
                'message' => 'Profil tidak ditemukan.',
            ], 404);
        }

        $profile->delete();

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil dihapus.',
        ], 200);
    }
}
