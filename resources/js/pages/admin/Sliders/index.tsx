import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface SliderItem {
    id: number;
    title: string;
    subtitle?: string | null;
    image_path?: string | null;
    image?: string | null;
    button_text?: string | null;
    button_url?: string | null;
    sort_order?: number | null;
    order?: number | null;
    is_active?: boolean | number | string | null;
}

interface Props {
    auth?: { user?: { name: string; email: string } | null };
    sliders?: SliderItem[];
}

function isActiveValue(val: SliderItem['is_active']): boolean {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return val === 1;
    if (typeof val === 'string') {
        const clean = val.trim().toLowerCase();
        return clean === '1' || clean === 'true' || clean === 'active';
    }
    return false;
}

function resolveImg(path?: string | null): string | null {
    if (!path) return null;
    const trimmed = path.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/')) {
        return trimmed;
    }
    const cleaned = trimmed.replace(/^public\//, '').replace(/^storage\//, '');
    return `/storage/${cleaned}`;
}

function getSlideImage(slide?: SliderItem | null): string | null {
    if (!slide) return null;
    return resolveImg(slide.image_path || slide.image || null);
}

export default function AdminSlidersIndex({ auth, sliders = [] }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [togglingId, setTogglingId] = useState<number | null>(null);

    const form = useForm({
        _method: 'POST' as 'POST' | 'PUT',
        title: '',
        subtitle: '',
        button_text: '',
        button_url: '',
        sort_order: 0,
        is_active: true,
        image: null as File | null,
    });

    const resetForm = () => {
        setEditingId(null);
        setPreviewUrl(null);
        form.reset();
        form.setData({
            _method: 'POST',
            title: '',
            subtitle: '',
            button_text: '',
            button_url: '',
            sort_order: 0,
            is_active: true,
            image: null,
        });
    };

    const handleEdit = (slide: SliderItem) => {
        setEditingId(slide.id);
        setPreviewUrl(getSlideImage(slide));
        form.setData({
            _method: 'PUT',
            title: slide.title || '',
            subtitle: slide.subtitle || '',
            button_text: slide.button_text || '',
            button_url: slide.button_url || '',
            sort_order: Number(slide.sort_order ?? slide.order ?? 0),
            is_active: isActiveValue(slide.is_active),
            image: null,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/sliders/${editingId}` : '/admin/sliders';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => resetForm(),
        });
    };

    const handleToggleStatus = (slide: SliderItem) => {
        const nextStatus = !isActiveValue(slide.is_active);
        setTogglingId(slide.id);

        router.post(
            `/admin/sliders/${slide.id}`,
            {
                _method: 'PUT',
                title: slide.title || '',
                subtitle: slide.subtitle || '',
                button_text: slide.button_text || '',
                button_url: slide.button_url || '',
                sort_order: Number(slide.sort_order ?? slide.order ?? 0),
                is_active: nextStatus ? '1' : '0',
            },
            {
                forceFormData: true,
                preserveScroll: true,
                onFinish: () => setTogglingId(null),
            },
        );
    };

    const handleDelete = (slide: SliderItem) => {
        if (!window.confirm(`Hapus slide "${slide.title}"?`)) return;

        router.delete(`/admin/sliders/${slide.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (editingId === slide.id) resetForm();
            },
        });
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none';

    return (
        <AdminLayout auth={auth}>
            <Head title="Admin - Slider Beranda" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#0b2545]">
                        Kelola Slider Hero Beranda
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Kelola gambar slider, urutan tampil, dan status aktif yang tampil di halaman beranda.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-extrabold text-[#0b2545]">
                                {editingId ? `Edit Slide #${editingId}` : 'Tambah Slide'}
                            </h2>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="text-xs font-bold text-slate-500 hover:underline"
                                >
                                    Batal Edit
                                </button>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Judul Slide
                            </label>
                            <input
                                type="text"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                className={inputClass}
                                required
                            />
                            {form.errors.title && (
                                <p className="text-xs text-red-600 mt-1">{form.errors.title}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Subjudul / Deskripsi Singkat
                            </label>
                            <textarea
                                rows={2}
                                value={form.data.subtitle}
                                onChange={(e) => form.setData('subtitle', e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Teks Tombol
                                </label>
                                <input
                                    type="text"
                                    value={form.data.button_text}
                                    onChange={(e) => form.setData('button_text', e.target.value)}
                                    placeholder="Jelajahi"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Urutan Tampil
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={form.data.sort_order}
                                    onChange={(e) =>
                                        form.setData('sort_order', parseInt(e.target.value || '0', 10))
                                    }
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Link Tombol (URL / Path)
                            </label>
                            <input
                                type="text"
                                value={form.data.button_url}
                                onChange={(e) => form.setData('button_url', e.target.value)}
                                placeholder="/profil atau /laboratorium"
                                className={inputClass}
                            />
                        </div>

                        <label className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={form.data.is_active}
                                onChange={(e) => form.setData('is_active', e.target.checked)}
                                className="w-4 h-4 rounded border-slate-300 text-[#0b2545]"
                            />
                            <span className="text-xs font-bold text-slate-800">
                                Aktif (Tampil di Beranda)
                            </span>
                        </label>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Gambar Slider (JPG/PNG/WEBP, Maks 5MB)
                            </label>
                            {previewUrl && (
                                <img
                                    src={previewUrl}
                                    alt="Preview Slider"
                                    className="w-full h-36 rounded-xl object-cover border border-slate-200 mb-2"
                                />
                            )}
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                required={!editingId}
                                onChange={(e) => {
                                    const file = e.target.files?.[0] || null;
                                    form.setData('image', file);
                                    if (file) setPreviewUrl(URL.createObjectURL(file));
                                }}
                                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0b2545] file:text-white"
                            />
                            {form.errors.image && (
                                <p className="text-xs text-red-600 mt-1">{form.errors.image}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="bg-[#0b2545] hover:bg-amber-500 hover:text-[#0b2545] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition"
                        >
                            {editingId ? 'Simpan Perubahan' : '+ Tambah Slide'}
                        </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                        {sliders.map((slide) => {
                            const thumbUrl = getSlideImage(slide);
                            const active = isActiveValue(slide.is_active);
                            const isToggling = togglingId === slide.id;

                            return (
                                <div
                                    key={slide.id}
                                    className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between gap-4"
                                >
                                    <div className="flex items-start gap-4">
                                        {thumbUrl ? (
                                            <img
                                                src={thumbUrl}
                                                alt={slide.title}
                                                className="w-24 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                                            />
                                        ) : (
                                            <div className="w-24 h-20 rounded-xl bg-slate-100 text-slate-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                                                No Foto
                                            </div>
                                        )}

                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="inline-block bg-slate-100 text-slate-700 text-[11px] font-bold px-2 py-0.5 rounded">
                                                    Urutan #{slide.sort_order ?? slide.order ?? 0}
                                                </span>
                                                <button
                                                    type="button"
                                                    disabled={isToggling}
                                                    onClick={() => handleToggleStatus(slide)}
                                                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full transition cursor-pointer ${
                                                        active
                                                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                                            : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                                                    }`}
                                                >
                                                    {isToggling
                                                        ? 'Menyimpan...'
                                                        : active
                                                          ? 'Aktif'
                                                          : 'Nonaktif'}
                                                </button>
                                            </div>

                                            <h3 className="text-base font-extrabold text-[#0b2545] mt-1.5">
                                                {slide.title}
                                            </h3>
                                            {slide.subtitle && (
                                                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                                                    {slide.subtitle}
                                                </p>
                                            )}
                                            {slide.button_text && (
                                                <p className="text-[11px] font-semibold text-amber-700 mt-1">
                                                    Tombol: {slide.button_text} ({slide.button_url || '-'})
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-2 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(slide)}
                                            className="text-xs font-bold text-[#0b2545] hover:underline"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(slide)}
                                            className="text-xs font-bold text-red-600 hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}