import React, { useEffect, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface CourseItem {
    id: number;
    semester: number;
    code: string;
    name: string;
    sks: number;
    category: string;
    description?: string | null;
}

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    courses?: CourseItem[];
}

function getSemesterLabel(sem: number, short = false): string {
    if (sem >= 8) {
        const antaraNum = sem - 7;
        return short ? `Antara ${antaraNum}` : `Semester Antara ${antaraNum}`;
    }
    return short ? `Sem ${sem}` : `Semester ${sem}`;
}

export default function AdminCurriculumIndex({ auth, courses = [] }: Props) {
    const [selectedSemester, setSelectedSemester] = useState<number | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [editingCourse, setEditingCourse] = useState<CourseItem | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [itemsPerPage, setItemsPerPage] = useState<number>(10);

    // 1-7: Semester Reguler | 8: Antara 1, 9: Antara 2, 10: Antara 3, 11: Antara 4
    const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const categories = ['Wajib Prodi', 'Wajib Universitas', 'Praktikum', 'Pilihan'];

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        semester: 1,
        code: '',
        name: '',
        sks: 2,
        category: 'Wajib Prodi',
        description: '',
    });

    // Reset halaman ke 1 saat filter, pencarian, atau jumlah baris berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedSemester, searchQuery, itemsPerPage]);

    const handleEditClick = (course: CourseItem) => {
        clearErrors();
        setEditingCourse(course);
        setData({
            semester: Number(course.semester) || 1,
            code: course.code,
            name: course.name,
            sks: Number(course.sks) || 2,
            category: course.category,
            description: course.description || '',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        clearErrors();
        setEditingCourse(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingCourse) {
            put(`/admin/kurikulum/${editingCourse.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setEditingCourse(null);
                    reset();
                },
            });
        } else {
            post('/admin/kurikulum', {
                preserveScroll: true,
                onSuccess: () => reset(),
            });
        }
    };

    const handleDelete = (course: CourseItem) => {
        if (!window.confirm(`Hapus mata kuliah "${course.code} - ${course.name}"?`)) {
            return;
        }
        router.delete(`/admin/kurikulum/${course.id}`, {
            preserveScroll: true,
        });
    };

    const filteredCourses = courses.filter((item) => {
        const matchSemester =
            selectedSemester === 'all' || Number(item.semester) === selectedSemester;
        const q = searchQuery.trim().toLowerCase();
        const matchQuery =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.code.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q);
        return matchSemester && matchQuery;
    });

    const totalSks = filteredCourses.reduce(
        (sum, item) => sum + Number(item.sks || 0),
        0
    );

    const totalPages = Math.max(1, Math.ceil(filteredCourses.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const paginatedCourses = filteredCourses.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    return (
        <AdminLayout auth={auth} title="Kurikulum & Mata Kuliah">
            <Head title="Kelola Kurikulum | Admin Teknik Perminyakan TAU" />

            <div className="space-y-8">
                {/* Header Halaman */}
                <div className="bg-[#283618] text-white rounded-2xl p-6 sm:p-8 border-b-4 border-amber-400 shadow-sm">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full">
                        Panel Admin • Akademik
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
                        Kelola Kurikulum &amp; Mata Kuliah
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Tambah, ubah, dan atur mata kuliah dari Semester 1–7 serta Semester Antara 1–4.
                    </p>
                </div>

                {/* Form Tambah / Edit Mata Kuliah */}
                <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="text-base sm:text-lg font-extrabold text-[#283618]">
                            {editingCourse
                                ? `Edit Mata Kuliah: ${editingCourse.code}`
                                : 'Tambah Mata Kuliah Baru'}
                        </h2>
                        {editingCourse && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                                Batal Edit ✕
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Pilihan Semester */}
                            <div>
                                <label
                                    htmlFor="semester"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    Semester
                                </label>
                                <select
                                    id="semester"
                                    name="semester"
                                    value={String(data.semester)}
                                    onChange={(e) => setData('semester', Number(e.target.value))}
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#283618] focus:outline-none"
                                    required
                                >
                                    <optgroup label="Semester Reguler">
                                        {[1, 2, 3, 4, 5, 6, 7].map((sem) => (
                                            <option key={sem} value={String(sem)}>
                                                {getSemesterLabel(sem)}
                                            </option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Semester Antara">
                                        {[8, 9, 10, 11].map((sem) => (
                                            <option key={sem} value={String(sem)}>
                                                {getSemesterLabel(sem)}
                                            </option>
                                        ))}
                                    </optgroup>
                                </select>
                                {errors.semester && (
                                    <p className="text-[11px] text-red-600 mt-1">{errors.semester}</p>
                                )}
                            </div>

                            {/* Kode MK */}
                            <div>
                                <label
                                    htmlFor="code"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    Kode Mata Kuliah
                                </label>
                                <input
                                    id="code"
                                    name="code"
                                    type="text"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value)}
                                    placeholder="Contoh: TPM101"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#283618] focus:outline-none"
                                    required
                                />
                                {errors.code && (
                                    <p className="text-[11px] text-red-600 mt-1">{errors.code}</p>
                                )}
                            </div>

                            {/* Jumlah SKS */}
                            <div>
                                <label
                                    htmlFor="sks"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    SKS
                                </label>
                                <input
                                    id="sks"
                                    name="sks"
                                    type="number"
                                    min={1}
                                    max={6}
                                    value={data.sks}
                                    onChange={(e) => setData('sks', Number(e.target.value))}
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#283618] focus:outline-none"
                                    required
                                />
                                {errors.sks && (
                                    <p className="text-[11px] text-red-600 mt-1">{errors.sks}</p>
                                )}
                            </div>

                            {/* Kategori */}
                            <div>
                                <label
                                    htmlFor="category"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    Kategori
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#283618] focus:outline-none"
                                >
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                                {errors.category && (
                                    <p className="text-[11px] text-red-600 mt-1">{errors.category}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Nama Mata Kuliah */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    Nama Mata Kuliah
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Contoh: Teknik Pemboran I"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#283618] focus:outline-none"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>
                                )}
                            </div>

                            {/* Deskripsi Singkat */}
                            <div>
                                <label
                                    htmlFor="description"
                                    className="block text-xs font-bold text-[#283618] mb-1.5"
                                >
                                    Deskripsi Singkat (Opsional)
                                </label>
                                <input
                                    id="description"
                                    name="description"
                                    type="text"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Ringkasan materi pembelajaran..."
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#283618] focus:outline-none"
                                />
                                {errors.description && (
                                    <p className="text-[11px] text-red-600 mt-1">
                                        {errors.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-[#283618] hover:bg-[#3a4f23] disabled:opacity-50 text-amber-400 font-extrabold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
                            >
                                {processing
                                    ? 'Menyimpan...'
                                    : editingCourse
                                    ? 'Simpan Perubahan'
                                    : '+ Tambah Mata Kuliah'}
                            </button>

                            {editingCourse && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer"
                                >
                                    Batal
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                {/* Filter & Pencarian Tabel */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            type="button"
                            onClick={() => setSelectedSemester('all')}
                            className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                                selectedSemester === 'all'
                                    ? 'bg-[#283618] text-amber-400'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                        >
                            Semua
                        </button>
                        {semesters.map((sem) => (
                            <button
                                key={sem}
                                type="button"
                                onClick={() => setSelectedSemester(sem)}
                                className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                                    selectedSemester === sem
                                        ? 'bg-[#283618] text-amber-400'
                                        : sem >= 8
                                        ? 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                {getSemesterLabel(sem, true)}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari kode atau nama MK..."
                            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-800 focus:border-[#283618] focus:outline-none sm:w-56"
                        />
                        <span className="text-xs font-extrabold text-[#283618] bg-amber-100 px-3.5 py-2 rounded-xl whitespace-nowrap">
                            {filteredCourses.length} MK • {totalSks} SKS
                        </span>
                    </div>
                </section>

                {/* Tabel Daftar Mata Kuliah + Pagination */}
                <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    {filteredCourses.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-sm font-bold text-[#283618]">
                                Belum ada mata kuliah yang sesuai filter.
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                Gunakan form di atas untuk menambahkan mata kuliah baru.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                            <th className="py-3.5 px-5">Semester</th>
                                            <th className="py-3.5 px-5">Kode MK</th>
                                            <th className="py-3.5 px-5">Mata Kuliah</th>
                                            <th className="py-3.5 px-5">Kategori</th>
                                            <th className="py-3.5 px-5 text-center">SKS</th>
                                            <th className="py-3.5 px-5 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-sm">
                                        {paginatedCourses.map((course) => (
                                            <tr
                                                key={course.id}
                                                className="hover:bg-slate-50/80 transition"
                                            >
                                                <td className="py-3.5 px-5 whitespace-nowrap">
                                                    <span
                                                        className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${
                                                            Number(course.semester) >= 8
                                                                ? 'bg-amber-100 text-amber-800'
                                                                : 'bg-[#283618]/10 text-[#283618]'
                                                        }`}
                                                    >
                                                        {getSemesterLabel(Number(course.semester))}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-5 font-mono text-xs font-bold text-[#283618] whitespace-nowrap">
                                                    {course.code}
                                                </td>
                                                <td className="py-3.5 px-5">
                                                    <p className="font-bold text-[#283618]">
                                                        {course.name}
                                                    </p>
                                                    {course.description && (
                                                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                                            {course.description}
                                                        </p>
                                                    )}
                                                </td>
                                                <td className="py-3.5 px-5 whitespace-nowrap">
                                                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                                                        {course.category}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-5 text-center font-extrabold text-[#283618]">
                                                    {course.sks}
                                                </td>
                                                <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEditClick(course)}
                                                        className="text-xs font-bold text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(course)}
                                                        className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Footer Pagination Admin */}
                            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-3 text-xs text-slate-600">
                                    <span>
                                        Menampilkan{' '}
                                        <span className="font-extrabold text-[#283618]">
                                            {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredCourses.length)}
                                        </span>{' '}
                                        dari{' '}
                                        <span className="font-extrabold text-[#283618]">
                                            {filteredCourses.length}
                                        </span>{' '}
                                        data
                                    </span>

                                    <select
                                        aria-label="Jumlah baris per halaman"
                                        value={itemsPerPage}
                                        onChange={(e) => setItemsPerPage(Number(e.target.value))}
                                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#283618] focus:border-[#283618] focus:outline-none"
                                    >
                                        <option value={10}>10 / hal</option>
                                        <option value={20}>20 / hal</option>
                                        <option value={50}>50 / hal</option>
                                    </select>
                                </div>

                                {totalPages > 1 && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(safePage - 1)}
                                            disabled={safePage === 1}
                                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                        >
                                            ← Prev
                                        </button>

                                        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                                            <button
                                                key={page}
                                                type="button"
                                                onClick={() => handlePageChange(page)}
                                                className={`w-8 h-8 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                                    page === safePage
                                                        ? 'bg-[#283618] text-amber-400'
                                                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        ))}

                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(safePage + 1)}
                                            disabled={safePage === totalPages}
                                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                        >
                                            Next →
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}