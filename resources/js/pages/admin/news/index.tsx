import React, { useMemo, useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface NewsItem {
    id: number;
    title: string;
    category: string;
    published_at?: string | null;
    content: string;
    image?: string | null;
}

interface Props {
    auth?: { user?: { name: string; email: string } | null };
    newsList?: NewsItem[];
}

function resolveImg(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

const ITEMS_PER_PAGE = 6;

export default function AdminNewsIndex({ auth, newsList = [] }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const form = useForm({
        _method: 'POST' as 'POST' | 'PUT',
        title: '',
        category: 'Berita Akademik',
        published_at: new Date().toISOString().slice(0, 10),
        content: '',
        image: null as File | null,
    });

    // Kalkulasi pagination
    const totalPages = Math.max(1, Math.ceil(newsList.length / ITEMS_PER_PAGE));
    const safeCurrentPage = Math.min(currentPage, totalPages);

    const paginatedNews = useMemo(() => {
        const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
        return newsList.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [newsList, safeCurrentPage]);

    const pageNumbers = useMemo(() => {
        const pages: (number | string)[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);
            if (safeCurrentPage > 3) pages.push('...');
            const start = Math.max(2, safeCurrentPage - 1);
            const end = Math.min(totalPages - 1, safeCurrentPage + 1);
            for (let i = start; i <= end; i++) pages.push(i);
            if (safeCurrentPage < totalPages - 2) pages.push('...');
            pages.push(totalPages);
        }
        return pages;
    }, [totalPages, safeCurrentPage]);

    const startItemNumber = newsList.length === 0 ? 0 : (safeCurrentPage - 1) * ITEMS_PER_PAGE + 1;
    const endItemNumber = Math.min(safeCurrentPage * ITEMS_PER_PAGE, newsList.length);

    const handleEdit = (item: NewsItem) => {
        setEditingId(item.id);
        setPreviewUrl(resolveImg(item.image));
        form.setData({
            _method: 'PUT',
            title: item.title,
            category: item.category,
            published_at: item.published_at ? item.published_at.slice(0, 10) : '',
            content: item.content,
            image: null,
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setPreviewUrl(null);
        form.reset();
        form.setData('_method', 'POST');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/berita/${editingId}` : '/admin/berita';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                resetForm();
                if (!editingId) {
                    setCurrentPage(1);
                }
            },
        });
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none';

    return (
        <AdminLayout auth={auth}>
            <Head title="Admin - Berita & Agenda" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#0b2545]">
                        Kelola Berita, Pengumuman & Agenda
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Unggah foto sampul dan publikasikan informasi terbaru program studi.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-extrabold text-[#0b2545]">
                                {editingId ? 'Edit Berita' : 'Tambah Berita Baru'}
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
                                Judul Berita
                            </label>
                            <input
                                type="text"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Kategori
                                </label>
                                <input
                                    type="text"
                                    value={form.data.category}
                                    onChange={(e) => form.setData('category', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Tanggal Publikasi
                                </label>
                                <input
                                    type="date"
                                    value={form.data.published_at}
                                    onChange={(e) => form.setData('published_at', e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Isi Berita
                            </label>
                            <textarea
                                rows={5}
                                value={form.data.content}
                                onChange={(e) => form.setData('content', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Foto Sampul Berita (JPG/PNG/WEBP, Maks 4MB)
                            </label>
                            {previewUrl && (
                                <img
                                    src={previewUrl}
                                    alt="Preview Sampul"
                                    className="w-full h-36 rounded-xl object-cover border border-slate-200 mb-2"
                                />
                            )}
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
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
                            {editingId ? 'Simpan Perubahan' : '+ Publikasikan Berita'}
                        </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                        {paginatedNews.length === 0 ? (
                            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                                Belum ada berita yang dipublikasikan.
                            </div>
                        ) : (
                            paginatedNews.map((item) => {
                                const coverUrl = resolveImg(item.image);
                                return (
                                    <div
                                        key={item.id}
                                        className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between gap-4"
                                    >
                                        <div className="flex items-start gap-4">
                                            {coverUrl ? (
                                                <img
                                                    src={coverUrl}
                                                    alt={item.title}
                                                    className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                                                />
                                            ) : (
                                                <div className="w-20 h-20 rounded-xl bg-slate-100 text-slate-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                                                    No Foto
                                                </div>
                                            )}
                                            <div>
                                                <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                                                    {item.category}
                                                </span>
                                                <h3 className="text-base font-extrabold text-[#0b2545] mt-1">
                                                    {item.title}
                                                </h3>
                                                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                                                    {item.content}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(item)}
                                                className="text-xs font-bold text-[#0b2545] hover:underline"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.delete(`/admin/berita/${item.id}`, {
                                                        preserveScroll: true,
                                                    })
                                                }
                                                className="text-xs font-bold text-red-600 hover:underline"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        )}

                        {/* Navigasi Halaman (Pagination) */}
                        {newsList.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                                <p className="text-slate-500">
                                    Menampilkan{' '}
                                    <span className="font-bold text-slate-700">{startItemNumber}</span>
                                    {' - '}
                                    <span className="font-bold text-slate-700">{endItemNumber}</span>
                                    {' dari '}
                                    <span className="font-bold text-slate-700">{newsList.length}</span>
                                    {' berita'}
                                </p>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        disabled={safeCurrentPage === 1}
                                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                    >
                                        Sebelumnya
                                    </button>

                                    {pageNumbers.map((pageNum, idx) =>
                                        typeof pageNum === 'string' ? (
                                            <span key={`ellipsis-${idx}`} className="px-2 text-slate-400">
                                                {pageNum}
                                            </span>
                                        ) : (
                                            <button
                                                key={pageNum}
                                                type="button"
                                                onClick={() => setCurrentPage(pageNum)}
                                                className={`min-w-[32px] px-2.5 py-1.5 rounded-lg font-extrabold transition cursor-pointer ${
                                                    safeCurrentPage === pageNum
                                                        ? 'bg-[#0b2545] text-amber-300'
                                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        )
                                    )}

                                    <button
                                        type="button"
                                        disabled={safeCurrentPage === totalPages}
                                        onClick={() =>
                                            setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                                        }
                                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                    >
                                        Berikutnya
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}