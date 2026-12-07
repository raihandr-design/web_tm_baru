<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StudentOrganization;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class StudentOrganizationController extends Controller
{
    /**
     * Halaman Publik: Daftar Organisasi Kemahasiswaan
     */
    public function publicIndex(): Response
    {
        $organizations = StudentOrganization::query()
            ->where('is_active', true)
            ->orderByDesc('period')
            ->orderBy('id')
            ->get();

        return Inertia::render('organisasi/index', [
            'organizations' => $organizations,
        ]);
    }

    /**
     * Halaman Publik: Detail Organisasi (mendukung ?id=... dan /organisasi/{slug})
     */
    public function publicShow(Request $request, string $slug): Response
    {
        $query = StudentOrganization::query()->where('is_active', true);

        if ($request->filled('id')) {
            $organization = (clone $query)
                ->where('id', (int) $request->query('id'))
                ->firstOrFail();
        } else {
            $organization = (clone $query)
                ->where(function ($q) use ($slug) {
                    $q->where('slug', $slug);
                    if (ctype_digit($slug)) {
                        $q->orWhere('id', (int) $slug);
                    }
                })
                ->orderByDesc('period')
                ->orderByDesc('id')
                ->firstOrFail();
        }

        $otherPeriods = StudentOrganization::query()
            ->where('is_active', true)
            ->where('slug', $organization->slug)
            ->where('id', '!=', $organization->id)
            ->orderByDesc('period')
            ->get();

        $relatedOrganizations = StudentOrganization::query()
            ->where('is_active', true)
            ->where('id', '!=', $organization->id)
            ->orderByDesc('period')
            ->orderBy('id')
            ->get()
            ->unique('slug')
            ->values();

        return Inertia::render('organisasi/show', [
            'organization'         => $organization,
            'otherPeriods'         => $otherPeriods,
            'relatedOrganizations' => $relatedOrganizations,
        ]);
    }

    /**
     * Halaman Admin: Manajemen Organisasi
     */
    public function index(): Response
    {
        $organizations = StudentOrganization::query()
            ->orderByDesc('is_active')
            ->orderBy('id')
            ->get();

        return Inertia::render('admin/organisasi/index', [
            'organizations' => $organizations,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validatePayload($request);

        $validated['slug'] = $this->normalizePlainSlug(
            $validated['slug'] ?? null,
            $validated['short_name'] ?? $validated['name']
        );
        $validated['divisions'] = $this->parseLines($request->input('divisions'));
        $validated['programs'] = $this->parseLines($request->input('programs'));
        $validated['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('logo')) {
            $validated['logo_path'] = $request->file('logo')->store('organizations/logos', 'public');
        }

        if ($request->hasFile('banner')) {
            $validated['banner_path'] = $request->file('banner')->store('organizations/banners', 'public');
        }

        StudentOrganization::create($validated);

        return redirect()
            ->back()
            ->with('success', 'Data organisasi berhasil ditambahkan.');
    }

    public function update(Request $request, StudentOrganization $organisasi): RedirectResponse
    {
        $validated = $this->validatePayload($request);

        $validated['slug'] = $this->normalizePlainSlug(
            $validated['slug'] ?? $organisasi->slug,
            $validated['short_name'] ?? $validated['name']
        );
        $validated['divisions'] = $this->parseLines($request->input('divisions'));
        $validated['programs'] = $this->parseLines($request->input('programs'));
        $validated['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('logo')) {
            if ($organisasi->logo_path) {
                Storage::disk('public')->delete($organisasi->logo_path);
            }
            $validated['logo_path'] = $request->file('logo')->store('organizations/logos', 'public');
        }

        if ($request->hasFile('banner')) {
            if ($organisasi->banner_path) {
                Storage::disk('public')->delete($organisasi->banner_path);
            }
            $validated['banner_path'] = $request->file('banner')->store('organizations/banners', 'public');
        }

        $organisasi->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Data organisasi berhasil diperbarui.');
    }

    public function destroy(StudentOrganization $organisasi): RedirectResponse
    {
        if ($organisasi->logo_path) {
            Storage::disk('public')->delete($organisasi->logo_path);
        }

        if ($organisasi->banner_path) {
            Storage::disk('public')->delete($organisasi->banner_path);
        }

        $organisasi->delete();

        return redirect()
            ->back()
            ->with('success', 'Data organisasi berhasil dihapus.');
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'name'             => ['required', 'string', 'max:255'],
            'short_name'       => ['nullable', 'string', 'max:100'],
            'slug'             => ['nullable', 'string', 'max:255'],
            'period'           => ['nullable', 'string', 'max:50'],
            'cabinet_name'     => ['nullable', 'string', 'max:150'],
            'leader_name'      => ['nullable', 'string', 'max:150'],
            'leader_role'      => ['nullable', 'string', 'max:150'],
            'tagline'          => ['nullable', 'string', 'max:255'],
            'description'      => ['required', 'string'],
            'vision'           => ['nullable', 'string'],
            'mission'          => ['nullable', 'string'],
            'divisions'        => ['nullable', 'string'],
            'programs'         => ['nullable', 'string'],
            'contact_email'    => ['nullable', 'email', 'max:150'],
            'instagram_handle' => ['nullable', 'string', 'max:100'],
            'is_active'        => ['nullable', 'boolean'],
            'logo'             => ['nullable', 'image', 'max:2048'],
            'banner'           => ['nullable', 'image', 'max:4096'],
        ]);
    }

    private function normalizePlainSlug(?string $value, string $fallback = ''): string
    {
        $source = trim((string) ($value ?: $fallback));
        $slug = Str::slug($source);

        return $slug !== '' ? $slug : Str::slug((string) Str::uuid());
    }

    private function parseLines(?string $raw): array
    {
        if ($raw === null || trim($raw) === '') {
            return [];
        }

        $lines = preg_split('/\r\n|\r|\n/', $raw) ?: [];

        return array_values(
            array_filter(
                array_map('trim', $lines),
                static fn (string $line): bool => $line !== ''
            )
        );
    }
}