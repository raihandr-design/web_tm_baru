import React, { ReactNode, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
}

interface NavItem {
    label: string;
    href: string;
    matchPrefix: string;
    exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [

    { label: 'Profil', href: '/admin/profil', matchPrefix: '/admin/profil' },
    { label: 'Dosen', href: '/admin/dosen', matchPrefix: '/admin/dosen' },
    { label: 'Sejarah', href: '/admin/sejarah', matchPrefix: '/admin/sejarah' },
    { label: 'Slider Beranda', href: '/admin/sliders', matchPrefix: '/admin/sliders' },
    { label: 'Laboratorium', href: '/admin/laboratorium', matchPrefix: '/admin/laboratorium' },
    { label: 'Kurikulum', href: '/admin/kurikulum', matchPrefix: '/admin/kurikulum' },
    { label: 'Berita & Agenda', href: '/admin/berita', matchPrefix: '/admin/berita' },
    { label: 'Organisasi', href: '/admin/organisasi', matchPrefix: '/admin/organisasi' },
];

export default function AdminLayout({ children, title }: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const page = usePage<{ auth?: { user?: { name?: string; email?: string } | null } }>();
    const currentUrl = page.url || '';
    const user = page.props.auth?.user;

    const isActive = (item: NavItem) => {
        if (item.exact) {
            return currentUrl === item.href || currentUrl.startsWith(`${item.href}?`);
        }
        return currentUrl.startsWith(item.matchPrefix);
    };

    return (
        <div className="min-h-screen flex bg-slate-50 text-slate-800 font-sans">
            {/* Overlay Mobile */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-30 bg-black/50 lg:hidden"
                />
            )}

            {/* Sidebar Hijau Zaitun Gelap */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#283618] text-slate-200 border-r border-[#1a2410] flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div>
                    {/* Brand Sidebar */}
                    <div className="h-16 px-5 bg-[#1e2912] border-b border-white/10 flex items-center justify-between">
                        <Link
                            href="/admin/dashboard"
                            onClick={() => setSidebarOpen(false)}
                            className="leading-tight"
                        >
                            <span className="block text-sm font-extrabold text-white tracking-wide">
                                ADMIN PERMINYAKAN
                            </span>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-400">
                                S1 Teknik Perminyakan • TAU
                            </span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Tutup Sidebar"
                            className="lg:hidden text-slate-300 hover:text-white text-sm font-bold px-2 py-1"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Daftar Menu Sidebar */}
                    <nav className="p-3 space-y-1 text-sm font-semibold">
                        {NAV_ITEMS.map((item) => {
                            const active = isActive(item);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
                                        active
                                            ? 'bg-amber-400 text-[#283618] font-extrabold shadow-sm'
                                            : 'text-slate-200 hover:bg-[#3a4f23] hover:text-white'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    {active && <span className="text-xs font-black">→</span>}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer Sidebar */}
                <div className="p-4 bg-[#1e2912] border-t border-white/10 space-y-3">
                    {user && (
                        <div className="text-xs">
                            <p className="font-bold text-white truncate">{user.name}</p>
                            {user.email && (
                                <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                            )}
                        </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                        <Link
                            href="/"
                            className="flex-1 text-center bg-white/10 hover:bg-white/20 text-amber-300 font-bold text-xs py-2 px-3 rounded-lg transition"
                        >
                            Lihat Website
                        </Link>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            type="button"
                            className="bg-rose-950/70 hover:bg-rose-900 text-rose-200 font-bold text-xs py-2 px-3 rounded-lg transition"
                        >
                            Keluar
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Area Konten Utama */}
            <div className="flex-1 min-w-0 flex flex-col">
                <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-20">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            aria-label="Buka Menu Sidebar"
                            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-[#283618] hover:bg-slate-100 font-bold"
                        >
                            ☰
                        </button>
                        <span className="text-sm font-extrabold text-[#283618]">
                            {title || 'Panel Administrasi S1 Teknik Perminyakan'}
                        </span>
                    </div>

                    <Link
                        href="/sejarah"
                        className="text-xs font-extrabold text-[#283618] hover:text-amber-600 transition"
                    >
                        Halaman Publik Sejarah →
                    </Link>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}