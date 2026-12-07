import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    category: string;
    published_at?: string | null;
    content: string;
    image?: string | null;
}

interface Props {
    news: NewsItem;
    relatedNews?: NewsItem[];
}

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export default function NewsShow({ news, relatedNews = [] }: Props) {
    const coverUrl = resolveStorageUrl(news.image);

    return (
        <PublicLayout>
            <Head title={`${news.title} | Teknik Perminyakan TAU`} />

            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                <div className="space-y-3">
                    <Link
                        href="/berita"
                        className="inline-flex items-center text-xs font-bold text-[#0b2545] hover:text-amber-600"
                    >
                        ← Kembali ke Daftar Berita
                    </Link>

                    <div className="flex items-center gap-3">
                        <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-lg">
                            {news.category}
                        </span>
                        {news.published_at && (
                            <span className="text-xs font-semibold text-slate-500">
                                {new Date(news.published_at).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </span>
                        )}
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0b2545] leading-tight">
                        {news.title}
                    </h1>
                </div>

                {coverUrl && (
                    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                        <img
                            src={coverUrl}
                            alt={news.title}
                            className="w-full max-h-[480px] object-cover"
                        />
                    </div>
                )}

                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {news.content}
                </div>

                {relatedNews.length > 0 && (
                    <div className="pt-6 border-t border-slate-200 space-y-4">
                        <h2 className="text-lg font-extrabold text-[#0b2545]">
                            Berita Terkait Lainnya
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {relatedNews.map((rel) => {
                                const relImg = resolveStorageUrl(rel.image);
                                return (
                                    <Link
                                        key={rel.id}
                                        href={`/berita/${rel.slug}`}
                                        className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition"
                                    >
                                        {relImg && (
                                            <img
                                                src={relImg}
                                                alt={rel.title}
                                                className="w-full h-32 object-cover"
                                            />
                                        )}
                                        <div className="p-3.5">
                                            <span className="text-[10px] font-bold text-amber-700 uppercase">
                                                {rel.category}
                                            </span>
                                            <h3 className="text-xs font-extrabold text-[#0b2545] mt-1 line-clamp-2">
                                                {rel.title}
                                            </h3>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </article>
        </PublicLayout>
    );
}