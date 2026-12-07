import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../layouts/PublicLayout';

interface LabItem {
    id: number;
    name: string;
    code?: string | null;
    slug: string;
    description: string;
    head_of_lab?: string | null;
    equipment?: string | null;
    modules?: string | null;
    safety_notes?: string | null;
    image?: string | null;
}

interface Props {
    laboratory: LabItem;
    otherLaboratories?: LabItem[];
}

function resolveStorageUrl(path?: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export default function LaboratoryShow({ laboratory, otherLaboratories = [] }: Props) {
    const imageUrl = resolveStorageUrl(laboratory.image);

    const moduleList = laboratory.modules
        ? laboratory.modules.split('\n').filter((line) => line.trim() !== '')
        : [];

    const equipmentList = laboratory.equipment
        ? laboratory.equipment.split('\n').filter((line) => line.trim() !== '')
        : [];

    return (
        <PublicLayout>
            <Head title={`${laboratory.name} | Laboratorium Teknik Perminyakan TAU`} />

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                <Link
                    href="/laboratorium"
                    className="inline-flex items-center text-xs font-bold text-[#0b2545] hover:text-amber-600"
                >
                    ← Kembali ke Daftar Laboratorium
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={laboratory.name}
                                className="w-full h-80 sm:h-96 object-cover rounded-2xl border border-slate-200 shadow-sm"
                            />
                        ) : (
                            <div className="w-full h-80 rounded-2xl bg-[#0b2545] text-white flex flex-col items-center justify-center p-6 text-center">
                                <span className="text-amber-400 font-extrabold text-lg">
                                    {laboratory.code || 'LABORATORIUM'}
                                </span>
                                <p className="text-sm text-slate-300 mt-2">{laboratory.name}</p>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                        {laboratory.code && (
                            <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-lg">
                                {laboratory.code}
                            </span>
                        )}
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b2545]">
                            {laboratory.name}
                        </h1>
                        {laboratory.head_of_lab && (
                            <p className="text-sm font-bold text-slate-600">
                                Penanggung Jawab Lab:{' '}
                                <span className="text-[#0b2545]">{laboratory.head_of_lab}</span>
                            </p>
                        )}
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                            {laboratory.description}
                        </p>

                        {laboratory.safety_notes && (
                            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
                                <p className="text-xs font-extrabold text-amber-900 uppercase">
                                    Standar Keselamatan Kerja (HSE / K3 Lab)
                                </p>
                                <p className="text-xs text-amber-800 mt-1">
                                    {laboratory.safety_notes}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                        <h2 className="text-base font-extrabold text-[#0b2545]">
                            Daftar Modul Praktikum
                        </h2>
                        {moduleList.length > 0 ? (
                            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                                {moduleList.map((mod, idx) => (
                                    <li key={idx}>{mod}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-slate-500">
                                Daftar modul praktikum belum ditambahkan oleh admin.
                            </p>
                        )}
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                        <h2 className="text-base font-extrabold text-[#0b2545]">
                            Peralatan & Instrumen Utama
                        </h2>
                        {equipmentList.length > 0 ? (
                            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                                {equipmentList.map((eq, idx) => (
                                    <li key={idx}>{eq}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-slate-500">
                                Daftar peralatan utama belum ditambahkan oleh admin.
                            </p>
                        )}
                    </div>
                </div>

                {otherLaboratories.length > 0 && (
                    <div className="pt-6 border-t border-slate-200 space-y-4">
                        <h2 className="text-lg font-extrabold text-[#0b2545]">
                            Laboratorium Lainnya
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {otherLaboratories.map((other) => {
                                const thumb = resolveStorageUrl(other.image);
                                return (
                                    <Link
                                        key={other.id}
                                        href={`/laboratorium/${other.slug}`}
                                        className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition"
                                    >
                                        {thumb && (
                                            <img
                                                src={thumb}
                                                alt={other.name}
                                                className="w-full h-32 object-cover"
                                            />
                                        )}
                                        <div className="p-3.5">
                                            <h3 className="text-xs font-extrabold text-[#0b2545]">
                                                {other.name}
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