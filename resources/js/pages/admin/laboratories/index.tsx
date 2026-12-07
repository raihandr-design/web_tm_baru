import React, { useEffect, useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface LabItem {
    id: number;
    name: string;
    code?: string | null;
    description: string;
    head_of_lab?: string | null;
    equipment?: string | null;
    modules?: string | null;
    safety_notes?: string | null;
    image?: string | null;
}

interface Props {
    auth?: { user?: { name: string; email: string } | null };
    laboratories?: LabItem[];
}

const ITEMS_PER_PAGE = 5;

function resolveImg(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export default function AdminLaboratoriesIndex({ auth, laboratories = [] }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const form = useForm({
        _method: 'POST' as 'POST' | 'PUT',
        name: '',
        code: '',
        head_of_lab: '',
        description: '',
        equipment: '',
        modules: '',
        safety_notes: '',
        image: null as File | null,
    });

    const handleEdit = (lab: LabItem) => {
        setEditingId(lab.id);
        setPreviewUrl(resolveImg(lab.image));
        form.setData({
            _method: 'PUT',
            name: lab.name,
            code: lab.code || '',
            head_of_lab: lab.head_of_lab || '',
            description: lab.description,
            equipment: lab.equipment || '',
            modules: lab.modules || '',
            safety_notes: lab.safety_notes || '',
            image: null,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setEditingId(null);
        setPreviewUrl(null);
        form.reset();
        form.setData('_method', 'POST');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/laboratorium/${editingId}` : '/admin/laboratorium';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => resetForm(),
        });
    };

    const totalPages = Math.max(1, Math.ceil(laboratories.length / ITEMS_PER_PAGE));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedLabs = laboratories.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#283618] focus:outline-none';

    return (
        <AdminLayout auth={auth} title="Kelola Laboratorium">
            <Head title="Admin - Laboratorium" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#283618]">
                        Kelola Laboratorium &amp; Modul Praktikum
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Kelola foto fasilitas laboratorium, penanggung jawab, alat utama, dan modul praktikum.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-extrabold text-[#283618]">
                                {editingId ? 'Edit Laboratorium' : 'Tambah Laboratorium'}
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

                        <div className="grid grid-cols-3 gap-3">
                            <div className="col-span-2">
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Nama Laboratorium
                                </label>
                                <input
                                    type="text"
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Kode Lab
                                </label>
                                <input
                                    type="text"
                                    value={form.data.code}
                                    onChange={(e) => form.setData('code', e.target.value)}
                                    placeholder="LAB-RES"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Penanggung Jawab / Kepala Lab
                            </label>
                            <input
                                type="text"
                                value={form.data.head_of_lab}
                                onChange={(e) => form.setData('head_of_lab', e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Deskripsi Laboratorium
                            </label>
                            <textarea
                                rows={3}
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Daftar Modul Praktikum (1 modul per baris)
                            </label>
                            <textarea
                                rows={3}
                                value={form.data.modules}
                                onChange={(e) => form.setData('modules', e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Peralatan Utama (1 alat per baris)
                            </label>
                            <textarea
                                rows={2}
                                value={form.data.equipment}
                                onChange={(e) => form.setData('equipment', e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Catatan Keselamatan Kerja (K3 / HSE)
                            </label>
                            <input
                                type="text"
                                value={form.data.safety_notes}
                                onChange={(e) => form.setData('safety_notes', e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Foto Fasilitas Laboratorium (JPG/PNG/WEBP, Maks 4MB)
                            </label>
                            {previewUrl && (
                                <img
                                    src={previewUrl}
                                    alt="Preview Lab"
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
                                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#283618] file:text-amber-400"
                            />
                            {form.errors.image && (
                                <p className="text-xs text-red-600 mt-1">{form.errors.image}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-bold text-xs px-5 py-2.5 rounded-xl transition"
                        >
                            {editingId ? 'Simpan Perubahan' : '+ Tambah Laboratorium'}
                        </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center justify-between shadow-sm">
                            <span className="text-xs font-extrabold text-[#283618]">
                                Total {laboratories.length} Laboratorium
                            </span>
                            <span className="text-xs text-slate-500">
                                Halaman {currentPage} dari {totalPages}
                            </span>
                        </div>

                        {laboratories.length === 0 ? (
                            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
                                <p className="text-sm font-bold text-[#283618]">
                                    Belum ada data laboratorium.
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                    Tambahkan laboratorium baru menggunakan formulir di sebelah kiri.
                                </p>
                            </div>
                        ) : (
                            <>
                                {paginatedLabs.map((lab) => {
                                    const thumbUrl = resolveImg(lab.image);
                                    return (
                                        <div
                                            key={lab.id}
                                            className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between gap-4 shadow-sm"
                                        >
                                            <div className="flex items-start gap-4">
                                                {thumbUrl ? (
                                                    <img
                                                        src={thumbUrl}
                                                        alt={lab.name}
                                                        className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-20 h-20 rounded-xl bg-slate-100 text-slate-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                                                        No Foto
                                                    </div>
                                                )}
                                                <div>
                                                    {lab.code && (
                                                        <span className="inline-block bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded">
                                                            {lab.code}
                                                        </span>
                                                    )}
                                                    <h3 className="text-base font-extrabold text-[#283618] mt-1">
                                                        {lab.name}
                                                    </h3>
                                                    {lab.head_of_lab && (
                                                        <p className="text-xs font-semibold text-slate-500">
                                                            PJ Lab: {lab.head_of_lab}
                                                        </p>
                                                    )}
                                                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                                                        {lab.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(lab)}
                                                    className="text-xs font-bold text-[#283618] hover:underline"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        router.delete(`/admin/laboratorium/${lab.id}`, {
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
                                })}

                                {/* Kontrol Pagination */}
                                <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                                    <p className="text-xs text-slate-600">
                                        Menampilkan{' '}
                                        <span className="font-bold text-[#283618]">
                                            {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, laboratories.length)}
                                        </span>{' '}
                                        dari{' '}
                                        <span className="font-bold text-[#283618]">
                                            {laboratories.length}
                                        </span>{' '}
                                        laboratorium
                                    </p>

                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                            className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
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
                                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        ))}

                                        <button
                                            type="button"
                                            disabled={currentPage === totalPages}
                                            onClick={() =>
                                                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                                            }
                                            className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
                                        >
                                            Next →
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}