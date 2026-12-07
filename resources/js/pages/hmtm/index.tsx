import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface HmtmPageProps {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
}

const divisions = [
    {
        code: 'BPH',
        name: 'Badan Pengurus Harian',
        description:
            'Ketua Himpunan, Wakil Ketua, Sekretaris, dan Bendahara yang mengoordinasikan arah kebijakan kabinet, tata kelola administrasi, serta transparansi keuangan organisasi.',
    },
    {
        code: 'KEILMUAN',
        name: 'Divisi Keilmuan & Keprofesian',
        description:
            'Menyelenggarakan diskusi teknis perminyakan, bimbingan belajar mata kuliah inti, pelatihan perangkat lunak keteknikan, serta persiapan kompetisi tingkat nasional maupun internasional.',
    },
    {
        code: 'PSDM',
        name: 'Divisi Pengembangan Sumber Daya Mahasiswa',
        description:
            'Mengelola kaderisasi anggota baru, pelatihan kepemimpinan, pemetaan minat bakat, dan penguatan soliditas antarangkatan di Program Studi S1 Teknik Perminyakan.',
    },
    {
        code: 'HUMAS',
        name: 'Divisi Hubungan Masyarakat & Media',
        description:
            'Menjembatani komunikasi internal dengan program studi, organisasi mahasiswa lintas fakultas, jejaring alumni, serta publikasi kegiatan himpunan.',
    },
    {
        code: 'HSE & SOSIAL',
        name: 'Divisi Keselamatan (HSE) & Pengabdian Masyarakat',
        description:
            'Menanamkan budaya keselamatan kerja (Health, Safety, and Environment) di lingkungan kampus dan laboratorium serta menginisiasi program pengabdian masyarakat.',
    },
];

const workPrograms = [
    {
        title: 'Petroleum Study Club & Software Workshop',
        category: 'Akademik & Teknis',
        detail: 'Sesi rutin pembahasan studi kasus reservoir, pemboran, produksi, dan pengenalan perangkat lunak industri migas.',
    },
    {
        title: 'Latihan Kepemimpinan & Kaderisasi HMTM',
        category: 'Kaderisasi',
        detail: 'Pembekalan nilai etika profesi insinyur, manajemen organisasi, dan kerja sama tim bagi mahasiswa baru.',
    },
    {
        title: 'Company Visit & Kulih Tamu Praktisi',
        category: 'Koneksi Industri',
        detail: 'Kunjungan lapangan dan seminar bersama praktisi energi serta alumni Universitas Tanri Abeng University.',
    },
    {
        title: 'HSE Campus Awareness & Bakti Sosial',
        category: 'Sosial & K3',
        detail: 'Edukasi keselamatan kerja laboratorium serta kegiatan sosial kemasyarakatan bersama civitas akademika.',
    },
];

export default function HmtmIndex({ auth }: HmtmPageProps) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Himpunan Mahasiswa (HMTM)" />

            {/* ================= HERO HEADER ================= */}
            <section className="bg-[#0b2545] text-white py-14 sm:py-16 border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-semibold mb-3">
                        <Link href="/" className="hover:underline">
                            Beranda
                        </Link>
                        <span>/</span>
                        <Link href="/profil" className="hover:underline">
                            Profil
                        </Link>
                        <span>/</span>
                        <span className="text-slate-300">Himpunan Mahasiswa (HMTM)</span>
                    </div>

                    <span className="inline-block bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                        Organisasi Kemahasiswaan • Universitas Tanri Abeng University
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-4xl">
                        Himpunan Mahasiswa Teknik Perminyakan (HMTM)
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
                        Organisasi kemahasiswaan di tingkat Program Studi S1 Teknik Perminyakan yang menjadi wadah pengembangan keprofesian, kepemimpinan, dan pengabdian mahasiswa.
                    </p>
                </div>
            </section>

            {/* ================= PERAN & FUNGSI ================= */}
            <section className="py-14 bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7 space-y-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                                Tentang HMTM TAU
                            </span>
                            <h2 className="text-2xl font-extrabold text-[#0b2545]">
                                Wadah Sinergi Mahasiswa Teknik Perminyakan
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                HMTM berperan menjembatani aspirasi mahasiswa dengan pengelola Program Studi S1 Teknik Perminyakan di Universitas Tanri Abeng University, sekaligus melatih kesiapan mahasiswa menghadapi tantangan teknis dan manajerial di industri energi.
                            </p>
                        </div>

                        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                                <p className="text-2xl font-black text-[#0b2545]">5</p>
                                <p className="text-xs text-slate-600 mt-1">
                                    Struktur Inti & Divisi Kerja Kabinet
                                </p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                                <p className="text-2xl font-black text-amber-600">HSE</p>
                                <p className="text-xs text-slate-600 mt-1">
                                    Budaya Keselamatan sebagai Prioritas Utama
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= STRUKTUR DIVISI ================= */}
            <section className="py-14 bg-slate-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                            Struktur Kepengurusan
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#0b2545] mt-1">
                            Divisi & Bidang Kerja HMTM
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {divisions.map((div) => (
                            <div
                                key={div.code}
                                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                            >
                                <span className="inline-block bg-[#0b2545] text-amber-400 text-[11px] font-bold px-2.5 py-0.5 rounded mb-3">
                                    {div.code}
                                </span>
                                <h3 className="text-lg font-extrabold text-[#0b2545]">
                                    {div.name}
                                </h3>
                                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                    {div.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= PROGRAM KERJA UNGGULAN ================= */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                                Agenda & Kegiatan
                            </span>
                            <h2 className="text-2xl font-extrabold text-[#0b2545] mt-1">
                                Program Kerja Unggulan
                            </h2>
                        </div>
                        <Link
                            href="/berita"
                            className="text-xs font-bold text-[#0b2545] hover:text-amber-600 transition"
                        >
                            Lihat Dokumentasi Kegiatan di Berita →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {workPrograms.map((prog) => (
                            <div
                                key={prog.title}
                                className="bg-slate-50 border border-slate-200 rounded-2xl p-6"
                            >
                                <span className="inline-block bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded mb-2">
                                    {prog.category}
                                </span>
                                <h3 className="text-lg font-extrabold text-[#0b2545]">
                                    {prog.title}
                                </h3>
                                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                    {prog.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}