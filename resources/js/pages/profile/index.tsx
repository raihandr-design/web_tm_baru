import React, { useState } from 'react';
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
    lecturers?: Lecturer[];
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

export default function DosenIndex({ auth, lecturers = [] }: Props) {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedRole, setSelectedRole] = useState<string>('all');

    const roles = Array.from(
        new Set(lecturers.map((d) => d.role?.trim()).filter(Boolean))
    );

    const sortedLecturers = [...lecturers].sort(
        (a, b) => Number(a.order ?? 999) - Number(b.order ?? 999)
    );

    const filteredLecturers = sortedLecturers.filter((dosen) => {
        const matchRole = selectedRole === 'all' || dosen.role === selectedRole;
        const q = searchQuery.trim().toLowerCase();
        const desc = getDosenDescription(dosen)?.toLowerCase() || '';
        const matchQuery =
            !q ||
            dosen.name.toLowerCase().includes(q) ||
            (dosen.nidn && dosen.nidn.toLowerCase().includes(q)) ||
            dosen.role.toLowerCase().includes(q) ||
            dosen.expertise.toLowerCase().includes(q) ||
            desc.includes(q);
        return matchRole && matchQuery;
    });

    return (
        <PublicLayout auth={auth}>
            <Head title="Dosen & Staf Pengajar | S1 Teknik Perminyakan TAU" />

            {/* Header Hero */}
            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                    <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                        Tenaga Pendidik
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Dosen &amp; Staf Pengajar
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
                        Jajaran akademisi dan praktisi profesional Program Studi S1 Teknik Perminyakan Universitas Tanri Abeng yang berdedikasi dalam pengajaran, riset eksplorasi, pemboran, produksi, dan teknik reservoir.
                    </p>
                    <div className="pt-1 flex flex-wrap gap-3">
                        <Link
                            href="/kurikulum"
                            className="bg-amber-400 hover:bg-amber-300 text-[#283618] font-extrabold text-xs px-4 py-2.5 rounded-xl transition"
                        >
                            Lihat Kurikulum →
                        </Link>
                        <Link
                            href="/laboratorium"
                            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-4 py-2.5 rounded-xl transition"
                        >
                            Fasilitas Laboratorium
                        </Link>
                    </div>
                </div>
            </section>

            {/* Konten Daftar Dosen */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {/* Filter Jabatan & Pencarian */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            type="button"
                            onClick={() => setSelectedRole('all')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                                selectedRole === 'all'
                                    ? 'bg-[#283618] text-amber-400'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                        >
                            Semua Dosen
                        </button>
                        {roles.map((role) => (
                            <button
                                key={role}
                                type="button"
                                onClick={() => setSelectedRole(role)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                                    selectedRole === role
                                        ? 'bg-[#283618] text-amber-400'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari nama, NIDN, atau keahlian..."
                            className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-800 focus:border-[#283618] focus:outline-none sm:w-64"
                        />
                        <span className="text-xs font-extrabold text-[#283618] bg-amber-100 px-3.5 py-2 rounded-xl whitespace-nowrap">
                            {filteredLecturers.length} Dosen
                        </span>
                    </div>
                </div>

                {/* Grid Kartu Dosen (Tampil Semua) */}
                {filteredLecturers.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <p className="text-base font-bold text-[#283618]">
                            Data dosen tidak ditemukan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Coba ubah filter jabatan atau kata kunci pencarian, atau tambahkan data dosen melalui Panel Admin.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredLecturers.map((dosen) => {
                            const photoUrl = resolveImg(dosen.photo);
                            const dosenDesc = getDosenDescription(dosen);

                            return (
                                <Link
                                    key={dosen.id}
                                    href={`/profil/${dosen.id}`}
                                    className="group bg-white border border-slate-200 hover:border-[#283618]/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
                                >
                                    <div className="relative h-60 bg-slate-100 overflow-hidden">
                                        {photoUrl ? (
                                            <img
                                                src={photoUrl}
                                                alt={dosen.name}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-2xl flex items-center justify-center">
                                                {getInitials(dosen.name) || 'TM'}
                                            </div>
                                        )}

                                        <span className="absolute top-3 left-3 bg-[#283618]/95 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm">
                                            {dosen.role}
                                        </span>
                                    </div>

                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                        <div>
                                            <h2 className="text-base font-extrabold text-[#283618] group-hover:text-[#3a4f23] leading-snug line-clamp-2">
                                                {dosen.name}
                                            </h2>
                                            {dosen.nidn && (
                                                <p className="text-[11px] font-mono font-semibold text-slate-500 mt-1">
                                                    NIDN: {dosen.nidn}
                                                </p>
                                            )}

                                            <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                                                <div>
                                                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                                                        Bidang Keahlian
                                                    </p>
                                                    <p className="text-xs font-semibold text-slate-700 mt-0.5 leading-relaxed line-clamp-2">
                                                        {dosen.expertise}
                                                    </p>
                                                </div>

                                                {dosenDesc && (
                                                    <div>
                                                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                                            Deskripsi
                                                        </p>
                                                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed line-clamp-2">
                                                            {dosenDesc}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <span className="text-[11px] font-extrabold text-[#283618] group-hover:text-amber-700 transition pt-1">
                                            Lihat Profil Lengkap →
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}