import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface ProfileData {
    vision?: string | null;
    missions?: string | null;
    accreditation_status?: string | null;
    accreditation_note?: string | null;
}

interface StructureItem {
    id: number;
    position: string;
    official_name?: string | null;
    scope: string;
    order?: number;
}

interface VisiMisiPageProps {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    profile?: ProfileData | null;
    structures?: StructureItem[];
}

const defaultVision =
    'Menjadi program studi sarjana Teknik Perminyakan yang unggul dalam rekayasa eksplorasi, pemboran, produksi migas, dan energi panas bumi yang berstandar keselamatan industri serta berdaya saing di Universitas Tanri Abeng University.';

const defaultMissions = [
    'Menyelenggarakan pendidikan sarjana Teknik Perminyakan yang berkualitas, terstruktur, dan relevan dengan kebutuhan industri migas serta energi berkelanjutan.',
    'Melaksanakan praktikum laboratorium dan riset terapan di bidang karakterisasi batuan dan fluida reservoir, teknik pemboran, serta teknik produksi.',
    'Membina budaya keselamatan kerja (HSE), etika profesi keteknikan, dan kepemimpinan mahasiswa di lingkungan Universitas Tanri Abeng University.',
    'Menjalin kemitraan akademik, industri, dan jejaring alumni untuk mendukung magang, penelitian, serta penyerapan lulusan.',
];

const defaultStructures: StructureItem[] = [
    {
        id: 1,
        position: 'Ketua Program Studi S1 Teknik Perminyakan',
        scope: 'Koordinasi kurikulum, mutu akademik, pengembangan dosen, dan kerja sama institusi.',
    },
    {
        id: 2,
        position: 'Sekretaris Program Studi',
        scope: 'Administrasi akademik, penjadwalan perkuliahan, evaluasi studi, dan layanan mahasiswa.',
    },
    {
        id: 3,
        position: 'Koordinator Laboratorium & Praktikum',
        scope: 'Pengelolaan modul praktikum, kalibrasi peralatan, dan standar keselamatan laboratorium.',
    },
    {
        id: 4,
        position: 'Pembina Kemahasiswaan & Alumni',
        scope: 'Pendampingan HMTM, kompetisi keteknikan, karier, dan pelacakan alumni.',
    },
];

export default function VisiMisiIndex({
    auth,
    profile,
    structures = [],
}: VisiMisiPageProps) {
    const activeVision = profile?.vision?.trim() ? profile.vision : defaultVision;

    const parsedMissions = profile?.missions
        ? profile.missions
              .split(/\r?\n/)
              .map((line) => line.replace(/^[-*•\d.]+\s*/, '').trim())
              .filter(Boolean)
        : [];
    const activeMissions = parsedMissions.length > 0 ? parsedMissions : defaultMissions;
    const activeStructures = structures.length > 0 ? structures : defaultStructures;

    return (
        <PublicLayout auth={auth}>
            <Head title="Visi, Misi & Struktur Organisasi" />

            {/* HERO HEADER */}
            <section className="bg-[#283618] text-white py-14 sm:py-16 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-semibold mb-3">
                        <Link href="/" className="hover:underline">Beranda</Link>
                        <span>/</span>
                        <Link href="/profil" className="hover:underline">Profil</Link>
                        <span>/</span>
                        <span className="text-slate-300">Visi &amp; Misi</span>
                    </div>

                    <span className="inline-block bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                        Arah Keilmuan &amp; Tata Kelola • Universitas Tanri Abeng University
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-4xl">
                        Visi, Misi &amp; Struktur Organisasi Prodi
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
                        Landasan pengembangan pendidikan, penelitian terapan, tata kelola organisasi, dan penjaminan mutu Program Studi S1 Teknik Perminyakan.
                    </p>
                </div>
            </section>

            {/* VISI & MISI */}
            <section className="py-14 bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-5">
                            <div className="bg-[#283618] text-white rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                                        Visi Program Studi
                                    </span>
                                    <h2 className="text-xl font-extrabold mt-2">
                                        Visi Keilmuan S1 Teknik Perminyakan
                                    </h2>
                                    <p className="text-sm text-slate-200 leading-relaxed mt-4 whitespace-pre-line">
                                        {activeVision}
                                    </p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-white/10 text-xs text-amber-300 font-semibold">
                                    Jenjang: Sarjana (S1) • Gelar: Sarjana Teknik (S.T.)
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
                                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                                    Misi Program Studi
                                </span>
                                <h2 className="text-xl font-extrabold text-[#283618] mt-1 mb-5">
                                    Langkah Strategis Pendidikan &amp; Riset
                                </h2>
                                <ol className="space-y-3.5">
                                    {activeMissions.map((mission, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-3.5 bg-white border border-slate-200/80 rounded-xl p-4"
                                        >
                                            <span className="w-7 h-7 rounded-lg bg-[#283618] text-amber-400 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <p className="text-sm text-slate-700 leading-relaxed">
                                                {mission}
                                            </p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* STRUKTUR ORGANISASI */}
            <section className="py-14 bg-slate-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                            Tata Kelola Akademik
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#283618] mt-1">
                            Struktur Organisasi Program Studi
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeStructures.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                            >
                                <span className="inline-block bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded mb-2">
                                    Unit Pengelola Prodi
                                </span>
                                <h3 className="text-lg font-extrabold text-[#283618]">
                                    {item.position}
                                </h3>
                                {item.official_name && (
                                    <p className="text-xs font-bold text-amber-700 mt-1">
                                        {item.official_name}
                                    </p>
                                )}
                                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                    {item.scope}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AKREDITASI */}
            <section id="akreditasi" className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-3xl">
                            <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                                {profile?.accreditation_status || 'Penjaminan Mutu Internal & Eksternal'}
                            </span>
                            <h2 className="text-xl font-extrabold text-[#283618]">
                                Akreditasi &amp; Standar Kurikulum OBE
                            </h2>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {profile?.accreditation_note?.trim() ||
                                    'Program Studi S1 Teknik Perminyakan menerapkan sistem penjaminan mutu akademik berkala, evaluasi Capaian Pembelajaran Lulusan (CPL), serta penyelarasan kurikulum berbasis luaran (Outcome-Based Education) dengan beban 144 SKS.'}
                            </p>
                        </div>

                        <Link
                            href="/kurikulum"
                            className="bg-[#283618] hover:bg-[#3a4f23] hover:text-amber-300 text-amber-400 font-bold text-xs px-5 py-3 rounded-xl transition shrink-0"
                        >
                            Lihat Kurikulum →
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}