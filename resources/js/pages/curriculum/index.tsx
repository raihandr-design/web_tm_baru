import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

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

export default function KurikulumIndex({ auth, courses = [] }: Props) {
    const [selectedSemester, setSelectedSemester] = useState<number | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 10;

    // 1-7: Semester Reguler | 8: Antara 1, 9: Antara 2, 10: Antara 3, 11: Antara 4
    const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

    // Reset ke halaman 1 setiap kali filter atau pencarian berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedSemester, searchQuery]);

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

    // Urutkan berdasarkan semester lalu kode MK sebelum dipaginasi
    const sortedCourses = [...filteredCourses].sort((a, b) => {
        if (Number(a.semester) !== Number(b.semester)) {
            return Number(a.semester) - Number(b.semester);
        }
        return a.code.localeCompare(b.code);
    });

    const totalPages = Math.max(1, Math.ceil(sortedCourses.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const paginatedCourses = sortedCourses.slice(startIndex, startIndex + itemsPerPage);

    // Kelompokkan hasil halaman aktif per semester agar tetap rapi
    const groupedBySemester = semesters
        .filter((sem) => selectedSemester === 'all' || selectedSemester === sem)
        .map((sem) => {
            const list = paginatedCourses.filter((c) => Number(c.semester) === sem);
            const fullSemesterList = filteredCourses.filter((c) => Number(c.semester) === sem);
            const totalSemesterSks = fullSemesterList.reduce(
                (acc, c) => acc + Number(c.sks || 0),
                0
            );
            return {
                semester: sem,
                list,
                totalCount: fullSemesterList.length,
                sks: totalSemesterSks,
            };
        })
        .filter((group) => group.list.length > 0);

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    return (
        <PublicLayout auth={auth}>
            <Head title="Kurikulum & Mata Kuliah | S1 Teknik Perminyakan TAU" />

            {/* Header Hero */}
            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                        Struktur Akademik
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Kurikulum S1 Teknik Perminyakan
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                        Susunan mata kuliah wajib program studi, praktikum laboratorium, serta mata kuliah pilihan dari Semester 1 hingga Semester 7 dan Semester Antara 1–4 untuk membekali mahasiswa di bidang eksplorasi, pemboran, produksi, dan teknik reservoir.
                    </p>
                    <div className="pt-1 flex flex-wrap gap-3">
                        <Link
                            href="/laboratorium"
                            className="bg-amber-400 hover:bg-amber-300 text-[#283618] font-extrabold text-xs px-4 py-2.5 rounded-xl transition"
                        >
                            Lihat Praktikum Laboratorium →
                        </Link>
                        <Link
                            href="/profil"
                            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-4 py-2.5 rounded-xl transition"
                        >
                            Profil &amp; Dosen Pengajar
                        </Link>
                    </div>
                </div>
            </section>

            {/* Konten Kurikulum */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {/* Filter Semester & Pencarian */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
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
                            Semua Semester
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
                            placeholder="Cari nama atau kode MK..."
                            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-800 focus:border-[#283618] focus:outline-none sm:w-56"
                        />
                        <span className="text-xs font-extrabold text-[#283618] bg-amber-100 px-3.5 py-2 rounded-xl whitespace-nowrap">
                            {filteredCourses.length} MK • {totalSks} SKS
                        </span>
                    </div>
                </div>

                {/* Tabel per Semester */}
                {groupedBySemester.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <p className="text-base font-bold text-[#283618]">
                            Data mata kuliah tidak ditemukan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Coba ubah filter semester atau kata kunci pencarian, atau tambahkan mata kuliah melalui Panel Admin.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="space-y-8">
                            {groupedBySemester.map((group) => (
                                <div
                                    key={group.semester}
                                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                                >
                                    <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <h2 className="text-base font-extrabold text-[#283618]">
                                                {getSemesterLabel(group.semester)}
                                            </h2>
                                            {group.semester >= 8 && (
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                                                    Pendek / Akselerasi
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-lg">
                                            {group.totalCount} Mata Kuliah • {group.sks} SKS
                                        </span>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 bg-white">
                                                    <th className="py-3 px-5">Kode MK</th>
                                                    <th className="py-3 px-5">Mata Kuliah</th>
                                                    <th className="py-3 px-5">Kategori</th>
                                                    <th className="py-3 px-5 text-center">SKS</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 text-sm">
                                                {group.list.map((course) => (
                                                    <tr
                                                        key={course.id}
                                                        className="hover:bg-slate-50/80 transition"
                                                    >
                                                        <td className="py-3.5 px-5 font-mono text-xs font-bold text-[#283618] whitespace-nowrap">
                                                            {course.code}
                                                        </td>
                                                        <td className="py-3.5 px-5">
                                                            <p className="font-bold text-[#283618]">
                                                                {course.name}
                                                            </p>
                                                            {course.description && (
                                                                <p className="text-xs text-slate-500 mt-0.5">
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
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Kontrol Pagination Publik */}
                        {totalPages > 1 && (
                            <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                                <p className="text-xs text-slate-600">
                                    Menampilkan{' '}
                                    <span className="font-extrabold text-[#283618]">
                                        {startIndex + 1}–{Math.min(startIndex + itemsPerPage, sortedCourses.length)}
                                    </span>{' '}
                                    dari{' '}
                                    <span className="font-extrabold text-[#283618]">
                                        {sortedCourses.length}
                                    </span>{' '}
                                    mata kuliah
                                </p>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => handlePageChange(safePage - 1)}
                                        disabled={safePage === 1}
                                        className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                    >
                                        ← Sebelumnya
                                    </button>

                                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                                        <button
                                            key={page}
                                            type="button"
                                            onClick={() => handlePageChange(page)}
                                            className={`w-8 h-8 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                                page === safePage
                                                    ? 'bg-[#283618] text-amber-400'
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
                                        className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                    >
                                        Berikutnya →
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </section>
        </PublicLayout>
    );
}