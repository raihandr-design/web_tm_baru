import React from 'react';
import { Link } from '@inertiajs/react';
import Navbar from '../components/Navbar';

interface PublicLayoutProps {
    children: React.ReactNode;
    imageSrc?: string;
}

export default function PublicLayout({
    children,
    imageSrc = '/images/images.jpg',
}: PublicLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            {/* Navbar dengan Foto/Logo Menggantikan "TM" */}
            <Navbar imageSrc={imageSrc} />

            {/* Konten Halaman */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="bg-[#0b2545] text-slate-300 border-t-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <div>
                        <p className="font-extrabold text-white uppercase tracking-wide">
                            Program Studi S1 Teknik Perminyakan
                        </p>
                        <p className="text-slate-400 mt-0.5">
                            Universitas Tanri Abeng • Portal Akademik & Informasi Prodi
                        </p>
                    </div>

                    <div className="flex items-center gap-4 font-semibold">
                        <Link href="/kurikulum" className="hover:text-amber-400 transition">
                            Kurikulum
                        </Link>
                        <Link href="/laboratorium" className="hover:text-amber-400 transition">
                            Laboratorium
                        </Link>
                        <Link href="/berita" className="hover:text-amber-400 transition">
                            Berita
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}