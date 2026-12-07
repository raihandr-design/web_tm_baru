<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Alumni;
use App\Models\OrganizationStructure;
use App\Models\ProdiProfile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProfileContentController extends Controller
{
 public function index(string $tab = 'visi-misi'): Response
{
    $profile = ProdiProfile::first() ?? new ProdiProfile([
        'vision' => '',
        'missions' => '',
        'accreditation_status' => 'Terakreditasi Baik Sekali',
        'accreditation_note' => '',
    ]);

    return Inertia::render('admin/profile/index', [
        'initialTab' => $tab,
        'profile' => $profile,
        'structures' => OrganizationStructure::orderBy('order')->orderBy('id')->get(),
        'alumni' => Alumni::orderBy('order')->orderBy('id')->get(),
    ]);
}

    public function updateProfile(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'vision' => ['required', 'string'],
            'missions' => ['required', 'string'],
            'accreditation_status' => ['nullable', 'string', 'max:120'],
            'accreditation_note' => ['nullable', 'string'],
        ]);

        $profile = ProdiProfile::first();
        if ($profile) {
            $profile->update($data);
        } else {
            ProdiProfile::create($data);
        }

        return back()->with('success', 'Visi, Misi & Akreditasi berhasil disimpan.');
    }

    public function storeStructure(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'position' => ['required', 'string', 'max:255'],
            'official_name' => ['nullable', 'string', 'max:255'],
            'scope' => ['required', 'string'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        $data['order'] = $data['order'] ?? 1;
        OrganizationStructure::create($data);

        return back()->with('success', 'Jabatan struktur organisasi ditambahkan.');
    }

    public function updateStructure(Request $request, OrganizationStructure $structure): RedirectResponse
    {
        $data = $request->validate([
            'position' => ['required', 'string', 'max:255'],
            'official_name' => ['nullable', 'string', 'max:255'],
            'scope' => ['required', 'string'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        $structure->update($data);

        return back()->with('success', 'Struktur organisasi diperbarui.');
    }

    public function destroyStructure(OrganizationStructure $structure): RedirectResponse
    {
        $structure->delete();

        return back()->with('success', 'Item struktur organisasi dihapus.');
    }

    public function storeAlumni(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'graduation_year' => ['nullable', 'string', 'max:10'],
            'sector' => ['required', 'string', 'max:255'],
            'role_title' => ['required', 'string', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'summary' => ['nullable', 'string'],
            'photo' => ['nullable', 'image', 'max:3072'],
            'order' => ['nullable', 'integer', 'min:1'],
        ]);

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('alumni', 'public');
        }

        $data['order'] = $data['order'] ?? 1;
        Alumni::create($data);

        return back()->with('success', 'Data alumni ditambahkan.');
    }

    public function destroyAlumni(Alumni $alumni): RedirectResponse
    {
        if ($alumni->photo) {
            Storage::disk('public')->delete($alumni->photo);
        }
        $alumni->delete();

        return back()->with('success', 'Data alumni dihapus.');
    }
}