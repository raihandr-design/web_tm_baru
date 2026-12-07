<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Laboratory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class LaboratoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/laboratories/index', [
            'laboratories' => Laboratory::orderBy('id')->get(),
        ]);
    }

 public function store(Request $request)
    {
        $validated = $request->validate([
            'name'         => 'required|string|max:255',
            'code'         => 'required|string|max:50',
            'head_of_lab'  => 'required|string|max:255',
            'description'  => 'nullable|string',
            'equipment'    => 'nullable|string',
            'modules'      => 'nullable|string',
            'safety_notes' => 'nullable|string',
            'summary'      => 'nullable|string',
            'image'        => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        // Generate slug otomatis seperti format pada error Anda (nama-4karakteracak)
        $validated['slug'] = Str::slug($validated['name']) . '-' . Str::lower(Str::random(4));

        // Proses upload gambar jika ada
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('laboratories', 'public');
        }

        Laboratory::create($validated);

        return redirect()->route('laboratories.index')
            ->with('success', 'Data laboratorium berhasil ditambahkan.');
    }
    public function update(Request $request, Laboratory $laboratory): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['nullable', 'string', 'max:50'],
            'head_of_lab' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'equipment' => ['nullable', 'string'],
            'modules' => ['nullable', 'string'],
            'safety_notes' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $data['summary'] = Str::limit(strip_tags($data['description']), 160);

        if ($request->hasFile('image')) {
            if ($laboratory->image && ! str_starts_with($laboratory->image, 'http')) {
                Storage::disk('public')->delete($laboratory->image);
            }
            $data['image'] = $request->file('image')->store('laboratories', 'public');
        } else {
            unset($data['image']);
        }

        $laboratory->update($data);

        return back()->with('success', 'Data laboratorium berhasil diperbarui.');
    }

    public function destroy(Laboratory $laboratory): RedirectResponse
    {
        if ($laboratory->image && ! str_starts_with($laboratory->image, 'http')) {
            Storage::disk('public')->delete($laboratory->image);
        }
        $laboratory->delete();

        return back()->with('success', 'Laboratorium berhasil dihapus.');
    }
}