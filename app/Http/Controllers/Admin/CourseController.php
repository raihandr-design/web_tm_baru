<?php

namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use App\Models\CurriculumCourse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/curriculum/index', [
            'courses' => CurriculumCourse::orderBy('semester')
                ->orderBy('order')
                ->orderBy('code')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'semester' => ['required', 'integer', 'min:1', 'max:11'],
            'code' => ['required', 'string', 'max:30'],
            'name' => ['required', 'string', 'max:255'],
            'sks' => ['required', 'integer', 'min:1', 'max:6'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        $data['order'] = $data['order'] ?? 1;
        CurriculumCourse::create($data);

        return back()->with('success', 'Mata kuliah berhasil ditambahkan ke kurikulum.');
    }

    public function update(Request $request, CurriculumCourse $course): RedirectResponse
    {
        $data = $request->validate([
            'semester' => ['required', 'integer', 'min:1', 'max:11'],
            'code' => ['required', 'string', 'max:30'],
            'name' => ['required', 'string', 'max:255'],
            'sks' => ['required', 'integer', 'min:1', 'max:6'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        $course->update($data);

        return back()->with('success', 'Mata kuliah berhasil diperbarui.');
    }

    public function destroy(CurriculumCourse $course): RedirectResponse
    {
        $course->delete();

        return back()->with('success', 'Mata kuliah dihapus dari kurikulum.');
    }
}