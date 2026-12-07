import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface LabItem {
    id: number;
    name: string;
    code?: string | null;
    slug: string;
    description: string;
    head_of_lab?: string | null;
    equipment?: string | null;
    modules?: string | null;
    image?: string | null;
    photo?: string | null;
    photo_path?: string | null;
    gambar?: string | null;
}

interface Props {
    laboratories?: LabItem[];
}

const ITEMS_PER_PAGE = 6;

function resolveStorageUrl(path?: string | null): string | null {
    if (!path || typeof path !== 'string') return null;

    const trimmed = path.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
        return trimmed;
    }

    const cleaned = trimmed
        .replace(/^\/+/, '')
        .replace(/^public\/storage\//, '')
        .replace(/^storage\//, '')
        .replace(/^public\//, '');

    return `/storage/${cleaned}`;
}

export default function LaboratoriesIndex({ laboratories = [] }: Props) {
    const [currentPage, setCurrentPage] = useState<number>(1);

    const totalPages = Math.max(1, Math.ceil(laboratories.length / ITEMS_PER_PAGE));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedLabs = laboratories.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <PublicLayout>
            <Head title="Laboratorium & Fasilitas | S1 Teknik Perminyakan TAU" />

            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                        Fasilitas Praktikum &amp; Riset
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Laboratorium Teknik Perminyakan
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-2">
                        Sarana pengujian batuan reservoir, fluida hidrokarbon, lumpur pemboran, penyemenan sumur, serta simulasi reservoir berbasis standar industri migas.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {laboratories.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <p className="text-base font-bold text-[#283618]">
                            Data laboratorium belum tersedia.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Silakan input data dan foto laboratorium melalui Panel Admin → Laboratorium.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedLabs.map((lab) => {
                                const rawImage = lab.image ?? lab.photo ?? lab.photo_path ?? lab.gambar;
                                const imageUrl = resolveStorageUrl(rawImage);
                                const moduleCount = lab.modules
                                    ? lab.modules.split('\n').filter((line) => line.trim() !== '').length
                                    : 0;

                                return (
                                    <div
                                        key={lab.id}
                                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                                    >
                                        <Link
                                            href={`/laboratorium/${lab.slug}`}
                                            className="block relative h-52 bg-slate-100 overflow-hidden"
                                        >
                                            {imageUrl ? (
                                                <img
                                                    src={imageUrl}
                                                    alt={lab.name}
                                                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                    }}
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] flex flex-col items-center justify-center text-white p-4 text-center">
                                                    <span className="text-amber-400 font-extrabold text-sm">
                                                        {lab.code || 'LAB-TM'}
                                                    </span>
                                                    <span className="text-xs text-slate-200 mt-1">
                                                        Fasilitas Praktikum TAU
                                                    </span>
                                                </div>
                                            )}
                                            {lab.code && (
                                                <span className="absolute top-3 left-3 bg-[#283618]/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                                                    {lab.code}
                                                </span>
                                            )}
                                        </Link>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                            <div>
                                                <Link href={`/laboratorium/${lab.slug}`}>
                                                    <h2 className="text-lg font-extrabold text-[#283618] hover:text-amber-600 transition">
                                                        {lab.name}
                                                    </h2>
                                                </Link>
                                                {lab.head_of_lab && (
                                                    <p className="text-xs font-semibold text-amber-700 mt-1">
                                                        PJ Lab: {lab.head_of_lab}
                                                    </p>
                                                )}
                                                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                                                    {lab.description}
                                                </p>
                                            </div>

                                            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                                                <span className="text-[11px] font-bold text-slate-500">
                                                    {moduleCount > 0
                                                        ? `${moduleCount} Modul Praktikum`
                                                        : 'Fasilitas Praktikum'}
                                                </span>
                                                <Link
                                                    href={`/laboratorium/${lab.slug}`}
                                                    className="text-xs font-extrabold text-[#283618] hover:text-amber-600"
                                                >
                                                    Detail &amp; Modul →
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Kontrol Pagination */}
                        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                            <p className="text-xs text-slate-600">
                                Menampilkan{' '}
                                <span className="font-bold text-[#283618]">
                                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, laboratories.length)}
                                </span>{' '}
                                dari{' '}
                                <span className="font-bold text-[#283618]">
                                    {laboratories.length}
                                </span>{' '}
                                laboratorium (Halaman {currentPage} dari {totalPages})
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
            </section>
        </PublicLayout>
    );
}