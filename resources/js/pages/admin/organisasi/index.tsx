import React, { useEffect, useMemo, useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';
import { StudentOrganizationItem, resolveStorageUrl } from '../../organisasi/index';

interface PageProps {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
    organizations?: StudentOrganizationItem[];
    [key: string]: unknown;
}

interface OrganizationFormState {
    name: string;
    short_name: string;
    period: string;
    cabinet_name: string;
    leader_name: string;
    leader_role: string;
    tagline: string;
    description: string;
    vision: string;
    mission: string;
    divisionsText: string;
    workProgramsText: string;
    membersText: string;
    contact_email: string;
    instagram_handle: string;
    is_active: boolean;
    logo: File | null;
    banner: File | null;
}

function parseArrayItems(value: unknown): string[] {
    if (Array.isArray(value)) {
        return value
            .map((item) => (typeof item === 'string' ? item.trim() : ''))
            .filter(Boolean);
    }

    if (typeof value === 'string') {
        try {
            const parsed = JSON.parse(value);
            if (Array.isArray(parsed)) {
                return parseArrayItems(parsed);
            }
        } catch {
            // Bukan JSON
        }

        return value
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
    }

    return [];
}

function toLines(value: unknown): string {
    return parseArrayItems(value).join('\n');
}

function splitProgramsAndMembers(value: unknown): {
    workProgramsText: string;
    membersText: string;
} {
    const items = parseArrayItems(value);
    const workPrograms: string[] = [];
    const members: string[] = [];

    for (const item of items) {
        if (/^anggota\s*\|/i.test(item)) {
            const cleaned = item.replace(/^anggota\s*\|\s*/i, '').trim();
            if (cleaned) {
                members.push(cleaned);
            }
        } else {
            workPrograms.push(item);
        }
    }

    return {
        workProgramsText: workPrograms.join('\n'),
        membersText: members.join('\n'),
    };
}

function mergeProgramsAndMembers(workProgramsText: string, membersText: string): string {
    const workPrograms = workProgramsText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

    const members = membersText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => (/^anggota\s*\|/i.test(line) ? line : `Anggota | ${line}`));

    return [...workPrograms, ...members].join('\n');
}

const emptyForm: OrganizationFormState = {
    name: '',
    short_name: '',
    period: '',
    cabinet_name: '',
    leader_name: '',
    leader_role: '',
    tagline: '',
    description: '',
    vision: '',
    mission: '',
    divisionsText: '',
    workProgramsText: '',
    membersText: '',
    contact_email: '',
    instagram_handle: '',
    is_active: true,
    logo: null,
    banner: null,
};

const ITEMS_PER_PAGE = 10;

export default function AdminOrganizationsIndex({
    auth,
    organizations = [],
}: PageProps) {
    const page = usePage<PageProps>();
    const flashSuccess = page.props.flash?.success;
    const flashError = page.props.flash?.error;
    const pageErrors = page.props.errors as Record<string, string> | undefined;

    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedOrgFilter, setSelectedOrgFilter] = useState<string>('all');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState<OrganizationFormState>(emptyForm);
    const [submitting, setSubmitting] = useState<boolean>(false);

    // Satu tombol filter per nama singkat / nama organisasi unik
    const uniqueOrgTabs = useMemo(() => {
        const seen = new Set<string>();
        const tabs: { key: string; label: string }[] = [];

        for (const item of organizations) {
            const label = (item.short_name || item.name || '').trim();
            const key = label.toLowerCase();
            if (!key || seen.has(key)) {
                continue;
            }
            seen.add(key);
            tabs.push({
                key,
                label,
            });
        }

        return tabs;
    }, [organizations]);

    const filteredRows = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return organizations.filter((item) => {
            const itemKey = (item.short_name || item.name || '').trim().toLowerCase();
            if (selectedOrgFilter !== 'all' && itemKey !== selectedOrgFilter) {
                return false;
            }

            if (!q) {
                return true;
            }

            return (
                item.name.toLowerCase().includes(q) ||
                (item.short_name || '').toLowerCase().includes(q) ||
                (item.period || '').toLowerCase().includes(q) ||
                (item.cabinet_name || '').toLowerCase().includes(q)
            );
        });
    }, [organizations, searchQuery, selectedOrgFilter]);

    // Reset ke halaman 1 saat pencarian atau tab filter berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedOrgFilter]);

    // Kalkulasi pagination
    const totalPages = Math.max(1, Math.ceil(filteredRows.length / ITEMS_PER_PAGE));
    const safeCurrentPage = Math.min(currentPage, totalPages);

    const paginatedRows = useMemo(() => {
        const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
        return filteredRows.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredRows, safeCurrentPage]);

    // Daftar nomor halaman (dengan ellipsis jika banyak halaman)
    const pageNumbers = useMemo(() => {
        const pages: (number | string)[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);
            if (safeCurrentPage > 3) pages.push('...');
            const start = Math.max(2, safeCurrentPage - 1);
            const end = Math.min(totalPages - 1, safeCurrentPage + 1);
            for (let i = start; i <= end; i++) pages.push(i);
            if (safeCurrentPage < totalPages - 2) pages.push('...');
            pages.push(totalPages);
        }
        return pages;
    }, [totalPages, safeCurrentPage]);

    const resetForm = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    const startEdit = (item: StudentOrganizationItem) => {
        const { workProgramsText, membersText } = splitProgramsAndMembers(item.programs);

        setEditingId(item.id);
        setForm({
            name: item.name || '',
            short_name: item.short_name || '',
            period: item.period || '',
            cabinet_name: item.cabinet_name || '',
            leader_name: item.leader_name || '',
            leader_role: item.leader_role || '',
            tagline: item.tagline || '',
            description: item.description || '',
            vision: item.vision || '',
            mission: item.mission || '',
            divisionsText: toLines(item.divisions),
            workProgramsText,
            membersText,
            contact_email: item.contact_email || '',
            instagram_handle: item.instagram_handle || '',
            is_active: item.is_active !== false,
            logo: null,
            banner: null,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const buildFormData = (isUpdate: boolean): FormData => {
        const fd = new FormData();
        const combinedPrograms = mergeProgramsAndMembers(
            form.workProgramsText,
            form.membersText
        );

        fd.append('name', form.name);
        fd.append('short_name', form.short_name);
        fd.append('period', form.period);
        fd.append('cabinet_name', form.cabinet_name);
        fd.append('leader_name', form.leader_name);
        fd.append('leader_role', form.leader_role);
        fd.append('tagline', form.tagline);
        fd.append('description', form.description);
        fd.append('vision', form.vision);
        fd.append('mission', form.mission);
        fd.append('divisions', form.divisionsText);
        fd.append('programs', combinedPrograms);
        fd.append('contact_email', form.contact_email);
        fd.append('instagram_handle', form.instagram_handle);
        fd.append('is_active', form.is_active ? '1' : '0');

        if (form.logo) {
            fd.append('logo', form.logo);
        }
        if (form.banner) {
            fd.append('banner', form.banner);
        }
        if (isUpdate) {
            fd.append('_method', 'PUT');
        }

        return fd;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        if (editingId !== null) {
            router.post(`/admin/organisasi/${editingId}`, buildFormData(true), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    resetForm();
                },
                onFinish: () => setSubmitting(false),
            });
        } else {
            router.post('/admin/organisasi', buildFormData(false), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    resetForm();
                },
                onFinish: () => setSubmitting(false),
            });
        }
    };

    const handleDelete = (item: StudentOrganizationItem) => {
        if (!window.confirm(`Hapus data "${item.short_name || item.name}" (#${item.id})?`)) {
            return;
        }

        router.delete(`/admin/organisasi/${item.id}`, {
            preserveScroll: true,
        });
    };

    const startItemNumber = filteredRows.length === 0 ? 0 : (safeCurrentPage - 1) * ITEMS_PER_PAGE + 1;
    const endItemNumber = Math.min(safeCurrentPage * ITEMS_PER_PAGE, filteredRows.length);

    return (
        <AdminLayout auth={auth}>
            <Head title="Kelola Organisasi | Admin Teknik Perminyakan TAU" />

            <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                            Panel Admin • S1 Teknik Perminyakan
                        </p>
                        <h1 className="text-2xl font-extrabold text-[#0b2545]">
                            Manajemen Organisasi Kemahasiswaan
                        </h1>
                    </div>
                    {editingId !== null && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold transition cursor-pointer"
                        >
                            + Buat Data Baru
                        </button>
                    )}
                </div>

                {flashSuccess && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-bold text-emerald-800">
                        {flashSuccess}
                    </div>
                )}

                {flashError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-800">
                        {flashError}
                    </div>
                )}

                {pageErrors && Object.keys(pageErrors).length > 0 && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 space-y-1">
                        {Object.values(pageErrors).map((err, idx) => (
                            <p key={idx} className="font-semibold">
                                - {err}
                            </p>
                        ))}
                    </div>
                )}

                {/* Form Tambah / Edit */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-extrabold text-[#0b2545]">
                            {editingId !== null
                                ? `Edit Data Organisasi (#${editingId})`
                                : 'Tambah Data Organisasi Baru'}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Lengkap Organisasi *
                            </label>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        name: e.target.value,
                                    }))
                                }
                                placeholder="Himpunan Mahasiswa Teknik Perminyakan"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Singkat / Akronim
                            </label>
                            <input
                                type="text"
                                value={form.short_name}
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        short_name: e.target.value,
                                    }))
                                }
                                placeholder="HMTM SPENTA"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Periode Kepengurusan
                            </label>
                            <input
                                type="text"
                                value={form.period}
                                onChange={(e) => setForm((prev) => ({ ...prev, period: e.target.value }))}
                                placeholder="2026/2027"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Kabinet
                            </label>
                            <input
                                type="text"
                                value={form.cabinet_name}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, cabinet_name: e.target.value }))
                                }
                                placeholder="Kabinet Navatara"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Tagline
                            </label>
                            <input
                                type="text"
                                value={form.tagline}
                                onChange={(e) => setForm((prev) => ({ ...prev, tagline: e.target.value }))}
                                placeholder="Solid, Adaptif, Berkarya"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Ketua / Pimpinan
                            </label>
                            <input
                                type="text"
                                value={form.leader_name}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, leader_name: e.target.value }))
                                }
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Jabatan Pimpinan
                            </label>
                            <input
                                type="text"
                                value={form.leader_role}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, leader_role: e.target.value }))
                                }
                                placeholder="Ketua Himpunan"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Email Kontak
                            </label>
                            <input
                                type="email"
                                value={form.contact_email}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, contact_email: e.target.value }))
                                }
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Instagram
                            </label>
                            <input
                                type="text"
                                value={form.instagram_handle}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, instagram_handle: e.target.value }))
                                }
                                placeholder="@hmtmspenta.tau"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                            Deskripsi Organisasi *
                        </label>
                        <textarea
                            rows={3}
                            required
                            value={form.description}
                            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Visi</label>
                            <textarea
                                rows={2}
                                value={form.vision}
                                onChange={(e) => setForm((prev) => ({ ...prev, vision: e.target.value }))}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Misi</label>
                            <textarea
                                rows={2}
                                value={form.mission}
                                onChange={(e) => setForm((prev) => ({ ...prev, mission: e.target.value }))}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Divisi, Program Kerja, dan Anggota dipisah */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Divisi / Bidang (1 baris = 1 item)
                            </label>
                            <textarea
                                rows={4}
                                value={form.divisionsText}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, divisionsText: e.target.value }))
                                }
                                placeholder={'Keprofesian & Akademik\nMinat & Bakat (Petro Olahraga)\nKewirausahaan (KWU)'}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Program Kerja (1 baris = 1 proker)
                            </label>
                            <textarea
                                rows={4}
                                value={form.workProgramsText}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, workProgramsText: e.target.value }))
                                }
                                placeholder={'Seminar Nasional Migas\nField Trip Lapangan Minyak\nPetro Cup'}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Anggota / Pengurus (1 baris = 1 anggota)
                            </label>
                            <textarea
                                rows={4}
                                value={form.membersText}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, membersText: e.target.value }))
                                }
                                placeholder={'Nama Mahasiswa | Divisi / Jabatan\nAhmad Fauzi | Kadiv Keprofesian\nSiti Rahma | Sekretaris'}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Logo Organisasi
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        logo: e.target.files?.[0] || null,
                                    }))
                                }
                                className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#0b2545] file:text-amber-300 file:font-bold"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Banner Organisasi
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        banner: e.target.files?.[0] || null,
                                    }))
                                }
                                className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#0b2545] file:text-amber-300 file:font-bold"
                            />
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 pt-4 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={form.is_active}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, is_active: e.target.checked }))
                                }
                                className="rounded border-slate-300 text-[#0b2545]"
                            />
                            <span>Tampilkan di halaman publik</span>
                        </label>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2.5 rounded-xl bg-[#0b2545] hover:bg-[#133b6b] disabled:opacity-60 text-amber-300 text-xs font-extrabold transition cursor-pointer"
                        >
                            {submitting
                                ? 'Menyimpan...'
                                : editingId !== null
                                ? 'Simpan Perubahan'
                                : 'Simpan Organisasi'}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                </form>

                {/* Filter Organisasi + Tabel Data */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setSelectedOrgFilter('all')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                    selectedOrgFilter === 'all'
                                        ? 'bg-[#0b2545] text-amber-300'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                Semua ({organizations.length})
                            </button>

                            {uniqueOrgTabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setSelectedOrgFilter(tab.key)}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                        selectedOrgFilter === tab.key
                                            ? 'bg-[#0b2545] text-amber-300'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari nama, periode, kabinet..."
                            className="w-full md:w-64 rounded-xl border border-slate-300 px-3.5 py-2 text-xs focus:border-[#0b2545] focus:outline-none"
                        />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                                    <th className="py-3 px-3">ID</th>
                                    <th className="py-3 px-3">Logo</th>
                                    <th className="py-3 px-3">Organisasi</th>
                                    <th className="py-3 px-3">Periode</th>
                                    <th className="py-3 px-3">Proker &amp; Anggota</th>
                                    <th className="py-3 px-3">Status</th>
                                    <th className="py-3 px-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {paginatedRows.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="py-8 text-center text-slate-500">
                                            Tidak ada data organisasi yang cocok.
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedRows.map((item) => {
                                        const logoUrl = resolveStorageUrl(item.logo_path);
                                        const { workProgramsText, membersText } =
                                            splitProgramsAndMembers(item.programs);
                                        const prokerCount = workProgramsText
                                            ? workProgramsText.split('\n').length
                                            : 0;
                                        const memberCount = membersText
                                            ? membersText.split('\n').length
                                            : 0;

                                        return (
                                            <tr key={item.id} className="hover:bg-slate-50/80">
                                                <td className="py-3 px-3 font-mono text-slate-500">
                                                    #{item.id}
                                                </td>
                                                <td className="py-3 px-3">
                                                    {logoUrl ? (
                                                        <img
                                                            src={logoUrl}
                                                            alt={item.short_name || item.name}
                                                            className="w-9 h-9 rounded-lg object-cover border border-slate-200 bg-white"
                                                        />
                                                    ) : (
                                                        <div className="w-9 h-9 rounded-lg bg-[#0b2545] text-amber-300 font-extrabold text-[10px] flex items-center justify-center">
                                                            {(item.short_name || 'ORG').slice(0, 4)}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="py-3 px-3">
                                                    <p className="font-extrabold text-[#0b2545] text-sm">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-[11px] text-slate-500">
                                                        {item.short_name || '-'}
                                                        {item.cabinet_name ? ` • ${item.cabinet_name}` : ''}
                                                    </p>
                                                </td>
                                                <td className="py-3 px-3 text-slate-700">
                                                    {item.period || '-'}
                                                </td>
                                                <td className="py-3 px-3 text-slate-600">
                                                    <span>{prokerCount} Proker</span>
                                                    <span className="mx-1.5 text-slate-300">•</span>
                                                    <span>{memberCount} Anggota</span>
                                                </td>
                                                <td className="py-3 px-3">
                                                    <span
                                                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                                            item.is_active !== false
                                                                ? 'bg-emerald-100 text-emerald-800'
                                                                : 'bg-slate-200 text-slate-600'
                                                        }`}
                                                    >
                                                        {item.is_active !== false ? 'Aktif' : 'Nonaktif'}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(item)}
                                                        className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold transition cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(item)}
                                                        className="px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 font-extrabold transition cursor-pointer"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Navigasi Halaman (Pagination) */}
                    {filteredRows.length > 0 && (
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-slate-100 text-xs">
                            <p className="text-slate-500">
                                Menampilkan{' '}
                                <span className="font-bold text-slate-700">{startItemNumber}</span>
                                {' - '}
                                <span className="font-bold text-slate-700">{endItemNumber}</span>
                                {' dari '}
                                <span className="font-bold text-slate-700">{filteredRows.length}</span>
                                {' data'}
                            </p>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    disabled={safeCurrentPage === 1}
                                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                >
                                    Sebelumnya
                                </button>

                                {pageNumbers.map((pageNum, idx) =>
                                    typeof pageNum === 'string' ? (
                                        <span key={`ellipsis-${idx}`} className="px-2 text-slate-400">
                                            {pageNum}
                                        </span>
                                    ) : (
                                        <button
                                            key={pageNum}
                                            type="button"
                                            onClick={() => setCurrentPage(pageNum)}
                                            className={`min-w-[32px] px-2.5 py-1.5 rounded-lg font-extrabold transition cursor-pointer ${
                                                safeCurrentPage === pageNum
                                                    ? 'bg-[#0b2545] text-amber-300'
                                                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                            }`}
                                        >
                                            {pageNum}
                                        </button>
                                    )
                                )}

                                <button
                                    type="button"
                                    disabled={safeCurrentPage === totalPages}
                                    onClick={() =>
                                        setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                                    }
                                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                >
                                    Berikutnya
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}