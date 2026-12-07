import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface AlumniItem {
    id: number;
    name: string;
    graduation_year?: string | number | null;
    year?: string | number | null;
    sector?: string | null;
    role_title?: string | null;
    position?: string | null;
    company?: string | null;
    summary?: string | null;
    testimonial?: string | null;
    bio?: string | null;
    photo?: string | null;
}

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    alumniList?: AlumniItem[];
    alumni?: AlumniItem[];
}

const ITEMS_PER_PAGE = 8;

function normalizeSectorKey(sector?: string | null): string {
    return (sector || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function formatSectorLabel(sector?: string | null): string {
    return (sector || '').trim().replace(/\s+/g, ' ');
}

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    const cleaned = path.replace(/^public\//, '').replace(/^storage\//, '');
    return `/storage/${cleaned}`;
}

function getInitials(name: string): string {
    return name
        .replace(/^(Dr\.|Ir\.|Prof\.|S\.T\.|M\.T\.|H\.|Hj\.)\s*/gi, '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
}

export default function AlumniPublicIndex({
    auth,
    alumniList = [],
    alumni = [],
}: Props) {
    const items = alumniList.length > 0 ? alumniList : alumni;
    const [selectedSector, setSelectedSector] = useState<string>('all');
    const [query, setQuery] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedAlumni, setSelectedAlumni] = useState<AlumniItem | null>(null);

    const sectors = useMemo(() => {
        const map = new Map<string, { key: string; label: string; count: number }>();

        items.forEach((item) => {
            const key = normalizeSectorKey(item.sector);
            if (!key) return;

            const existing = map.get(key);
            if (existing) {
                existing.count += 1;
            } else {
                map.set(key, {
                    key,
                    label: formatSectorLabel(item.sector),
                    count: 1,
                });
            }
        });

        return Array.from(map.values());
    }, [items]);

    const filteredItems = useMemo(() => {
        return items.filter((item) => {
            const itemSectorKey = normalizeSectorKey(item.sector);
            const matchSector =
                selectedSector === 'all' || itemSectorKey === selectedSector;

            const q = query.trim().toLowerCase();
            const roleText = item.role_title || item.position || '';
            const summaryText = item.summary || item.testimonial || item.bio || '';
            const matchQuery =
                !q ||
                (item.name || '').toLowerCase().includes(q) ||
                roleText.toLowerCase().includes(q) ||
                (item.company || '').toLowerCase().includes(q) ||
                (item.sector || '').toLowerCase().includes(q) ||
                summaryText.toLowerCase().includes(q);

            return matchSector && matchQuery;
        });
    }, [items, selectedSector, query]);

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedSector, query]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedItems = filteredItems.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const selectedPhotoUrl = resolveStorageUrl(selectedAlumni?.photo);
    const selectedGradYear = selectedAlumni?.graduation_year || selectedAlumni?.year;
    const selectedRoleText = selectedAlumni?.role_title || selectedAlumni?.position || 'Alumni';
    const selectedSummaryText =
        selectedAlumni?.summary?.trim() ||
        selectedAlumni?.testimonial?.trim() ||
        selectedAlumni?.bio?.trim() ||
        null;

    return (
        <PublicLayout auth={auth}>
            <Head title="Jejaring Alumni | S1 Teknik Perminyakan TAU" />

            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                        Jejaring Lulusan
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Alumni S1 Teknik Perminyakan
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
                        Profil dan kiprah alumni Teknik Perminyakan Universitas Tanri Abeng di sektor hulu migas, jasa energi, keteknikan, dan berbagai bidang profesional.
                    </p>
                    <div className="pt-1">
                        <Link
                            href="/profil"
                            className="inline-block bg-amber-400 hover:bg-amber-300 text-[#283618] font-extrabold text-xs px-4 py-2.5 rounded-xl transition"
                        >
                            Profil Program Studi →
                        </Link>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setSelectedSector('all')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                                selectedSector === 'all'
                                    ? 'bg-[#283618] text-amber-400'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                        >
                            Semua Sektor
                        </button>
                        {sectors.map((sec) => (
                            <button
                                key={sec.key}
                                type="button"
                                onClick={() => setSelectedSector(sec.key)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                                    selectedSector === sec.key
                                        ? 'bg-[#283618] text-amber-400'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                {sec.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari nama, posisi, atau perusahaan..."
                            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-800 focus:border-[#283618] focus:outline-none w-full md:w-64"
                        />
                        <span className="text-xs font-extrabold text-[#283618] bg-amber-100 px-3 py-2 rounded-xl whitespace-nowrap">
                            {filteredItems.length} Alumni
                        </span>
                    </div>
                </div>

                {filteredItems.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <p className="text-base font-bold text-[#283618]">
                            Belum ada data alumni yang ditampilkan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Tambahkan data alumni melalui Panel Admin → Alumni atau isi seeder data alumni.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {paginatedItems.map((alum) => {
                                const photoUrl = resolveStorageUrl(alum.photo);
                                const gradYear = alum.graduation_year || alum.year;
                                const roleText = alum.role_title || alum.position || 'Alumni';
                                const sectorLabel = formatSectorLabel(alum.sector) || 'Alumni';

                                return (
                                    <article
                                        key={alum.id}
                                        onClick={() => setSelectedAlumni(alum)}
                                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col cursor-pointer"
                                    >
                                        <div className="relative h-56 bg-slate-100 overflow-hidden">
                                            {photoUrl ? (
                                                <img
                                                    src={photoUrl}
                                                    alt={alum.name}
                                                    className="w-full h-full object-cover object-top hover:scale-105 transition duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-2xl flex items-center justify-center">
                                                    {getInitials(alum.name) || 'AL'}
                                                </div>
                                            )}
                                            <span className="absolute top-3 left-3 bg-[#283618]/90 text-amber-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg">
                                                {sectorLabel}
                                                {gradYear ? ` • ${gradYear}` : ''}
                                            </span>
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                                            <div>
                                                <h2 className="text-base font-extrabold text-[#283618] line-clamp-1">
                                                    {alum.name}
                                                </h2>
                                                <p className="text-xs font-semibold text-amber-700 mt-0.5 line-clamp-1">
                                                    {roleText}
                                                </p>
                                                {alum.company && (
                                                    <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                                                        {alum.company}
                                                    </p>
                                                )}
                                            </div>
                                            <span className="text-[11px] font-bold text-[#283618]">
                                                Lihat Foto &amp; Detail →
                                            </span>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                            <p className="text-xs text-slate-600">
                                Menampilkan{' '}
                                <span className="font-bold text-[#283618]">
                                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)}
                                </span>{' '}
                                dari{' '}
                                <span className="font-bold text-[#283618]">
                                    {filteredItems.length}
                                </span>{' '}
                                alumni (Halaman {currentPage} dari {totalPages})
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

            {selectedAlumni && (
                <div
                    onClick={() => setSelectedAlumni(null)}
                    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl border border-slate-200 max-h-[90vh] flex flex-col"
                    >
                        <div className="relative h-64 bg-slate-900 shrink-0">
                            {selectedPhotoUrl ? (
                                <img
                                    src={selectedPhotoUrl}
                                    alt={selectedAlumni.name}
                                    className="w-full h-full object-cover object-top"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] flex items-center justify-center text-amber-400 font-extrabold text-3xl">
                                    {getInitials(selectedAlumni.name) || 'AL'}
                                </div>
                            )}
                            <button
                                type="button"
                                onClick={() => setSelectedAlumni(null)}
                                aria-label="Tutup"
                                className="absolute top-3 right-3 bg-[#283618]/90 text-white hover:text-amber-300 text-xs font-extrabold px-3 py-1.5 rounded-lg"
                            >
                                Tutup ✕
                            </button>
                        </div>

                        <div className="p-5 space-y-3 overflow-y-auto">
                            <span className="inline-block text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded">
                                {formatSectorLabel(selectedAlumni.sector) || 'Alumni'}
                                {selectedGradYear ? ` • Angkatan ${selectedGradYear}` : ''}
                            </span>
                            <h3 className="text-lg font-extrabold text-[#283618]">
                                {selectedAlumni.name}
                            </h3>
                            <p className="text-xs font-semibold text-amber-700">
                                {selectedRoleText}
                            </p>
                            {selectedAlumni.company && (
                                <p className="text-xs font-medium text-slate-600">
                                    {selectedAlumni.company}
                                </p>
                            )}

                            {selectedSummaryText && (
                                <div className="pt-3 border-t border-slate-200 space-y-1">
                                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#283618]">
                                        Ringkasan &amp; Testimoni
                                    </p>
                                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                                        &ldquo;{selectedSummaryText}&rdquo;
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </PublicLayout>
    );
}