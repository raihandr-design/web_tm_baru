import React, { FormEvent, useEffect, useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface HistoryItem {
    id: number;
    year_label: string;
    title: string;
    description: string;
    image?: string | null;
    sort_order: number;
    is_active: boolean;
}

interface PageProps {
    histories?: HistoryItem[];
    flash?: {
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
}

const ITEMS_PER_PAGE = 5;

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    return `/storage/${path.replace(/^public\//, '')}`;
}

export default function AdminSejarahIndex() {
    const { histories = [], flash } = usePage<PageProps>().props;

    const [editingItem, setEditingItem] = useState<HistoryItem | null>(null);
    const [yearLabel, setYearLabel] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [sortOrder, setSortOrder] = useState<number>(0);
    const [isActive, setIsActive] = useState<boolean>(true);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [processing, setProcessing] = useState(false);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const totalPages = Math.max(1, Math.ceil(histories.length / ITEMS_PER_PAGE));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedHistories = histories.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const resetForm = () => {
        setEditingItem(null);
        setYearLabel('');
        setTitle('');
        setDescription('');
        setSortOrder(histories.length + 1);
        setIsActive(true);
        setImageFile(null);
    };

    const startEdit = (item: HistoryItem) => {
        setEditingItem(item);
        setYearLabel(item.year_label);
        setTitle(item.title);
        setDescription(item.description);
        setSortOrder(item.sort_order ?? 0);
        setIsActive(Boolean(item.is_active));
        setImageFile(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        const formData = new FormData();
        formData.append('year_label', yearLabel);
        formData.append('title', title);
        formData.append('description', description);
        formData.append('sort_order', String(sortOrder));
        formData.append('is_active', isActive ? '1' : '0');
        if (imageFile) {
            formData.append('image', imageFile);
        }

        if (editingItem) {
            router.post(`/admin/sejarah/${editingItem.id}`, formData, {
                forceFormData: true,
                onSuccess: () => resetForm(),
                onFinish: () => setProcessing(false),
            });
        } else {
            router.post('/admin/sejarah', formData, {
                forceFormData: true,
                onSuccess: () => resetForm(),
                onFinish: () => setProcessing(false),
            });
        }
    };

    const handleDelete = (item: HistoryItem) => {
        if (!window.confirm(`Hapus riwayat sejarah "${item.title}"?`)) return;

        router.delete(`/admin/sejarah/${item.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout title="Kelola Sejarah">
            <Head title="Kelola Sejarah | Admin S1 Teknik Perminyakan" />

            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold text-[#283618]">
                            Kelola Sejarah Program Studi
                        </h1>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Atur linimasa tahun, peristiwa penting, urutan tampil, dan dokumentasi foto.
                        </p>
                    </div>
                    {editingItem && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="text-xs font-bold px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
                        >
                            + Tambah Data Baru
                        </button>
                    )}
                </div>

                {flash?.success && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-4 py-3 rounded-xl">
                        {flash.success}
                    </div>
                )}

                {/* Form Tambah / Edit */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
                >
                    <h2 className="text-base font-extrabold text-[#283618]">
                        {editingItem ? `Edit Sejarah: ${editingItem.title}` : 'Tambah Catatan Sejarah'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Tahun / Periode *
                            </label>
                            <input
                                type="text"
                                required
                                value={yearLabel}
                                onChange={(e) => setYearLabel(e.target.value)}
                                placeholder="Contoh: 2012 atau 2018 - 2022"
                                className="w-full rounded-xl border-slate-300 text-sm focus:border-[#283618] focus:ring-[#283618]"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Judul Peristiwa *
                            </label>
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Contoh: Pendirian Program Studi S1 Teknik Perminyakan"
                                className="w-full rounded-xl border-slate-300 text-sm focus:border-[#283618] focus:ring-[#283618]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                            Deskripsi Lengkap *
                        </label>
                        <textarea
                            rows={4}
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Tuliskan ringkasan sejarah, pencapaian, atau tonggak penting..."
                            className="w-full rounded-xl border-slate-300 text-sm focus:border-[#283618] focus:ring-[#283618]"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Urutan Tampil
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={sortOrder}
                                onChange={(e) => setSortOrder(Number(e.target.value))}
                                className="w-full rounded-xl border-slate-300 text-sm focus:border-[#283618] focus:ring-[#283618]"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Foto Dokumentasi (Opsional)
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                                className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#283618] file:text-amber-400 hover:file:bg-[#3a4f23]"
                            />
                        </div>

                        <div className="pt-4 md:pt-5">
                            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isActive}
                                    onChange={(e) => setIsActive(e.target.checked)}
                                    className="rounded border-slate-300 text-[#283618] focus:ring-[#283618]"
                                />
                                <span>Tampilkan di halaman publik</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-[#283618] hover:bg-[#3a4f23] disabled:opacity-50 text-amber-400 font-extrabold text-xs px-5 py-2.5 rounded-xl transition"
                        >
                            {processing
                                ? 'Menyimpan...'
                                : editingItem
                                ? 'Simpan Perubahan'
                                : 'Simpan Sejarah'}
                        </button>
                        {editingItem && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl transition"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                </form>

                {/* Daftar Data Sejarah */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                        <h2 className="text-sm font-extrabold text-[#283618]">
                            Daftar Linimasa Sejarah ({histories.length})
                        </h2>
                        <span className="text-xs text-slate-500">
                            Halaman {currentPage} dari {totalPages}
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
                                    <th className="py-3 px-4">Urutan</th>
                                    <th className="py-3 px-4">Foto</th>
                                    <th className="py-3 px-4">Tahun</th>
                                    <th className="py-3 px-4">Judul &amp; Ringkasan</th>
                                    <th className="py-3 px-4">Status</th>
                                    <th className="py-3 px-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs">
                                {histories.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="py-8 px-4 text-center text-slate-500">
                                            Belum ada data sejarah. Tambahkan melalui form di atas.
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedHistories.map((item) => {
                                        const thumb = resolveStorageUrl(item.image);

                                        return (
                                            <tr key={item.id} className="hover:bg-slate-50/70 align-top">
                                                <td className="py-3.5 px-4 font-bold text-slate-700">
                                                    {item.sort_order}
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    {thumb ? (
                                                        <img
                                                            src={thumb}
                                                            alt={item.title}
                                                            className="w-16 h-12 object-cover rounded-lg border border-slate-200"
                                                        />
                                                    ) : (
                                                        <span className="inline-block bg-slate-100 text-slate-400 text-[10px] font-bold px-2 py-1 rounded">
                                                            Tanpa Foto
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-3.5 px-4 font-extrabold text-[#283618] whitespace-nowrap">
                                                    {item.year_label}
                                                </td>
                                                <td className="py-3.5 px-4 max-w-md">
                                                    <p className="font-extrabold text-[#283618] text-sm">
                                                        {item.title}
                                                    </p>
                                                    <p className="text-slate-600 mt-1 line-clamp-2">
                                                        {item.description}
                                                    </p>
                                                </td>
                                                <td className="py-3.5 px-4 whitespace-nowrap">
                                                    {item.is_active ? (
                                                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                                                            Aktif
                                                        </span>
                                                    ) : (
                                                        <span className="bg-slate-100 text-slate-600 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                                                            Draft
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(item)}
                                                        className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-3 py-1.5 rounded-lg transition"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(item)}
                                                        className="bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold px-3 py-1.5 rounded-lg transition"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Kontrol Pagination */}
                    {histories.length > 0 && (
                        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-xs text-slate-600">
                                Menampilkan{' '}
                                <span className="font-bold text-[#283618]">
                                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, histories.length)}
                                </span>{' '}
                                dari <span className="font-bold text-[#283618]">{histories.length}</span> catatan sejarah
                            </p>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                    className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
                                >
                                    ← Prev
                                </button>

                                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                                    <button
                                        key={pageNum}
                                        type="button"
                                        onClick={() => setCurrentPage(pageNum)}
                                        className={`w-8 h-8 rounded-lg text-xs font-extrabold transition ${
                                            currentPage === pageNum
                                                ? 'bg-[#283618] text-amber-400'
                                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                                    className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}