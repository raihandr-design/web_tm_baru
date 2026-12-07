import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

export interface StudentOrganizationItem {
    id: number;
    name: string;
    short_name?: string | null;
    slug: string;
    period?: string | null;
    cabinet_name?: string | null;
    leader_name?: string | null;
    leader_role?: string | null;
    tagline?: string | null;
    description: string;
    vision?: string | null;
    mission?: string | null;
    divisions?: string[] | null;
    programs?: string[] | null;
    contact_email?: string | null;
    instagram_handle?: string | null;
    logo_path?: string | null;
    banner_path?: string | null;
    is_active?: boolean;
}

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    organizations?: StudentOrganizationItem[];
}

const ITEMS_PER_PAGE = 6;

export function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    const cleaned = path.replace(/^public\//, '').replace(/^storage\//, '');
    return `/storage/${cleaned}`;
}

export default function OrganisasiIndex({
    auth,
    organizations = [],
}: Props) {
    const [selectedSlug, setSelectedSlug] = useState<string>('all');
    const [currentPage, setCurrentPage] = useState<number>(1);

    const uniqueTabs = useMemo(() => {
        const seen = new Set<string>();
        return organizations.filter((org) => {
            if (!org.slug || seen.has(org.slug)) return false;
            seen.add(org.slug);
            return true;
        });
    }, [organizations]);

    const visibleOrganizations =
        selectedSlug === 'all'
            ? organizations
            : organizations.filter((item) => item.slug === selectedSlug);

    const totalPages = Math.max(1, Math.ceil(visibleOrganizations.length / ITEMS_PER_PAGE));

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedSlug]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedOrganizations = visibleOrganizations.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <PublicLayout auth={auth}>
            <Head title="Organisasi & Jejaring | S1 Teknik Perminyakan TAU" />

            {/* Header Ringkas */}
            <section className="bg-[#283618] text-white py-10 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full">
                        HMTM SPENTA • IATMI • IKAPEM
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        Organisasi &amp; Jejaring Teknik Perminyakan
                    </h1>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
                        Profil kepengurusan, divisi, program kerja, dan anggota organisasi kemahasiswaan serta jejaring alumni.
                    </p>
                </div>
            </section>

            {/* Konten Utama */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                {uniqueTabs.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setSelectedSlug('all')}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                selectedSlug === 'all'
                                    ? 'bg-[#283618] text-amber-400'
                                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                            Semua ({organizations.length})
                        </button>
                        {uniqueTabs.map((org) => (
                            <button
                                key={org.slug}
                                type="button"
                                onClick={() => setSelectedSlug(org.slug)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                    selectedSlug === org.slug
                                        ? 'bg-[#283618] text-amber-400'
                                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                                {org.short_name || org.name}
                            </button>
                        ))}
                    </div>
                )}

                {visibleOrganizations.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                        <p className="text-sm font-bold text-[#283618]">
                            Belum ada data organisasi yang ditampilkan.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedOrganizations.map((org) => {
                                const logoUrl = resolveStorageUrl(org.logo_path);
                                const bannerUrl = resolveStorageUrl(org.banner_path);
                                const rawItems = org.programs || [];
                                const programsCount = rawItems.filter(
                                    (p) => !/^Anggota\s*\|/i.test(p)
                                ).length;
                                const membersCount = rawItems.filter((p) =>
                                    /^Anggota\s*\|/i.test(p)
                                ).length;
                                const divisionsCount = org.divisions?.length ?? 0;

                                return (
                                    <article
                                        key={org.id}
                                        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                                    >
                                        {/* Banner & Identitas */}
                                        <div className="relative h-36 bg-gradient-to-br from-[#283618] to-[#3a4f23]">
                                            {bannerUrl && (
                                                <img
                                                    src={bannerUrl}
                                                    alt={org.name}
                                                    className="w-full h-full object-cover opacity-50"
                                                />
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#283618] via-[#283618]/55 to-transparent" />

                                            <div className="absolute top-3 left-3 flex gap-1.5">
                                                {org.short_name && (
                                                    <span className="bg-amber-400 text-[#283618] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                                                        {org.short_name}
                                                    </span>
                                                )}
                                                {org.period && (
                                                    <span className="bg-white/15 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                                                        {org.period}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                                                {logoUrl ? (
                                                    <img
                                                        src={logoUrl}
                                                        alt={org.short_name || org.name}
                                                        className="w-12 h-12 rounded-xl object-cover bg-white border-2 border-amber-400 shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-12 h-12 rounded-xl bg-[#283618] border-2 border-amber-400 text-amber-400 font-extrabold text-[11px] flex items-center justify-center shrink-0">
                                                        {(org.short_name || 'ORG').slice(0, 5)}
                                                    </div>
                                                )}
                                                <div className="min-w-0 text-white">
                                                    <h2 className="text-sm font-extrabold leading-snug line-clamp-2">
                                                        {org.name}
                                                    </h2>
                                                    {org.cabinet_name && (
                                                        <p className="text-[11px] text-amber-300 font-semibold truncate">
                                                            {org.cabinet_name}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Ringkasan & Aksi */}
                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                                                {org.description}
                                            </p>

                                            <div className="space-y-3 pt-3 border-t border-slate-100">
                                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                                                        {divisionsCount} Divisi
                                                    </span>
                                                    <span className="bg-amber-100/80 text-amber-900 px-2 py-0.5 rounded-md">
                                                        {programsCount} Proker
                                                    </span>
                                                    <span className="bg-emerald-100/80 text-emerald-900 px-2 py-0.5 rounded-md">
                                                        {membersCount} Anggota
                                                    </span>
                                                </div>

                                                <Link
                                                    href={`/organisasi/${org.slug}?id=${org.id}`}
                                                    className="block w-full text-center bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs py-2 rounded-xl transition"
                                                >
                                                    Lihat Detail →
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
                                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, visibleOrganizations.length)}
                                </span>{' '}
                                dari{' '}
                                <span className="font-bold text-[#283618]">
                                    {visibleOrganizations.length}
                                </span>{' '}
                                organisasi (Halaman {currentPage} dari {totalPages})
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