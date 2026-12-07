import React, { ReactNode, useState } from 'react';
import { Link } from '@inertiajs/react';

interface PublicLayoutProps {
    children: ReactNode;
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
}

export default function PublicLayout({ children, auth }: PublicLayoutProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profilOpen, setProfilOpen] = useState(false);
    const [akademikOpen, setAkademikOpen] = useState(false);
    const [mobileProfilOpen, setMobileProfilOpen] = useState(false);
    const [mobileAkademikOpen, setMobileAkademikOpen] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const closeAllMenus = () => {
        setProfilOpen(false);
        setAkademikOpen(false);
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
            {/* Top Utility Bar */}
            <div className="bg-[#283618] text-slate-200 text-xs border-b border-[#1a2410]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex justify-between items-center gap-4">
                    <span className="truncate">
                        Universitas Tanri Abeng University • Fakultas Teknik • S1 Teknik Perminyakan
                    </span>
                    <div className="shrink-0">
                        {auth?.user ? (
                            <Link
                                href="/admin/profil"
                                className="text-amber-400 font-bold hover:text-amber-300 transition"
                            >
                                Dashboard Admin ({auth.user.name}) →
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="text-amber-400 font-semibold hover:text-amber-300 transition"
                            >
                                Portal Admin →
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Navbar Putih Utama */}
            <header className="bg-white text-[#283618] sticky top-0 z-40 border-b border-slate-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center gap-4">
                    <Link href="/" onClick={closeAllMenus} className="flex items-center gap-3 shrink-0 group">
                        <div className="w-11 h-11 rounded-xl bg-[#283618] text-amber-400 flex items-center justify-center font-black text-base tracking-tight shadow-sm overflow-hidden group-hover:ring-2 group-hover:ring-amber-400 transition">
                            {!logoError ? (
                                <img
                                    src="/images/images.jpg"
                                    alt="Teknik Perminyakan TAU"
                                    onError={() => setLogoError(true)}
                                    className="w-full h-full object-cover object-center"
                                />
                            ) : (
                                <span>TM</span>
                            )}
                        </div>
                        <div className="leading-tight">
                            <span className="block font-extrabold text-base sm:text-lg text-[#283618] tracking-tight">
                                TEKNIK PERMINYAKAN
                            </span>
                            <span className="block text-[10px] sm:text-[11px] text-amber-600 font-bold uppercase tracking-wider">
                                Program Sarjana (S1) • TAU
                            </span>
                        </div>
                    </Link>

                    {/* Navigasi Desktop */}
                    <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-700">
                        <Link
                            href="/"
                            onClick={closeAllMenus}
                            className="px-3.5 py-2 rounded-lg hover:bg-slate-100 hover:text-[#283618] transition"
                        >
                            Beranda
                        </Link>

                        {/* Dropdown Profil */}
                        <div
                            className="relative"
                            onMouseEnter={() => {
                                setProfilOpen(true);
                                setAkademikOpen(false);
                            }}
                            onMouseLeave={() => setProfilOpen(false)}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setProfilOpen(!profilOpen);
                                    setAkademikOpen(false);
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg hover:bg-slate-100 hover:text-[#283618] transition"
                            >
                                <span>Profil</span>
                                <span className="text-[10px] text-slate-400">▼</span>
                            </button>

                            {profilOpen && (
                                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                                    <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2 text-sm">
                                        <Link
                                            href="/profil"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Profil Prodi &amp; Dosen
                                        </Link>
                                        <Link
                                            href="/sejarah"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Sejarah
                                        </Link>
                                        <Link
                                            href="/visi-misi"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Visi, Misi
                                        </Link>
                                        <Link
                                            href="/organisasi"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Organisasi Mahasiswa &amp; Alumni
                                        </Link>
                                        <Link
                                            href="/alumni"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Jejaring Alumni &amp; Karier
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Dropdown Akademik */}
                        <div
                            className="relative"
                            onMouseEnter={() => {
                                setAkademikOpen(true);
                                setProfilOpen(false);
                            }}
                            onMouseLeave={() => setAkademikOpen(false)}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setAkademikOpen(!akademikOpen);
                                    setProfilOpen(false);
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg hover:bg-slate-100 hover:text-[#283618] transition"
                            >
                                <span>Akademik</span>
                                <span className="text-[10px] text-slate-400">▼</span>
                            </button>

                            {akademikOpen && (
                                <div className="absolute left-0 top-full pt-1 w-60 z-50">
                                    <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2 text-sm">
                                        <Link
                                            href="/kurikulum"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Kurikulum &amp; Sebaran SKS
                                        </Link>
                                        <Link
                                            href="/laboratorium"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Laboratorium Praktikum
                                        </Link>
                                        <Link
                                            href="/visi-misi#akreditasi"
                                            onClick={closeAllMenus}
                                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-[#283618] font-medium"
                                        >
                                            Akreditasi &amp; Penjaminan Mutu
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link
                            href="/berita"
                            onClick={closeAllMenus}
                            className="px-3.5 py-2 rounded-lg hover:bg-slate-100 hover:text-[#283618] transition"
                        >
                            Berita
                        </Link>
                    </nav>

                    {/* CTA Kanan */}
                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <Link
                            href="/kurikulum"
                            className="bg-[#283618] hover:bg-amber-500 hover:text-[#283618] text-white font-bold text-xs px-4 py-2.5 rounded-lg transition"
                        >
                            Kurikulum
                        </Link>
                    </div>

                    {/* Tombol Mobile */}
                    <button
                        type="button"
                        aria-label="Buka Menu Navigasi"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#283618] hover:bg-slate-100 transition"
                    >
                        <span className="text-lg font-bold">{mobileMenuOpen ? '✕' : '☰'}</span>
                    </button>
                </div>

                {/* Drawer Navigasi Mobile */}
                {mobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1 text-sm font-semibold text-slate-700">
                        <Link href="/" onClick={closeAllMenus} className="block px-3 py-2.5 rounded-lg hover:bg-slate-50">
                            Beranda
                        </Link>

                        <div>
                            <button
                                type="button"
                                onClick={() => setMobileProfilOpen(!mobileProfilOpen)}
                                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-50"
                            >
                                <span>Profil</span>
                                <span className="text-xs text-slate-400">{mobileProfilOpen ? '▲' : '▼'}</span>
                            </button>
                            {mobileProfilOpen && (
                                <div className="pl-6 pr-3 py-1 space-y-1 text-xs font-medium text-slate-600">
                                    <Link href="/profil" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Profil Prodi &amp; Dosen
                                    </Link>
                                    <Link href="/sejarah" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Sejarah
                                    </Link>
                                    <Link href="/visi-misi" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Visi, Misi &amp; Struktur Organisasi
                                    </Link>
                                    <Link href="/organisasi" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Organisasi Mahasiswa &amp; Alumni
                                    </Link>
                                    <Link href="/alumni" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Jejaring Alumni &amp; Karier
                                    </Link>
                                </div>
                            )}
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => setMobileAkademikOpen(!mobileAkademikOpen)}
                                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-50"
                            >
                                <span>Akademik</span>
                                <span className="text-xs text-slate-400">{mobileAkademikOpen ? '▲' : '▼'}</span>
                            </button>
                            {mobileAkademikOpen && (
                                <div className="pl-6 pr-3 py-1 space-y-1 text-xs font-medium text-slate-600">
                                    <Link href="/kurikulum" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Kurikulum &amp; Sebaran SKS
                                    </Link>
                                    <Link href="/laboratorium" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Laboratorium Praktikum
                                    </Link>
                                    <Link href="/visi-misi#akreditasi" onClick={closeAllMenus} className="block py-2 hover:text-[#283618]">
                                        Akreditasi &amp; Penjaminan Mutu
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link href="/berita" onClick={closeAllMenus} className="block px-3 py-2.5 rounded-lg hover:bg-slate-50">
                            Berita
                        </Link>
                    </div>
                )}
            </header>

            <main className="flex-1 w-full">{children}</main>

            {/* Footer */}
            <footer className="bg-[#1e2912] text-slate-300 border-t border-white/10 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-white font-extrabold text-base mb-2">S1 Teknik Perminyakan</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Program Studi S1 Teknik Perminyakan, Fakultas Teknik, Universitas Tanri Abeng University.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-3">Profil</h4>
                        <ul className="space-y-2 text-xs">
                            <li><Link href="/profil" className="hover:text-white">Profil Prodi &amp; Dosen</Link></li>
                            <li><Link href="/sejarah" className="hover:text-white">Sejarah</Link></li>
                            <li><Link href="/visi-misi" className="hover:text-white">Visi, Misi &amp; Struktur</Link></li>
                            <li><Link href="/organisasi" className="hover:text-white">Organisasi Mahasiswa</Link></li>
                            <li><Link href="/alumni" className="hover:text-white">Alumni &amp; Karier</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-3">Akademik</h4>
                        <ul className="space-y-2 text-xs">
                            <li><Link href="/kurikulum" className="hover:text-white">Kurikulum &amp; Sebaran SKS</Link></li>
                            <li><Link href="/laboratorium" className="hover:text-white">Laboratorium Praktikum</Link></li>
                            <li><Link href="/berita" className="hover:text-white">Berita &amp; Agenda Prodi</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-3">Kontak Sekretariat</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Universitas Tanri Abeng University<br />
                            Jl. Swadarma Raya No. 58, Ulujami, Kec. Pesanggrahan, Kota Jakarta Selatan, DKI Jakarta 12250<br />
                            Email: prodi.perminyakan@tau.ac.id
                        </p>
                    </div>
                </div>
                <div className="bg-[#141c0b] py-4 text-center text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Program Studi S1 Teknik Perminyakan — Universitas Tanri Abeng University.
                </div>
            </footer>
        </div>
    );
}