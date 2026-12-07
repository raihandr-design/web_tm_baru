import React, { useEffect, useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface ProfileData {
    id?: number;
    vision: string;
    missions: string;
    accreditation_status?: string | null;
    accreditation_note?: string | null;
}

interface StructureItem {
    id: number;
    position: string;
    official_name?: string | null;
    scope: string;
    order: number;
}

interface AlumniItem {
    id: number;
    name: string;
    graduation_year?: string | null;
    sector: string;
    role_title: string;
    company?: string | null;
    summary?: string | null;
    photo?: string | null;
    order: number;
}

interface Props {
    initialTab?: 'visi-misi' | 'struktur' | 'alumni';
    profile?: ProfileData | null;
    structures?: StructureItem[];
    alumni?: AlumniItem[];
}

const ITEMS_PER_PAGE = 5;

function PaginationBar({
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    label,
    onPageChange,
}: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    label: string;
    onPageChange: (page: number) => void;
}) {
    if (totalItems === 0) return null;

    const startIndex = (currentPage - 1) * itemsPerPage;

    return (
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <p className="text-xs text-slate-600">
                Menampilkan{' '}
                <span className="font-bold text-[#283618]">
                    {startIndex + 1}–{Math.min(startIndex + itemsPerPage, totalItems)}
                </span>{' '}
                dari <span className="font-bold text-[#283618]">{totalItems}</span> {label}
            </p>

            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
                >
                    ← Prev
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                        key={pageNum}
                        type="button"
                        onClick={() => onPageChange(pageNum)}
                        className={`w-8 h-8 rounded-lg text-xs font-extrabold transition ${
                            currentPage === pageNum
                                ? 'bg-[#283618] text-amber-400'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                        {pageNum}
                    </button>
                ))}

                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
                >
                    Next →
                </button>
            </div>
        </div>
    );
}

export default function AdminProfileIndex({
    initialTab = 'visi-misi',
    profile,
    structures = [],
    alumni = [],
}: Props) {
    const [activeTab, setActiveTab] = useState<'visi-misi' | 'struktur' | 'alumni'>(initialTab);
    const [structurePage, setStructurePage] = useState<number>(1);
    const [alumniPage, setAlumniPage] = useState<number>(1);

    const profileForm = useForm({
        vision: profile?.vision || '',
        missions: profile?.missions || '',
        accreditation_status: profile?.accreditation_status || 'Terakreditasi Baik Sekali',
        accreditation_note: profile?.accreditation_note || '',
    });

    const structureForm = useForm({
        position: '',
        official_name: '',
        scope: '',
        order: structures.length + 1,
    });

    const alumniForm = useForm<{
        name: string;
        graduation_year: string;
        sector: string;
        role_title: string;
        company: string;
        summary: string;
        photo: File | null;
        order: number;
    }>({
        name: '',
        graduation_year: '',
        sector: '',
        role_title: '',
        company: '',
        summary: '',
        photo: null,
        order: alumni.length + 1,
    });

    const totalStructurePages = Math.max(1, Math.ceil(structures.length / ITEMS_PER_PAGE));
    const totalAlumniPages = Math.max(1, Math.ceil(alumni.length / ITEMS_PER_PAGE));

    useEffect(() => {
        if (structurePage > totalStructurePages) {
            setStructurePage(totalStructurePages);
        }
    }, [structurePage, totalStructurePages]);

    useEffect(() => {
        if (alumniPage > totalAlumniPages) {
            setAlumniPage(totalAlumniPages);
        }
    }, [alumniPage, totalAlumniPages]);

    const paginatedStructures = structures.slice(
        (structurePage - 1) * ITEMS_PER_PAGE,
        structurePage * ITEMS_PER_PAGE,
    );

    const paginatedAlumni = alumni.slice(
        (alumniPage - 1) * ITEMS_PER_PAGE,
        alumniPage * ITEMS_PER_PAGE,
    );

    const submitProfile = (e: React.FormEvent) => {
        e.preventDefault();
        profileForm.put('/admin/profil/umum', { preserveScroll: true });
    };

    const submitStructure = (e: React.FormEvent) => {
        e.preventDefault();
        structureForm.post('/admin/profil/struktur', {
            preserveScroll: true,
            onSuccess: () => structureForm.reset('position', 'official_name', 'scope'),
        });
    };

    const submitAlumni = (e: React.FormEvent) => {
        e.preventDefault();
        alumniForm.post('/admin/profil/alumni', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                alumniForm.reset(
                    'name',
                    'graduation_year',
                    'sector',
                    'role_title',
                    'company',
                    'summary',
                    'photo',
                );
            },
        });
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#283618] focus:outline-none';

    return (
        <AdminLayout title="Kelola Profil Prodi">
            <Head title="Kelola Profil Prodi" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#283618]">
                        Kelola Profil Program Studi
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Atur Visi &amp; Misi, Struktur Organisasi, serta data Alumni yang tampil di halaman publik.
                    </p>
                </div>

                {/* Navigasi Tab */}
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                    <button
                        type="button"
                        onClick={() => setActiveTab('visi-misi')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                            activeTab === 'visi-misi'
                                ? 'bg-[#283618] text-amber-400'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        Visi &amp; Misi
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('struktur')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                            activeTab === 'struktur'
                                ? 'bg-[#283618] text-amber-400'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        Struktur Organisasi ({structures.length})
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('alumni')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                            activeTab === 'alumni'
                                ? 'bg-[#283618] text-amber-400'
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        Alumni &amp; Karir ({alumni.length})
                    </button>
                </div>

                {/* TAB 1: VISI & MISI */}
                {activeTab === 'visi-misi' && (
                    <form
                        onSubmit={submitProfile}
                        className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm"
                    >
                        <div>
                            <label className="block text-xs font-bold text-[#283618] mb-1.5">
                                Visi Program Studi
                            </label>
                            <textarea
                                rows={3}
                                value={profileForm.data.vision}
                                onChange={(e) => profileForm.setData('vision', e.target.value)}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#283618] mb-1.5">
                                Misi Program Studi (1 poin per baris)
                            </label>
                            <textarea
                                rows={6}
                                value={profileForm.data.missions}
                                onChange={(e) => profileForm.setData('missions', e.target.value)}
                                placeholder="Menyelenggarakan pendidikan sarjana..."
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-[#283618] mb-1.5">
                                    Status Akreditasi
                                </label>
                                <input
                                    type="text"
                                    value={profileForm.data.accreditation_status}
                                    onChange={(e) =>
                                        profileForm.setData('accreditation_status', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#283618] mb-1.5">
                                    Catatan Penjaminan Mutu
                                </label>
                                <input
                                    type="text"
                                    value={profileForm.data.accreditation_note}
                                    onChange={(e) =>
                                        profileForm.setData('accreditation_note', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={profileForm.processing}
                            className="bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-bold text-xs px-5 py-2.5 rounded-xl transition"
                        >
                            Simpan Visi &amp; Misi
                        </button>
                    </form>
                )}

                {/* TAB 2: STRUKTUR ORGANISASI */}
                {activeTab === 'struktur' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <form
                            onSubmit={submitStructure}
                            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit shadow-sm"
                        >
                            <h2 className="text-base font-extrabold text-[#283618]">
                                Tambah Jabatan Struktur
                            </h2>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Nama Jabatan
                                </label>
                                <input
                                    type="text"
                                    value={structureForm.data.position}
                                    onChange={(e) =>
                                        structureForm.setData('position', e.target.value)
                                    }
                                    placeholder="Ketua Program Studi S1 Teknik Perminyakan"
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Nama Pejabat (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={structureForm.data.official_name}
                                    onChange={(e) =>
                                        structureForm.setData('official_name', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Ruang Lingkup Tugas
                                </label>
                                <textarea
                                    rows={3}
                                    value={structureForm.data.scope}
                                    onChange={(e) => structureForm.setData('scope', e.target.value)}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Urutan Tampil
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    value={structureForm.data.order}
                                    onChange={(e) =>
                                        structureForm.setData('order', Number(e.target.value))
                                    }
                                    className="w-28 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={structureForm.processing}
                                className="bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-bold text-xs px-4 py-2.5 rounded-xl transition"
                            >
                                + Tambah Jabatan
                            </button>
                        </form>

                        <div className="lg:col-span-7 space-y-3">
                            {structures.length === 0 ? (
                                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
                                    <p className="text-sm font-bold text-[#283618]">
                                        Belum ada data struktur organisasi.
                                    </p>
                                </div>
                            ) : (
                                <>
                                    {paginatedStructures.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-white border border-slate-200 rounded-2xl p-5 flex justify-between gap-4 shadow-sm"
                                        >
                                            <div>
                                                <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                                                    Urutan #{item.order}
                                                </span>
                                                <h3 className="text-base font-extrabold text-[#283618] mt-1">
                                                    {item.position}
                                                </h3>
                                                {item.official_name && (
                                                    <p className="text-xs font-semibold text-slate-500">
                                                        {item.official_name}
                                                    </p>
                                                )}
                                                <p className="text-xs text-slate-600 mt-1.5">{item.scope}</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.delete(`/admin/profil/struktur/${item.id}`, {
                                                        preserveScroll: true,
                                                    })
                                                }
                                                className="text-xs font-bold text-red-600 hover:underline shrink-0"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    ))}

                                    <PaginationBar
                                        currentPage={structurePage}
                                        totalPages={totalStructurePages}
                                        totalItems={structures.length}
                                        itemsPerPage={ITEMS_PER_PAGE}
                                        label="jabatan"
                                        onPageChange={setStructurePage}
                                    />
                                </>
                            )}
                        </div>
                    </div>
                )}

                {/* TAB 3: ALUMNI */}
                {activeTab === 'alumni' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <form
                            onSubmit={submitAlumni}
                            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 h-fit shadow-sm"
                        >
                            <h2 className="text-base font-extrabold text-[#283618]">
                                Tambah Data Alumni
                            </h2>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="col-span-2">
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Nama Alumni
                                    </label>
                                    <input
                                        type="text"
                                        value={alumniForm.data.name}
                                        onChange={(e) => alumniForm.setData('name', e.target.value)}
                                        className={inputClass}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Angkatan
                                    </label>
                                    <input
                                        type="text"
                                        value={alumniForm.data.graduation_year}
                                        onChange={(e) =>
                                            alumniForm.setData('graduation_year', e.target.value)
                                        }
                                        placeholder="2022"
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Sektor Industri
                                </label>
                                <input
                                    type="text"
                                    value={alumniForm.data.sector}
                                    onChange={(e) => alumniForm.setData('sector', e.target.value)}
                                    placeholder="Operasi Pemboran & Produksi"
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Posisi / Peran
                                    </label>
                                    <input
                                        type="text"
                                        value={alumniForm.data.role_title}
                                        onChange={(e) =>
                                            alumniForm.setData('role_title', e.target.value)
                                        }
                                        placeholder="Production Engineer"
                                        className={inputClass}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Instansi / Perusahaan
                                    </label>
                                    <input
                                        type="text"
                                        value={alumniForm.data.company}
                                        onChange={(e) =>
                                            alumniForm.setData('company', e.target.value)
                                        }
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Ringkasan / Testimoni
                                </label>
                                <textarea
                                    rows={3}
                                    value={alumniForm.data.summary}
                                    onChange={(e) => alumniForm.setData('summary', e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Foto Alumni (Opsional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        alumniForm.setData('photo', e.target.files?.[0] || null)
                                    }
                                    className="w-full text-xs"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={alumniForm.processing}
                                className="bg-[#283618] hover:bg-[#3a4f23] text-amber-400 font-bold text-xs px-4 py-2.5 rounded-xl transition"
                            >
                                + Simpan Alumni
                            </button>
                        </form>

                        <div className="lg:col-span-7 space-y-3">
                            {alumni.length === 0 ? (
                                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
                                    <p className="text-sm font-bold text-[#283618]">
                                        Belum ada data alumni.
                                    </p>
                                </div>
                            ) : (
                                <>
                                    {paginatedAlumni.map((person) => (
                                        <div
                                            key={person.id}
                                            className="bg-white border border-slate-200 rounded-2xl p-5 flex justify-between gap-4 shadow-sm"
                                        >
                                            <div>
                                                <p className="text-xs font-bold text-amber-700">
                                                    {person.sector}
                                                </p>
                                                <h3 className="text-base font-extrabold text-[#283618]">
                                                    {person.name}{' '}
                                                    {person.graduation_year
                                                        ? `(${person.graduation_year})`
                                                        : ''}
                                                </h3>
                                                <p className="text-xs font-semibold text-slate-600">
                                                    {person.role_title}{' '}
                                                    {person.company ? `• ${person.company}` : ''}
                                                </p>
                                                {person.summary && (
                                                    <p className="text-xs text-slate-500 mt-1.5">
                                                        {person.summary}
                                                    </p>
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.delete(`/admin/profil/alumni/${person.id}`, {
                                                        preserveScroll: true,
                                                    })
                                                }
                                                className="text-xs font-bold text-red-600 hover:underline shrink-0"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    ))}

                                    <PaginationBar
                                        currentPage={alumniPage}
                                        totalPages={totalAlumniPages}
                                        totalItems={alumni.length}
                                        itemsPerPage={ITEMS_PER_PAGE}
                                        label="alumni"
                                        onPageChange={setAlumniPage}
                                    />
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}