import React, { useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';
import { StudentOrganizationItem, resolveStorageUrl } from './index';

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    organization: StudentOrganizationItem;
    otherPeriods?: StudentOrganizationItem[];
    relatedOrganizations?: StudentOrganizationItem[];
}

interface MemberItem {
    name: string;
    division: string;
}

function toStringArray(value: unknown): string[] {
    if (Array.isArray(value)) {
        return value
            .map((item) => (typeof item === 'string' ? item.trim() : ''))
            .filter((item) => item.length > 0);
    }

    if (typeof value === 'string') {
        try {
            const parsed = JSON.parse(value);
            if (Array.isArray(parsed)) {
                return toStringArray(parsed);
            }
        } catch {
            // Bukan JSON, lanjut pecah per baris
        }

        return value
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0);
    }

    return [];
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'AG';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function OrganisasiShow({
    auth,
    organization,
    otherPeriods = [],
    relatedOrganizations = [],
}: Props) {
    const logoUrl = resolveStorageUrl(organization.logo_path);
    const bannerUrl = resolveStorageUrl(organization.banner_path);
    const divisions = toStringArray(organization.divisions);
    const rawItems = toStringArray(organization.programs);

    // Pisahkan Program Kerja dan Pengurus / Anggota
    const { programs, members } = useMemo(() => {
        const prokerList: string[] = [];
        const memberList: MemberItem[] = [];

        for (const item of rawItems) {
            if (/^Anggota\s*\|/i.test(item)) {
                const withoutPrefix = item.replace(/^Anggota\s*\|\s*/i, '').trim();
                const parts = withoutPrefix.split('|').map((p) => p.trim());
                if (parts[0]) {
                    memberList.push({
                        name: parts[0],
                        division: parts.slice(1).join(' • ') || 'Pengurus / Anggota',
                    });
                }
            } else {
                prokerList.push(item);
            }
        }

        return { programs: prokerList, members: memberList };
    }, [rawItems]);

    return (
        <PublicLayout auth={auth}>
            <Head title={`${organization.short_name || organization.name} | S1 Teknik Perminyakan TAU`} />

            {/* Header Organisasi */}
            <section className="bg-[#283618] text-white py-12 border-b-4 border-amber-400 relative overflow-hidden">
                {bannerUrl && (
                    <img
                        src={bannerUrl}
                        alt={organization.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-20"
                    />
                )}
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Link href="/organisasi" className="text-amber-300 hover:underline font-semibold">
                            ← Kembali ke Daftar Organisasi
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                        {logoUrl ? (
                            <img
                                src={logoUrl}
                                alt={organization.short_name || organization.name}
                                className="w-20 h-20 rounded-2xl object-cover bg-white border-2 border-amber-400 shrink-0"
                            />
                        ) : (
                            <div className="w-20 h-20 rounded-2xl bg-[#3a4f23] border-2 border-amber-400 text-amber-400 font-extrabold text-lg flex items-center justify-center shrink-0">
                                {(organization.short_name || 'ORG').slice(0, 6)}
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                                {organization.short_name && (
                                    <span className="bg-amber-400 text-[#283618] text-xs font-extrabold px-3 py-0.5 rounded-full">
                                        {organization.short_name}
                                    </span>
                                )}
                                {organization.period && (
                                    <span className="bg-white/10 text-slate-200 text-xs font-semibold px-3 py-0.5 rounded-full">
                                        Periode {organization.period}
                                    </span>
                                )}
                                {organization.cabinet_name && (
                                    <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold px-3 py-0.5 rounded-full">
                                        {organization.cabinet_name}
                                    </span>
                                )}
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                                {organization.name}
                            </h1>
                            {organization.tagline && (
                                <p className="text-amber-300 text-sm font-semibold">
                                    {organization.tagline}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Konten Utama */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Profil Organisasi */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                            <h2 className="text-lg font-extrabold text-[#283618]">Profil Organisasi</h2>
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                {organization.description}
                            </p>
                        </div>

                        {/* Visi & Misi */}
                        {(organization.vision || organization.mission) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {organization.vision && (
                                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2 shadow-sm">
                                        <h3 className="text-base font-extrabold text-[#283618]">Visi</h3>
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                            {organization.vision}
                                        </p>
                                    </div>
                                )}
                                {organization.mission && (
                                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2 shadow-sm">
                                        <h3 className="text-base font-extrabold text-[#283618]">Misi</h3>
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                            {organization.mission}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Divisi & Bidang */}
                        {divisions.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-extrabold text-[#283618]">Divisi &amp; Bidang</h2>
                                    <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                                        {divisions.length} Divisi
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {divisions.map((div, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-[#283618]/10 text-[#283618] text-xs font-bold px-3.5 py-2 rounded-xl"
                                        >
                                            {div}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Bagian 1: Program Kerja (Terpisah) */}
                        <div className="bg-white border border-amber-200/80 rounded-2xl p-6 space-y-4 shadow-sm">
                            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
                                <div>
                                    <h2 className="text-lg font-extrabold text-[#283618]">Program Kerja</h2>
                                    <p className="text-xs text-slate-500">
                                        Agenda dan program kegiatan organisasi
                                    </p>
                                </div>
                                <span className="text-xs font-extrabold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                                    {programs.length} Proker
                                </span>
                            </div>

                            {programs.length === 0 ? (
                                <p className="text-xs text-slate-500 italic">
                                    Belum ada data program kerja yang ditambahkan.
                                </p>
                            ) : (
                                <ul className="space-y-2.5 text-sm text-slate-700">
                                    {programs.map((prog, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100"
                                        >
                                            <span className="w-6 h-6 rounded-lg bg-amber-400 text-[#283618] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                                {idx + 1}
                                            </span>
                                            <span className="font-medium text-slate-800">{prog}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Bagian 2: Pengurus & Anggota (Terpisah) */}
                        <div className="bg-white border border-emerald-200/80 rounded-2xl p-6 space-y-4 shadow-sm">
                            <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                                <div>
                                    <h2 className="text-lg font-extrabold text-[#283618]">
                                        Pengurus &amp; Anggota
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        Struktur anggota dan penempatan divisi
                                    </p>
                                </div>
                                <span className="text-xs font-extrabold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full">
                                    {members.length} Anggota
                                </span>
                            </div>

                            {members.length === 0 ? (
                                <p className="text-xs text-slate-500 italic">
                                    Belum ada data nama anggota yang ditambahkan.
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {members.map((m, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-3 border border-emerald-100 rounded-xl p-3.5 bg-emerald-50/40 hover:bg-emerald-50 transition"
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-[#283618] text-amber-300 font-extrabold text-xs flex items-center justify-center shrink-0">
                                                {getInitials(m.name)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-extrabold text-[#283618] truncate">
                                                    {m.name}
                                                </p>
                                                <p className="text-xs text-[#3a4f23] font-semibold truncate mt-0.5">
                                                    {m.division}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                            <h3 className="text-base font-extrabold text-[#283618]">Informasi Kepengurusan</h3>
                            {organization.leader_name && (
                                <div className="text-xs">
                                    <span className="text-slate-500 block">
                                        {organization.leader_role || 'Ketua / Pimpinan'}
                                    </span>
                                    <span className="font-bold text-slate-800 text-sm">
                                        {organization.leader_name}
                                    </span>
                                </div>
                            )}
                            {organization.contact_email && (
                                <div className="text-xs">
                                    <span className="text-slate-500 block">Email</span>
                                    <span className="font-semibold text-slate-800">
                                        {organization.contact_email}
                                    </span>
                                </div>
                            )}
                            {organization.instagram_handle && (
                                <div className="text-xs">
                                    <span className="text-slate-500 block">Instagram</span>
                                    <span className="font-semibold text-slate-800">
                                        {organization.instagram_handle}
                                    </span>
                                </div>
                            )}
                        </div>

                        {otherPeriods.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                                <h3 className="text-base font-extrabold text-[#283618]">
                                    Periode Kepengurusan Lain
                                </h3>
                                <div className="space-y-2">
                                    {otherPeriods.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={`/organisasi/${item.slug}?id=${item.id}`}
                                            className="block px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200/70 text-xs font-bold text-[#283618] transition"
                                        >
                                            {item.period ? `Periode ${item.period}` : item.name}
                                            {item.cabinet_name ? ` • ${item.cabinet_name}` : ''} →
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {relatedOrganizations.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
                                <h3 className="text-base font-extrabold text-[#283618]">Organisasi Lainnya</h3>
                                <div className="space-y-2">
                                    {relatedOrganizations.map((rel) => (
                                        <Link
                                            key={rel.id}
                                            href={`/organisasi/${rel.slug}?id=${rel.id}`}
                                            className="block px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200/70 text-xs font-bold text-[#283618] transition"
                                        >
                                            {rel.short_name || rel.name} →
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </section>
        </PublicLayout>
    );
}