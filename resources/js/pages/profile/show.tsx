import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface Lecturer {
    id: number;
    name: string;
    nidn?: string | null;
    role: string;
    expertise: string;
    description?: string | null;
    bio?: string | null;
    summary?: string | null;
    education?: string | null;
    email?: string | null;
    photo?: string | null;
    order?: number;
}

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    lecturer: Lecturer;
    otherLecturers?: Lecturer[];
}

function resolveImg(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    const cleaned = path.replace(/^public\//, '');
    return `/storage/${cleaned}`;
}

function getInitials(name: string): string {
    return name
        .replace(/^(Dr\.|Ir\.|Prof\.|H\.|Hj\.)\s*/gi, '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
}

function getDosenDescription(dosen: Lecturer): string | null {
    return (
        dosen.description?.trim() ||
        dosen.bio?.trim() ||
        dosen.summary?.trim() ||
        null
    );
}

export default function DosenShow({ auth, lecturer, otherLecturers = [] }: Props) {
    const photoUrl = resolveImg(lecturer.photo);
    const descriptionText = getDosenDescription(lecturer);

    return (
        <PublicLayout auth={auth}>
            <Head title={`${lecturer.name} | Dosen S1 Teknik Perminyakan TAU`} />

            {/* Header Hero Ringkas */}
            <section className="bg-[#283618] text-white py-10 border-b-4 border-amber-400">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                    <Link
                        href="profil"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:text-amber-200 transition"
                    >
                        ← Kembali ke Daftar Dosen
                    </Link>
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <span className="bg-amber-400 text-[#283618] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg">
                            {lecturer.role}
                        </span>
                        {lecturer.nidn && (
                            <span className="bg-white/10 text-slate-200 border border-white/15 font-mono text-xs px-3 py-1 rounded-lg">
                                NIDN: {lecturer.nidn}
                            </span>
                        )}
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                        {lecturer.name}
                    </h1>
                </div>
            </section>

            {/* Kartu Profil Utama */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
                    {/* Kolom Foto */}
                    <div className="md:col-span-5 bg-slate-100 relative min-h-[320px] md:min-h-[420px]">
                        {photoUrl ? (
                            <img
                                src={photoUrl}
                                alt={lecturer.name}
                                className="w-full h-full object-cover object-top"
                            />
                        ) : (
                            <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-5xl flex items-center justify-center">
                                {getInitials(lecturer.name) || 'TM'}
                            </div>
                        )}
                    </div>

                    {/* Kolom Informasi & Deskripsi */}
                    <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-5">
                            <div>
                                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                                    Bidang Keahlian / Kepakaran
                                </p>
                                <p className="text-sm sm:text-base font-bold text-[#283618] mt-1 leading-relaxed">
                                    {lecturer.expertise}
                                </p>
                            </div>

                            {lecturer.education && (
                                <div className="pt-4 border-t border-slate-100">
                                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                        Riwayat Pendidikan
                                    </p>
                                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                                        {lecturer.education}
                                    </p>
                                </div>
                            )}

                            {lecturer.email && (
                                <div className="pt-4 border-t border-slate-100">
                                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                        Kontak Akademik
                                    </p>
                                    <p className="text-sm font-bold text-[#283618] mt-1">
                                        {lecturer.email}
                                    </p>
                                </div>
                            )}

                            <div className="pt-4 border-t border-slate-100">
                                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#283618]">
                                    Deskripsi &amp; Profil Akademik
                                </p>
                                {descriptionText ? (
                                    <p className="text-sm text-slate-700 mt-2 leading-relaxed whitespace-pre-line">
                                        {descriptionText}
                                    </p>
                                ) : (
                                    <p className="text-xs text-slate-500 italic mt-2">
                                        Dosen aktif pada Program Studi S1 Teknik Perminyakan Universitas Tanri Abeng dengan fokus pengajaran dan penelitian di bidang {lecturer.expertise}.
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                            <Link
                                href="/profil"
                                className="inline-flex items-center gap-1.5 bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-xl transition"
                            >
                                ← Semua Dosen
                            </Link>
                            <Link
                                href="/kurikulum"
                                className="text-xs font-extrabold text-[#283618] hover:text-amber-700 transition"
                            >
                                Lihat Mata Kuliah Ampuan →
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Rekomendasi Dosen Lainnya */}
                {otherLecturers.length > 0 && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                            <h2 className="text-lg font-extrabold text-[#283618]">
                                Dosen &amp; Staf Pengajar Lainnya
                            </h2>
                            <Link
                                href="/profil"
                                className="text-xs font-extrabold text-amber-700 hover:underline"
                            >
                                Lihat Semua →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {otherLecturers.map((item) => {
                                const itemPhoto = resolveImg(item.photo);
                                return (
                                    <Link
                                        key={item.id}
                                        href={`/profil/${item.id}`}
                                        className="group bg-white border border-slate-200 hover:border-[#283618]/40 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:shadow-md transition"
                                    >
                                        {itemPhoto ? (
                                            <img
                                                src={itemPhoto}
                                                alt={item.name}
                                                className="w-14 h-14 rounded-xl object-cover object-top shrink-0"
                                            />
                                        ) : (
                                            <div className="w-14 h-14 rounded-xl bg-[#283618] text-amber-400 font-extrabold text-sm flex items-center justify-center shrink-0">
                                                {getInitials(item.name) || 'TM'}
                                            </div>
                                        )}
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-extrabold uppercase text-amber-700 truncate">
                                                {item.role}
                                            </p>
                                            <h3 className="text-xs font-extrabold text-[#283618] group-hover:text-amber-700 line-clamp-2 mt-0.5">
                                                {item.name}
                                            </h3>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}