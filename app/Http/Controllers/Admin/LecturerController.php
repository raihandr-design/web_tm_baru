<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class LecturerController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/lecturers/index', [
            'lecturers' => Lecturer::orderBy('order')->orderBy('id')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'nidn' => ['nullable', 'string', 'max:50'],
            'role' => ['required', 'string', 'max:120'],
            'expertise' => ['required', 'string', 'max:255'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('lecturers', 'public');
        }

        $data['order'] = $data['order'] ?? 1;
        Lecturer::create($data);

        return back()->with('success', 'Data dosen berhasil ditambahkan.');
    }

    public function update(Request $request, Lecturer $lecturer): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'nidn' => ['nullable', 'string', 'max:50'],
            'role' => ['required', 'string', 'max:120'],
            'expertise' => ['required', 'string', 'max:255'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        if ($request->hasFile('photo')) {
            if ($lecturer->photo && ! str_starts_with($lecturer->photo, 'http')) {
                Storage::disk('public')->delete($lecturer->photo);
            }
            $data['photo'] = $request->file('photo')->store('lecturers', 'public');
        } else {
            unset($data['photo']);
        }

        $lecturer->update($data);

        return back()->with('success', 'Data dosen berhasil diperbarui.');
    }

    public function destroy(Lecturer $lecturer): RedirectResponse
    {
        if ($lecturer->photo && ! str_starts_with($lecturer->photo, 'http')) {
            Storage::disk('public')->delete($lecturer->photo);
        }
        $lecturer->delete();

        return back()->with('success', 'Data dosen berhasil dihapus.');
    }
}