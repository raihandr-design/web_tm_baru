import React, { useEffect, useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface Lecturer {
    id: number;
    name: string;
    nidn?: string | null;
    role: string;
    expertise: string;
    photo?: string | null;
    order?: number;
}

interface Props {
    auth?: { user?: { name: string; email: string } | null };
    lecturers?: Lecturer[];
}

function resolveImg(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export default function AdminLecturersIndex({ auth, lecturers = [] }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [itemsPerPage, setItemsPerPage] = useState<number>(5);

    const form = useForm({
        _method: 'POST' as 'POST' | 'PUT',
        name: '',
        nidn: '',
        role: 'Dosen Tetap',
        expertise: '',
        photo: null as File | null,
        order: lecturers.length + 1,
    });

    // Reset ke halaman 1 setiap kali kata kunci pencarian atau jumlah baris per halaman berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, itemsPerPage]);

    const handleEdit = (dosen: Lecturer) => {
        setEditingId(dosen.id);
        setPreviewUrl(resolveImg(dosen.photo));
        form.setData({
            _method: 'PUT',
            name: dosen.name,
            nidn: dosen.nidn || '',
            role: dosen.role,
            expertise: dosen.expertise,
            photo: null,
            order: dosen.order || 1,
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
        const url = editingId ? `/admin/dosen/${editingId}` : '/admin/dosen';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => resetForm(),
        });
    };

    const filteredLecturers = lecturers.filter((dosen) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
            dosen.name.toLowerCase().includes(q) ||
            (dosen.nidn && dosen.nidn.toLowerCase().includes(q)) ||
            dosen.role.toLowerCase().includes(q) ||
            dosen.expertise.toLowerCase().includes(q)
        );
    });

    const totalPages = Math.max(1, Math.ceil(filteredLecturers.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const paginatedLecturers = filteredLecturers.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none';

    return (
        <AdminLayout auth={auth}>
            <Head title="Admin - Dosen & Pengajar" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#0b2545]">
                        Kelola Dosen &amp; Staf Pengajar
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Tambah, edit, dan unggah foto profil dosen Program Studi S1 Teknik Perminyakan.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Form Tambah / Edit Dosen */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-extrabold text-[#0b2545]">
                                {editingId ? 'Edit Data Dosen' : 'Tambah Dosen Baru'}
                            </h2>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="text-xs font-bold text-slate-500 hover:underline cursor-pointer"
                                >
                                    Batal Edit
                                </button>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Lengkap &amp; Gelar
                            </label>
                            <input
                                type="text"
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    NIDN
                                </label>
                                <input
                                    type="text"
                                    value={form.data.nidn}
                                    onChange={(e) => form.setData('nidn', e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Jabatan
                                </label>
                                <input
                                    type="text"
                                    value={form.data.role}
                                    onChange={(e) => form.setData('role', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Deskripsi Keahlian / Bidang Ilmu
                            </label>
                            <input
                                type="text"
                                value={form.data.expertise}
                                onChange={(e) => form.setData('expertise', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Foto Profil Dosen (Maks 3MB)
                            </label>
                            {previewUrl && (
                                <img
                                    src={previewUrl}
                                    alt="Preview Dosen"
                                    className="w-20 h-20 rounded-xl object-cover border border-slate-200 mb-2"
                                />
                            )}
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => {
                                    const file = e.target.files?.[0] || null;
                                    form.setData('photo', file);
                                    if (file) setPreviewUrl(URL.createObjectURL(file));
                                }}
                                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0b2545] file:text-white"
                            />
                            {form.errors.photo && (
                                <p className="text-xs text-red-600 mt-1">{form.errors.photo}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="bg-[#0b2545] hover:bg-amber-500 hover:text-[#0b2545] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
                        >
                            {editingId ? 'Simpan Perubahan' : '+ Tambah Dosen'}
                        </button>
                    </form>

                    {/* Daftar Dosen + Pencarian & Pagination */}
                    <div className="lg:col-span-7 space-y-3">
                        {/* Bar Pencarian & Total */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama, NIDN, jabatan, atau keahlian..."
                                className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-800 focus:border-[#0b2545] focus:outline-none w-full sm:w-72"
                            />
                            <span className="text-xs font-extrabold text-[#0b2545] bg-amber-100 px-3 py-1.5 rounded-xl whitespace-nowrap self-start sm:self-auto">
                                {filteredLecturers.length} Dosen
                            </span>
                        </div>

                        {paginatedLecturers.length === 0 ? (
                            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                                <p className="text-sm font-bold text-[#0b2545]">
                                    Data dosen tidak ditemukan.
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                    Tambahkan data dosen baru melalui form di samping atau ubah kata kunci pencarian.
                                </p>
                            </div>
                        ) : (
                            <>
                                {paginatedLecturers.map((dosen) => {
                                    const photoUrl = resolveImg(dosen.photo);
                                    return (
                                        <div
                                            key={dosen.id}
                                            className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4"
                                        >
                                            <div className="flex items-center gap-4">
                                                {photoUrl ? (
                                                    <img
                                                        src={photoUrl}
                                                        alt={dosen.name}
                                                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 rounded-xl bg-[#0b2545] text-amber-400 font-extrabold text-sm flex items-center justify-center shrink-0">
                                                        TM
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                                                            {dosen.role}
                                                        </span>
                                                        {dosen.nidn && (
                                                            <span className="text-[11px] font-mono text-slate-500">
                                                                NIDN: {dosen.nidn}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h3 className="text-base font-extrabold text-[#0b2545] mt-1">
                                                        {dosen.name}
                                                    </h3>
                                                    <p className="text-xs text-slate-600">
                                                        {dosen.expertise}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(dosen)}
                                                    className="text-xs font-bold text-[#0b2545] hover:underline cursor-pointer"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (
                                                            window.confirm(
                                                                `Hapus data dosen "${dosen.name}"?`
                                                            )
                                                        ) {
                                                            router.delete(`/admin/dosen/${dosen.id}`, {
                                                                preserveScroll: true,
                                                            });
                                                        }
                                                    }}
                                                    className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Kontrol Pagination */}
                                <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
                                    <div className="flex items-center gap-2.5 text-xs text-slate-600">
                                        <span>
                                            Menampilkan{' '}
                                            <span className="font-extrabold text-[#0b2545]">
                                                {startIndex + 1}–
                                                {Math.min(
                                                    startIndex + itemsPerPage,
                                                    filteredLecturers.length
                                                )}
                                            </span>{' '}
                                            dari{' '}
                                            <span className="font-extrabold text-[#0b2545]">
                                                {filteredLecturers.length}
                                            </span>
                                        </span>

                                        <select
                                            aria-label="Jumlah dosen per halaman"
                                            value={itemsPerPage}
                                            onChange={(e) =>
                                                setItemsPerPage(Number(e.target.value))
                                            }
                                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-[#0b2545] focus:border-[#0b2545] focus:outline-none"
                                        >
                                            <option value={5}>5 / hal</option>
                                            <option value={10}>10 / hal</option>
                                            <option value={20}>20 / hal</option>
                                        </select>
                                    </div>

                                    {totalPages > 1 && (
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => handlePageChange(safePage - 1)}
                                                disabled={safePage === 1}
                                                className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                            >
                                                ← Prev
                                            </button>

                                            {Array.from(
                                                { length: totalPages },
                                                (_, idx) => idx + 1
                                            ).map((page) => (
                                                <button
                                                    key={page}
                                                    type="button"
                                                    onClick={() => handlePageChange(page)}
                                                    className={`w-7 h-7 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                                        page === safePage
                                                            ? 'bg-[#0b2545] text-amber-400'
                                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            ))}

                                            <button
                                                type="button"
                                                onClick={() => handlePageChange(safePage + 1)}
                                                disabled={safePage === totalPages}
                                                className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                            >
                                                Next →
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}