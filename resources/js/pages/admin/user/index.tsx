import React, { FormEventHandler, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

interface UserItem {
    id: number;
    name: string;
    email: string;
    created_at?: string;
}

interface AdminUserIndexProps {
    users: UserItem[];
    filters?: {
        search?: string;
    };
}

export default function AdminUserIndex({
    users = [],
    filters,
}: AdminUserIndexProps) {
    const [editingUser, setEditingUser] = useState<UserItem | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>(filters?.search || '');

    const {
        data,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const startCreate = () => {
        setEditingUser(null);
        clearErrors();
        reset();
    };

    const startEdit = (item: UserItem) => {
        setEditingUser(item);
        clearErrors();
        setData({
            name: item.name,
            email: item.email,
            password: '',
            password_confirmation: '',
        });
    };

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();

        if (editingUser) {
            put(`/admin/user/${editingUser.id}`, {
                preserveScroll: true,
                onSuccess: () => startCreate(),
            });
        } else {
            post('/admin/user', {
                preserveScroll: true,
                onSuccess: () => startCreate(),
            });
        }
    };

    const handleDelete = (item: UserItem) => {
        if (!window.confirm(`Hapus akun user "${item.name}" (${item.email})?`)) {
            return;
        }

        router.delete(`/admin/user/${item.id}`, {
            preserveScroll: true,
        });
    };

    const handleSearch: FormEventHandler = (e) => {
        e.preventDefault();
        router.get(
            '/admin/user',
            { search: searchQuery },
            { preserveState: true, replace: true }
        );
    };

    return (
        <AdminLayout
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Form Tambah / Edit User */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:col-span-1">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-base font-extrabold text-[#0b2545]">
                                {editingUser ? 'Edit Akun User' : 'Tambah User Baru'}
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {editingUser
                                    ? 'Kosongkan password jika tidak diubah.'
                                    : 'Buat akun baru untuk akses panel admin.'}
                            </p>
                        </div>
                        {editingUser && (
                            <button
                                type="button"
                                onClick={startCreate}
                                className="text-xs font-bold text-slate-500 hover:text-[#0b2545] cursor-pointer"
                            >
                                Batal
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Nama Lengkap
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                placeholder="Nama lengkap user"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0b2545] focus:outline-none"
                            />
                            {errors.name && (
                                <p className="text-xs text-rose-600 font-semibold mt-1">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Alamat Email
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                placeholder="user@tau.ac.id"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0b2545] focus:outline-none"
                            />
                            {errors.email && (
                                <p className="text-xs text-rose-600 font-semibold mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Password{' '}
                                {editingUser && (
                                    <span className="font-normal text-slate-400">
                                        (opsional)
                                    </span>
                                )}
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required={!editingUser}
                                placeholder="Minimal 8 karakter"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0b2545] focus:outline-none"
                            />
                            {errors.password && (
                                <p className="text-xs text-rose-600 font-semibold mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                                Konfirmasi Password
                            </label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData('password_confirmation', e.target.value)
                                }
                                required={!editingUser && data.password.length > 0}
                                placeholder="Ulangi password"
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0b2545] focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-xl bg-[#0b2545] hover:bg-[#133866] disabled:opacity-60 text-amber-400 font-extrabold text-xs py-3 transition shadow-sm cursor-pointer"
                        >
                            {processing
                                ? 'Menyimpan...'
                                : editingUser
                                ? 'Simpan Perubahan User'
                                : 'Tambah Akun User'}
                        </button>
                    </form>
                </div>

                {/* Tabel Daftar User */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:col-span-2 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-extrabold text-[#0b2545]">
                                Daftar Akun Terdaftar ({users.length})
                            </h2>
                            <p className="text-xs text-slate-500">
                                Kelola akun pengguna yang terdaftar di database.
                            </p>
                        </div>

                        <form onSubmit={handleSearch} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama atau email..."
                                className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-[#0b2545] focus:outline-none w-48 sm:w-56"
                            />
                            <button
                                type="submit"
                                className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3.5 py-2 transition cursor-pointer"
                            >
                                Cari
                            </button>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                    <th className="py-3 pr-4">Nama</th>
                                    <th className="py-3 px-4">Email</th>
                                    <th className="py-3 pl-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs">
                                {users.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="py-8 text-center text-slate-500 font-medium"
                                        >
                                            Belum ada data user yang ditemukan.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="hover:bg-slate-50/80 transition"
                                        >
                                            <td className="py-3.5 pr-4 font-bold text-[#0b2545]">
                                                {item.name}
                                            </td>
                                            <td className="py-3.5 px-4 text-slate-600">
                                                {item.email}
                                            </td>
                                            <td className="py-3.5 pl-4 text-right whitespace-nowrap space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={() => startEdit(item)}
                                                    className="inline-block rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-3 py-1.5 transition cursor-pointer"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(item)}
                                                    className="inline-block rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold px-3 py-1.5 transition cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}