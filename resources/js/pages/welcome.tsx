import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../layouts/PublicLayout';

interface SliderItem {
    id: number;
    badge_text?: string | null;
    badge?: string | null;
    title?: string | null;
    subtitle?: string | null;
    description?: string | null;
    image_path?: string | null;
    image?: string | null;
    primary_button_text?: string | null;
    primary_button_url?: string | null;
    secondary_button_text?: string | null;
    secondary_button_url?: string | null;
    is_active?: boolean | number | null;
}

interface ProdiProfile {
    accreditation?: string | null;
    degree_title?: string | null;
    overview?: string | null;
    vision?: string | null;
}

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt?: string | null;
    published_at?: string | null;
    published_date?: string | null;
    content: string;
    image?: string | null;
}

interface LabItem {
    id: number;
    name: string;
    code?: string | null;
    slug: string;
    description: string;
    head_of_lab?: string | null;
    image?: string | null;
}

interface LecturerItem {
    id: number;
    name: string;
    role: string;
    expertise: string;
    photo?: string | null;
}

interface AlumniItem {
    id: number;
    name: string;
    graduation_year?: string | null;
    sector: string;
    role_title: string;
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
    sliders?: SliderItem[];
    profile?: ProdiProfile | null;
    latestNews?: NewsItem[];
    laboratories?: LabItem[];
    lecturers?: LecturerItem[];
    alumniList?: AlumniItem[];
}

function resolveStorageUrl(path?: string | null): string | null {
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

function formatDate(dateString?: string | null): string {
    if (!dateString) return 'Terbaru';
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return dateString;
    return parsed.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

const AUTO_SLIDE_INTERVAL_MS = 5000;

export default function Welcome({
    auth,
    sliders = [],
    profile,
    latestNews = [],
    laboratories = [],
    alumniList = [],
}: Props) {
    const activeSliders = sliders.filter((item) => {
        if (item.is_active === undefined || item.is_active === null) return true;
        return Boolean(item.is_active);
    });

    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [selectedAlumni, setSelectedAlumni] = useState<AlumniItem | null>(null);

    const totalSlides = activeSliders.length;

    useEffect(() => {
        if (activeIndex >= totalSlides) {
            setActiveIndex(0);
        }
    }, [totalSlides, activeIndex]);

    // Bergerak otomatis setiap 5 detik bila ada lebih dari 1 slide dan tidak sedang di-hover
    useEffect(() => {
        if (totalSlides <= 1 || isPaused) return;

        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % totalSlides);
        }, AUTO_SLIDE_INTERVAL_MS);

        return () => window.clearInterval(timer);
    }, [totalSlides, isPaused]);

    const currentSlide = totalSlides > 0 ? activeSliders[activeIndex] : undefined;

    const overviewFallback =
        profile?.overview ||
        'Program Studi S1 Teknik Perminyakan Universitas Tanri Abeng (TAU) mempersiapkan insinyur migas dan energi yang kompeten di bidang eksplorasi, pemboran, produksi, manajemen reservoir, serta keberlanjutan energi.';

    const heroTitle = currentSlide?.title?.trim() || 'Rekayasa Migas & Energi';
    const heroHighlight = currentSlide?.title?.trim() ? '' : 'Berbasis Industri';
    const heroDescription =
        currentSlide?.description?.trim() ||
        currentSlide?.subtitle?.trim() ||
        overviewFallback;

    const slideImageUrl = resolveStorageUrl(currentSlide?.image_path ?? currentSlide?.image);
    const selectedAlumniPhoto = resolveStorageUrl(selectedAlumni?.photo);
    const selectedAlumniQuote =
        selectedAlumni?.summary?.trim() ||
        selectedAlumni?.testimonial?.trim() ||
        selectedAlumni?.bio?.trim() ||
        null;

    const highlights = [
        {
            number: '01',
            title: profile?.degree_title || 'S.T.',
            desc: 'Gelar akademik Sarjana Teknik Perminyakan',
            href: '/profil',
        },
        {
            number: '02',
            title: laboratories.length > 0 ? `${laboratories.length}+ Lab` : 'Praktikum',
            desc: 'Pengujian fluida, batuan, pemboran & reservoir',
            href: '/laboratorium',
        },
        {
            number: '03',
            title: 'HMTM TAU',
            desc: 'Wadah pengembangan keprofesian & kepemimpinan mahasiswa',
            href: '/organisasi',
        },
        {
            number: '04',
            title: 'Jejaring Alumni',
            desc: 'Berkarier di sektor hulu migas & jasa energi',
            href: '/alumni',
        },
    ];

    return (
        <PublicLayout auth={auth}>
            <Head title="S1 Teknik Perminyakan | Universitas Tanri Abeng" />

            {/* 1. Hero Banner Otomatis Tanpa Label Penghitung & Indikator di Samping */}
            <section
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative bg-[#0b2545] text-white py-16 sm:py-24 border-b-4 border-amber-400 overflow-hidden"
            >
                {slideImageUrl && (
                    <>
                        <img
                            src={slideImageUrl}
                            alt={heroTitle}
                            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2545]/95 via-[#0b2545]/80 to-[#0b2545]/55" />
                    </>
                )}

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                    <div className="max-w-3xl space-y-5">
                        <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12]">
                            {heroTitle}{' '}
                            {heroHighlight && (
                                <span className="text-amber-400">{heroHighlight}</span>
                            )}
                        </h1>

                        <p className="text-slate-200 text-sm sm:text-lg leading-relaxed max-w-2xl">
                            {heroDescription}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3">
                            <Link
                                href="/sejarah"
                                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#0b2545] font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition shadow-lg"
                            >
                                Sejarah →
                            </Link>

                            <a
                                href="https://register.tau.ac.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition backdrop-blur-xs"
                            >
                                Daftar Sekarang 
                            </a>
                        </div>
                    </div>

                    {/* Tombol Indikator di Samping */}
                    {totalSlides > 1 && (
                        <div className="flex sm:flex-col items-center gap-2.5 self-start sm:self-center">
                            {activeSliders.map((slide, idx) => (
                                <button
                                    key={slide.id ?? idx}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Tampilan ${idx + 1}`}
                                    className={`rounded-full transition-all cursor-pointer ${
                                        idx === activeIndex
                                            ? 'w-8 h-2.5 sm:w-2.5 sm:h-8 bg-amber-400'
                                            : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/75'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* 1b. Strip Sorotan Putih di Bawah Banner */}
            <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {highlights.map((item) => (
                        <Link
                            key={item.number}
                            href={item.href}
                            className="group bg-white hover:bg-amber-50/40 text-[#283618] border border-slate-200 hover:border-amber-400 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-2.5"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-extrabold tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-lg">
                                    {item.number}
                                </span>
                                <span className="text-[#283618] group-hover:text-amber-700 text-xs font-extrabold group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </div>
                            <div>
                                <h2 className="text-lg sm:text-xl font-extrabold text-[#283618] group-hover:text-[#3a4f23] transition">
                                    {item.title}
                                </h2>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* 2. Alumni (Hijau Zaitun Gelap) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                        <span className="inline-block bg-[#283618]/10 text-[#283618] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                            Jejak Lulusan
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#283618] mt-2">
                            Profil Alumni
                        </h2>
                    </div>
                    <Link
                        href="/alumni"
                        className="inline-flex items-center gap-1.5 bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
                    >
                        Lihat Semua Alumni →
                    </Link>
                </div>

                {alumniList.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                        <p className="text-sm font-bold text-[#283618]">
                            Belum ada profil alumni yang ditampilkan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Tambahkan data dan foto alumni melalui Panel Admin → Alumni.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {alumniList.map((alum) => {
                            const alumPhoto = resolveStorageUrl(alum.photo);

                            return (
                                <article
                                    key={alum.id}
                                    onClick={() => setSelectedAlumni(alum)}
                                    className="group bg-white border border-slate-200 hover:border-[#283618]/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col cursor-pointer"
                                >
                                    <div className="relative h-56 bg-slate-100 overflow-hidden">
                                        {alumPhoto ? (
                                            <img
                                                src={alumPhoto}
                                                alt={alum.name}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-2xl flex items-center justify-center">
                                                {getInitials(alum.name) || 'AL'}
                                            </div>
                                        )}
                                        <span className="absolute top-3 left-3 bg-[#283618]/95 text-amber-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg shadow-sm">
                                            {alum.sector}
                                            {alum.graduation_year ? ` • ${alum.graduation_year}` : ''}
                                        </span>
                                    </div>

                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                        <div>
                                            <h3 className="text-base font-extrabold text-[#283618] group-hover:text-[#3a4f23] line-clamp-1">
                                                {alum.name}
                                            </h3>
                                            <p className="text-xs font-bold text-amber-700 mt-0.5 line-clamp-1">
                                                {alum.role_title}
                                            </p>
                                            {alum.company && (
                                                <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                                                    {alum.company}
                                                </p>
                                            )}
                                        </div>
                                        <span className="text-[11px] font-extrabold text-[#283618] group-hover:text-amber-700 transition">
                                            Lihat Foto &amp; Detail →
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Modal Preview Foto & Detail Alumni */}
            {selectedAlumni && (
                <div
                    onClick={() => setSelectedAlumni(null)}
                    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
                    >
                        <div className="relative h-72 bg-slate-900 shrink-0">
                            {selectedAlumniPhoto ? (
                                <img
                                    src={selectedAlumniPhoto}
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
                                className="absolute top-3 right-3 bg-[#283618]/95 text-white hover:text-amber-300 text-xs font-extrabold px-3 py-1.5 rounded-lg cursor-pointer"
                            >
                                Tutup ✕
                            </button>
                        </div>

                        <div className="p-5 space-y-3 overflow-y-auto">
                            <span className="inline-block text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded">
                                {selectedAlumni.sector}
                                {selectedAlumni.graduation_year
                                    ? ` • Angkatan ${selectedAlumni.graduation_year}`
                                    : ''}
                            </span>
                            <h3 className="text-lg font-extrabold text-[#283618]">
                                {selectedAlumni.name}
                            </h3>
                            <p className="text-xs font-bold text-amber-700">
                                {selectedAlumni.role_title}
                            </p>
                            {selectedAlumni.company && (
                                <p className="text-xs text-slate-600 font-medium">
                                    {selectedAlumni.company}
                                </p>
                            )}
                            {selectedAlumniQuote && (
                                <div className="pt-3 border-t border-slate-200 space-y-1">
                                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#283618]">
                                        Ringkasan &amp; Testimoni
                                    </p>
                                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                                        &ldquo;{selectedAlumniQuote}&rdquo;
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Laboratorium (Hijau Zaitun Gelap) */}
            <section className="bg-[#283618]/[0.04] border-y border-[#283618]/15 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#283618]/15 pb-4">
                        <div>
                            <span className="inline-block bg-[#283618]/10 text-[#283618] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                                Sarana &amp; Praktikum
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#283618] mt-2">
                                Laboratorium Teknik Perminyakan
                            </h2>
                        </div>
                        <Link
                            href="/laboratorium"
                            className="inline-flex items-center gap-1.5 bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
                        >
                            Semua Laboratorium →
                        </Link>
                    </div>

                    {laboratories.length === 0 ? (
                        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                            <p className="text-sm font-bold text-[#283618]">
                                Data laboratorium belum tersedia.
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                Tambahkan laboratorium dan foto fasilitas melalui Panel Admin → Laboratorium.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {laboratories.map((lab) => {
                                const labImg = resolveStorageUrl(lab.image);

                                return (
                                    <div
                                        key={lab.id}
                                        className="group bg-white border border-slate-200 hover:border-[#283618]/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
                                    >
                                        <Link
                                            href={`/laboratorium/${lab.slug}`}
                                            className="block relative h-48 bg-slate-100 overflow-hidden"
                                        >
                                            {labImg ? (
                                                <img
                                                    src={labImg}
                                                    alt={lab.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-sm flex items-center justify-center">
                                                    {lab.code || 'LAB-TM'}
                                                </div>
                                            )}
                                            {lab.code && (
                                                <span className="absolute top-3 left-3 bg-[#283618]/95 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                                                    {lab.code}
                                                </span>
                                            )}
                                        </Link>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                            <div>
                                                <Link href={`/laboratorium/${lab.slug}`}>
                                                    <h3 className="text-base font-extrabold text-[#283618] hover:text-amber-700 transition">
                                                        {lab.name}
                                                    </h3>
                                                </Link>
                                                {lab.head_of_lab && (
                                                    <p className="text-[11px] font-bold text-amber-700 mt-1">
                                                        PJ Lab: {lab.head_of_lab}
                                                    </p>
                                                )}
                                                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                                                    {lab.description}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/laboratorium/${lab.slug}`}
                                                className="text-xs font-extrabold text-[#283618] hover:text-amber-700 transition pt-2 border-t border-slate-100"
                                            >
                                                Detail &amp; Modul Praktikum →
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* 4. Berita (Hijau Zaitun Gelap) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                        <span className="inline-block bg-[#283618]/10 text-[#283618] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                            Kabar Program Studi
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#283618] mt-2">
                            Berita &amp; Agenda Terbaru
                        </h2>
                    </div>
                    <Link
                        href="/berita"
                        className="inline-flex items-center gap-1.5 bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
                    >
                        Lihat Semua Berita →
                    </Link>
                </div>

                {latestNews.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                        <p className="text-sm font-bold text-[#283618]">
                            Belum ada berita terbaru yang dipublikasikan.
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Tambahkan berita dan foto sampul melalui Panel Admin → Berita &amp; Agenda.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {latestNews.map((item) => {
                            const imgUrl = resolveStorageUrl(item.image);
                            const dateText = formatDate(item.published_at || item.published_date);

                            return (
                                <article
                                    key={item.id}
                                    className="group bg-white border border-slate-200 hover:border-[#283618]/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
                                >
                                    <Link
                                        href={`/berita/${item.slug}`}
                                        className="block relative h-48 bg-slate-100 overflow-hidden"
                                    >
                                        {imgUrl ? (
                                            <img
                                                src={imgUrl}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-[#283618] to-[#3a4f23] text-amber-400 font-extrabold text-xs flex items-center justify-center p-4 text-center">
                                                Teknik Perminyakan TAU
                                            </div>
                                        )}
                                        <span className="absolute top-3 left-3 bg-[#283618]/95 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                                            {item.category}
                                        </span>
                                    </Link>

                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                        <div>
                                            <p className="text-[11px] font-semibold text-slate-400">
                                                {dateText}
                                            </p>
                                            <Link href={`/berita/${item.slug}`}>
                                                <h3 className="text-base font-extrabold text-[#283618] hover:text-amber-700 transition mt-1 line-clamp-2">
                                                    {item.title}
                                                </h3>
                                            </Link>
                                            <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                                                {item.excerpt || item.content}
                                            </p>
                                        </div>

                                        <Link
                                            href={`/berita/${item.slug}`}
                                            className="text-xs font-extrabold text-[#283618] hover:text-amber-700 transition pt-2 border-t border-slate-100"
                                        >
                                            Baca Selengkapnya →
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}