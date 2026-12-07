<?php

namespace App\Http\Controllers;

use App\Models\History;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HistoryController extends Controller
{
    /**
     * Halaman Publik: /sejarah
     */
    public function index(): Response
    {
        $histories = History::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return Inertia::render('Sejarah/Index', [
            'histories' => $histories,
        ]);
    }

    /**
     * Halaman Admin: /admin/sejarah
     */
    public function adminIndex(): Response
    {
        $histories = History::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return Inertia::render('admin/Sejarah/Index', [
            'histories' => $histories,
        ]);
    }

    /**
     * Simpan data sejarah baru
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'year_label' => ['required', 'string', 'max:50'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('histories', 'public');
        }

        History::create([
            'year_label' => $validated['year_label'],
            'title' => $validated['title'],
            'description' => $validated['description'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active' => $request->boolean('is_active', true),
            'image' => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Data sejarah berhasil ditambahkan.');
    }

    /**
     * Perbarui data sejarah
     */
    public function update(Request $request, History $history): RedirectResponse
    {
        $validated = $request->validate([
            'year_label' => ['required', 'string', 'max:50'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $imagePath = $history->image;

        if ($request->hasFile('image')) {
            if ($imagePath && Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = $request->file('image')->store('histories', 'public');
        }

        $history->update([
            'year_label' => $validated['year_label'],
            'title' => $validated['title'],
            'description' => $validated['description'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active' => $request->boolean('is_active', true),
            'image' => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Data sejarah berhasil diperbarui.');
    }

    /**
     * Hapus data sejarah
     */
    public function destroy(History $history): RedirectResponse
    {
        if ($history->image && Storage::disk('public')->exists($history->image)) {
            Storage::disk('public')->delete($history->image);
        }

        $history->delete();

        return redirect()->back()->with('success', 'Data sejarah berhasil dihapus.');
    }
}