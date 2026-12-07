import React, { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Registrasi Akun - S1 Teknik Perminyakan" />

            <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
                {/* Header Logo */}
                <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                    <Link href="/" className="inline-flex items-center justify-center gap-3">
                        <div className="w-12 h-12 bg-[#0b2545] text-amber-500 rounded-xl flex items-center justify-center font-extrabold text-lg shadow-md">
                            HMTM
                        </div>
                        <div className="text-left">
                            <span className="block font-extrabold text-lg text-[#0b2545] leading-tight">
                                S1 TEKNIK PERMINYAKAN
                            </span>
                            <span className="block text-[11px] text-slate-500 font-semibold tracking-wider">
                                PORTAL ADMIN & DOSEN
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Card Form */}
                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-slate-200 sm:px-10">
                        <div className="mb-6">
                            <h1 className="text-xl font-extrabold text-[#0b2545]">
                                Buat Akun Pengurus
                            </h1>
                            <p className="text-xs text-slate-500 mt-1">
                                Daftarkan akun resmi untuk mengakses panel manajemen prodi.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-xs font-bold text-slate-700 mb-1.5">
                                    Nama Lengkap & Gelar
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    autoFocus
                                    placeholder="Contoh: Admin Prodi"
                                    className="block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                                />
                                {errors.name && (
                                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-bold text-slate-700 mb-1.5">
                                    Alamat Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                    placeholder="admin@kampus.ac.id"
                                    className="block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                                />
                                {errors.email && (
                                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-xs font-bold text-slate-700 mb-1.5">
                                    Kata Sandi
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    required
                                    placeholder="Minimal 8 karakter"
                                    className="block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                                />
                                {errors.password && (
                                    <p className="text-xs text-red-600 mt-1">{errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="password_confirmation" className="block text-xs font-bold text-slate-700 mb-1.5">
                                    Konfirmasi Kata Sandi
                                </label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    required
                                    placeholder="Ulangi kata sandi"
                                    className="block w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                                />
                                {errors.password_confirmation && (
                                    <p className="text-xs text-red-600 mt-1">{errors.password_confirmation}</p>
                                )}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#0b2545] hover:bg-[#134074] focus:outline-none transition disabled:opacity-50 cursor-pointer"
                                >
                                    {processing ? 'Mendaftarkan...' : 'Daftar Sekarang'}
                                </button>
                            </div>
                        </form>

                        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                            <Link href="/" className="font-semibold text-slate-500 hover:text-[#0b2545]">
                                ← Kembali ke Beranda
                            </Link>
                            <Link href="/login" className="font-bold text-amber-600 hover:underline">
                                Sudah Punya Akun? Masuk
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}