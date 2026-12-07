<?php

namespace App\Http\Controllers;

use App\Models\HmtmProgram;
use App\Models\Laboratory;
use App\Models\MediaGallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    /**
     * Mapping tipe model yang diizinkan agar aman dari manipulasi input.
     */
    private function resolveModel(string $type, int $id)
    {
        return match ($type) {
            'program'    => HmtmProgram::findOrFail($id),
            'laboratory' => Laboratory::findOrFail($id),
            default      => abort(404, 'Tipe galeri tidak valid.'),
        };
    }

    /**
     * Upload banyak foto sekaligus ke sebuah kegiatan atau laboratorium.
     */
    public function store(Request $request, string $type, int $id)
    {
        $model = $this->resolveModel($type, $id);

        $request->validate([
            'photos'    => 'required|array|min:1|max:10',
            'photos.*'  => 'image|mimes:jpg,jpeg,png,webp|max:3072', // maks 3MB per foto
            'captions'  => 'nullable|array',
            'captions.*'=> 'nullable|string|max:255',
        ]);

        $hasCover = $model->galleries()->where('is_cover', true)->exists();
        $lastOrder = $model->galleries()->max('order') ?? 0;

        foreach ($request->file('photos') as $index => $file) {
            $path = $file->store("galleries/{$type}/{$id}", 'public');
            $lastOrder++;

            $model->galleries()->create([
                'file_path' => $path,
                'caption'   => $request->input("captions.{$index}"),
                // Otomatis jadikan foto pertama sebagai cover jika belum ada cover
                'is_cover'  => ! $hasCover && $index === 0,
                'order'     => $lastOrder,
            ]);
        }

        return back()->with('success', count($request->file('photos')) . ' foto berhasil diunggah.');
    }

    /**
     * Jadikan salah satu foto sebagai sampul utama.
     */
    public function setCover(MediaGallery $gallery)
    {
        // Reset cover lama milik induk yang sama
        MediaGallery::where('imageable_type', $gallery->imageable_type)
            ->where('imageable_id', $gallery->imageable_id)
            ->update(['is_cover' => false]);

        $gallery->update(['is_cover' => true]);

        return back()->with('success', 'Foto sampul berhasil diperbarui.');
    }

    /**
     * Hapus satu foto dari database dan storage.
     */
    public function destroy(MediaGallery $gallery)
    {
        if ($gallery->file_path && Storage::disk('public')->exists($gallery->file_path)) {
            Storage::disk('public')->delete($gallery->file_path);
        }

        $gallery->delete();

        return back()->with('success', 'Foto berhasil dihapus.');
    }
}