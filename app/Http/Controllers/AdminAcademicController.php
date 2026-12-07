<?php

namespace App\Http\Controllers;

use App\Models\Alumni;
use App\Models\Laboratory;
use App\Models\Lecturer;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;

class AdminAcademicController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/AcademicManager', [
            'lecturers'    => Lecturer::latest()->get(),
            'alumni'       => Alumni::latest()->get(),
            'laboratories' => Laboratory::latest()->get(),
            'news'         => News::latest()->get(),
        ]);
    }

    // 1. SIMPAN DOSEN
    public function storeLecturer(Request $request)
    {
      $data = $request->validate([
    'name'      => 'required|string|max:255',
    'nidn'      => 'nullable|string|max:50',
    'role'      => 'required|string|max:100',
    'expertise' => 'nullable|string|max:255',
    'bio'       => 'nullable|string',
    'photo'     => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
]);

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('photos/lecturers', 'public');
        }

        Lecturer::create($data);
        return back()->with('success', 'Data dosen berhasil ditambahkan.');
    }

    // 2. SIMPAN ALUMNI
    public function storeAlumni(Request $request)
    {
     $data = $request->validate([
    'name'            => 'required|string|max:255',
    'graduation_year' => 'nullable|string|max:10',
    'company'         => 'nullable|string|max:255',
    'role_title'      => 'required|string|max:255',
    'sector'          => 'required|string|max:100',
    'bio'             => 'nullable|string',
    'photo'           => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
]);

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('photos/alumni', 'public');
        }

        Alumni::create($data);
        return back()->with('success', 'Data alumni berhasil ditambahkan.');
    }

    // 3. SIMPAN LABORATORIUM
    public function storeLaboratory(Request $request)
    {
      $data = $request->validate([
    'code'         => 'nullable|string|max:50',
    'name'         => 'required|string|max:255',
    'head_of_lab'  => 'nullable|string|max:255',
    'description'  => 'nullable|string',
    'modules'      => 'nullable|string',
    'safety_notes' => 'nullable|string',
    'photo'        => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
]);

$data['slug'] = Str::slug($data['name']) . '-' . uniqid();

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('photos/laboratories', 'public');
        }

        Laboratory::create($data);
        return back()->with('success', 'Data laboratorium berhasil ditambahkan.');
    }

    // 4. SIMPAN BERITA
    public function storeNews(Request $request)
    {
        $data = $request->validate([
            'title'    => 'required|string|max:255',
            'category' => 'required|string|max:100',
            'content'  => 'required|string',
            'photo'    => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('photos/news', 'public');
        }

        News::create($data);
        return back()->with('success', 'Berita berhasil ditambahkan.');
    }

    // HAPUS DATA (Otomatis hapus file foto dari storage)
    public function destroyLecturer(Lecturer $lecturer)
    {
        if ($lecturer->photo) Storage::disk('public')->delete($lecturer->photo);
        $lecturer->delete();
        return back();
    }

    public function destroyAlumni(Alumni $alumni)
    {
        if ($alumni->photo) Storage::disk('public')->delete($alumni->photo);
        $alumni->delete();
        return back();
    }

    public function destroyLaboratory(Laboratory $laboratory)
    {
        if ($laboratory->photo) Storage::disk('public')->delete($laboratory->photo);
        $laboratory->delete();
        return back();
    }

    public function destroyNews(News $news)
    {
        if ($news->photo) Storage::disk('public')->delete($news->photo);
        $news->delete();
        return back();
    }
}