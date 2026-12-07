<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Slider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SliderController extends Controller
{
    public function index(): Response
    {
        $query = Slider::query();

        if (Schema::hasTable('sliders')) {
            if (Schema::hasColumn('sliders', 'sort_order')) {
                $query->orderBy('sort_order');
            } elseif (Schema::hasColumn('sliders', 'order')) {
                $query->orderBy('order');
            }
            $sliders = $query->orderBy('id')->get();
        } else {
            $sliders = collect();
        }

        return Inertia::render('admin/Sliders/index', [
            'sliders' => $sliders,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'button_text' => ['nullable', 'string', 'max:100'],
            'button_url' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $imagePath = $request->file('image')->store('sliders', 'public');

        $payload = [
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'button_text' => $validated['button_text'] ?? null,
            'button_url' => $validated['button_url'] ?? null,
        ];

        if (Schema::hasColumn('sliders', 'is_active')) {
            $payload['is_active'] = $request->has('is_active')
                ? $request->boolean('is_active')
                : true;
        }

        if (Schema::hasColumn('sliders', 'image_path')) {
            $payload['image_path'] = $imagePath;
        }
        if (Schema::hasColumn('sliders', 'image')) {
            $payload['image'] = $imagePath;
        }

        $orderValue = $validated['sort_order'] ?? 0;
        if (Schema::hasColumn('sliders', 'sort_order')) {
            $payload['sort_order'] = $orderValue;
        } elseif (Schema::hasColumn('sliders', 'order')) {
            $payload['order'] = $orderValue;
        }

        Slider::create($payload);

        return redirect()
            ->route('admin.sliders.index')
            ->with('success', 'Slide berhasil ditambahkan.');
    }

    public function update(Request $request, Slider $slider): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'button_text' => ['nullable', 'string', 'max:100'],
            'button_url' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $payload = [
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'button_text' => $validated['button_text'] ?? null,
            'button_url' => $validated['button_url'] ?? null,
        ];

        if (Schema::hasColumn('sliders', 'is_active')) {
            $payload['is_active'] = $request->has('is_active')
                ? $request->boolean('is_active')
                : false;
        }

        if (Schema::hasColumn('sliders', 'sort_order')) {
            $payload['sort_order'] = $validated['sort_order'] ?? ($slider->sort_order ?? 0);
        } elseif (Schema::hasColumn('sliders', 'order')) {
            $payload['order'] = $validated['sort_order'] ?? ($slider->order ?? 0);
        }

        if ($request->hasFile('image')) {
            $this->deleteOldImage($slider->image_path ?? $slider->image ?? null);

            $newPath = $request->file('image')->store('sliders', 'public');
            if (Schema::hasColumn('sliders', 'image_path')) {
                $payload['image_path'] = $newPath;
            }
            if (Schema::hasColumn('sliders', 'image')) {
                $payload['image'] = $newPath;
            }
        }

        $slider->update($payload);

        return redirect()
            ->route('admin.sliders.index')
            ->with('success', 'Slide berhasil diperbarui.');
    }

    public function destroy(Slider $slider): RedirectResponse
    {
        $this->deleteOldImage($slider->image_path ?? $slider->image ?? null);
        $slider->delete();

        return redirect()
            ->route('admin.sliders.index')
            ->with('success', 'Slide berhasil dihapus.');
    }

    private function deleteOldImage(?string $oldPath): void
    {
        if (! $oldPath) {
            return;
        }

        $cleanPath = ltrim(
            (string) preg_replace('/^(public\/|storage\/)/', '', trim($oldPath)),
            '/'
        );

        if ($cleanPath !== '' && Storage::disk('public')->exists($cleanPath)) {
            Storage::disk('public')->delete($cleanPath);
        }
    }
}