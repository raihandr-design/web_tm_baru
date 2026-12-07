import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface HistoryItem {
    id: number;
    year_label: string;
    title: string;
    description: string;
    image?: string | null;
    sort_order: number;
    is_active: boolean;
}

interface Props {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    histories?: HistoryItem[];
}

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    return `/storage/${path.replace(/^public\//, '')}`;
}

export default function SejarahIndex({ auth, histories = [] }: Props) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Sejarah Program Studi | S1 Teknik Perminyakan TAU" />

            {/* Header Hero */}
            <section className="bg-[#283618] text-white py-14 border-b-4 border-amber-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-amber-400">
                        Perjalanan &amp; Tonggak Capaian
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Sejarah S1 Teknik Perminyakan
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                        Catatan perkembangan Program Studi S1 Teknik Perminyakan Fakultas Teknik
                        Universitas Tanri Abeng University dari masa pendirian hingga penguatan
                        kompetensi industri energi.
                    </p>
                </div>
            </section>

            {/* Timeline Sejarah */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                {histories.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                        <p className="text-base font-extrabold text-[#283618]">
                            Data sejarah belum tersedia.
                        </p>
                        <p className="text-xs text-slate-500">
                            Silakan tambahkan linimasa sejarah melalui halaman Admin Sejarah.
                        </p>
                    </div>
                ) : (
                    <div className="relative border-l-2 border-[#283618]/25 ml-3 sm:ml-6 space-y-10">
                        {histories.map((item) => {
                            const imageUrl = resolveStorageUrl(item.image);

                            return (
                                <article key={item.id} className="relative pl-7 sm:pl-10">
                                    <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-amber-400 border-4 border-[#283618]" />

                                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                                        <div className="grid grid-cols-1 md:grid-cols-12">
                                            {imageUrl && (
                                                <div className="md:col-span-4 bg-slate-100 min-h-48">
                                                    <img
                                                        src={imageUrl}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            )}

                                            <div
                                                className={`${
                                                    imageUrl ? 'md:col-span-8' : 'md:col-span-12'
                                                } p-6 space-y-2.5`}
                                            >
                                                <span className="inline-block bg-[#283618] text-amber-400 text-xs font-extrabold px-3 py-1 rounded-lg">
                                                    {item.year_label}
                                                </span>
                                                <h2 className="text-xl font-extrabold text-[#283618]">
                                                    {item.title}
                                                </h2>
                                                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
                    <Link
                        href="/profil"
                        className="text-xs font-extrabold text-[#283618] hover:text-amber-600"
                    >
                        ← Kembali ke Profil Prodi
                    </Link>
                    <Link
                        href="/visi-misi"
                        className="bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-xl transition"
                    >
                        Lihat Visi &amp; Misi →
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}