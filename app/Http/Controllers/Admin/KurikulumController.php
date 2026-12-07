<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KurikulumController extends Controller
{
   public function index(): Response
    {
        return Inertia::render('admin/curriculum/index', [
            'courses' => CurriculumCourse::orderBy('semester')
                ->orderBy('code')
                ->get(),
        ]);
    }

    public function adminIndex(): Response
    {
        return Inertia::render('Admin/KurikulumManager', [
            'courses' => Course::orderBy('semester')
                ->orderBy('code')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'semester' => 'required|integer|min:1|max:8',
            'code'     => 'required|string|max:20',
            'name'     => 'required|string|max:255',
            'sks'      => 'required|integer|min:1|max:6',
            'category' => 'required|string|max:100',
        ]);

        $data['code'] = strtoupper(trim($data['code']));

        Course::create($data);

        return back()->with('success', 'Mata kuliah berhasil ditambahkan.');
    }

    public function update(Request $request, Course $course): RedirectResponse
    {
        $data = $request->validate([
            'semester' => 'required|integer|min:1|max:8',
            'code'     => 'required|string|max:20',
            'name'     => 'required|string|max:255',
            'sks'      => 'required|integer|min:1|max:6',
            'category' => 'required|string|max:100',
        ]);

        $data['code'] = strtoupper(trim($data['code']));

        $course->update($data);

        return back()->with('success', 'Mata kuliah berhasil diperbarui.');
    }

    public function destroy(Course $course): RedirectResponse
    {
        $course->delete();

        return back()->with('success', 'Mata kuliah berhasil dihapus.');
    }
}