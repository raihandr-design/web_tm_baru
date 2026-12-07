import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    category: string;
    published_at?: string | null;
    content: string;
    image?: string | null;
}

interface Props {
    newsList?: NewsItem[];
}

const ITEMS_PER_PAGE = 6;

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

function formatDate(dateString?: string | null): string {
    if (!dateString) return 'Terbaru';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export default function NewsIndex({ newsList = [] }: Props) {
    const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
    const [currentPage, setCurrentPage] = useState<number>(1);

    const categories = [
        'Semua',
        ...Array.from(new Set(newsList.map((item) => item.category).filter(Boolean))),
    ];

    const filteredNews =
        selectedCategory === 'Semua'
            ? newsList
            : newsList.filter((item) => item.category === selectedCategory);

    const totalPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE));

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedNews = filteredNews.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <PublicLayout>
            <Head title="Berita & Agenda | S1 Teknik Perminyakan TAU" />

            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                        Informasi &amp; Kegiatan Prodi
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Berita, Pengumuman &amp; Agenda
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-2">
                        Kabar terbaru seputar kegiatan akademik, praktikum, kunjungan lapangan, seminar industri, dan prestasi mahasiswa Teknik Perminyakan TAU.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {categories.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                                    selectedCategory === cat
                                        ? 'bg-[#283618] text-amber-400 shadow-sm'
                                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#283618]'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {filteredNews.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <p className="text-base font-bold text-[#283618]">
                            Belum ada berita yang dipublikasikan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Silakan tambahkan berita baru melalui Panel Admin → Berita &amp; Agenda.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedNews.map((item) => {
                                const imageUrl = resolveStorageUrl(item.image);
                                return (
                                    <article
                                        key={item.id}
                                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                                    >
                                        <Link
                                            href={`/berita/${item.slug}`}
                                            className="block relative h-52 bg-slate-100 overflow-hidden"
                                        >
                                            {imageUrl ? (
                                                <img
                                                    src={imageUrl}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] flex flex-col items-center justify-center text-white p-4 text-center">
                                                    <span className="text-amber-400 font-extrabold text-xs uppercase tracking-widest">
                                                        Teknik Perminyakan TAU
                                                    </span>
                                                    <span className="text-xs text-slate-300 mt-1">
                                                        {item.category}
                                                    </span>
                                                </div>
                                            )}
                                            <span className="absolute top-3 left-3 bg-[#283618]/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                                                {item.category}
                                            </span>
                                        </Link>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-400">
                                                    {formatDate(item.published_at)}
                                                </p>
                                                <Link href={`/berita/${item.slug}`}>
                                                    <h2 className="text-lg font-extrabold text-[#283618] hover:text-amber-600 transition mt-1 line-clamp-2">
                                                        {item.title}
                                                    </h2>
                                                </Link>
                                                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                                                    {item.content}
                                                </p>
                                            </div>

                                            <div className="pt-2 border-t border-slate-100">
                                                <Link
                                                    href={`/berita/${item.slug}`}
                                                    className="text-xs font-extrabold text-[#283618] hover:text-amber-600 inline-flex items-center gap-1"
                                                >
                                                    Baca Selengkapnya →
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {/* Kontrol Pagination */}
                        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                            <p className="text-xs text-slate-600">
                                Menampilkan{' '}
                                <span className="font-bold text-[#283618]">
                                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredNews.length)}
                                </span>{' '}
                                dari{' '}
                                <span className="font-bold text-[#283618]">
                                    {filteredNews.length}
                                </span>{' '}
                                berita (Halaman {currentPage} dari {totalPages})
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