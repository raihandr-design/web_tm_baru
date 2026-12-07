import React, { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/login', {
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-12">
            <Head title="Login Admin - S1 Teknik Perminyakan" />

            <div className="w-full max-w-md bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                <div className="bg-[#0b2545] text-white px-6 py-5">
                    <span className="inline-block bg-amber-500 text-[#0b2545] text-xs font-extrabold px-2.5 py-0.5 rounded mb-2">
                        ADMIN PRODI
                    </span>
                    <h1 className="text-xl font-bold">Login S1 Teknik Perminyakan</h1>
                    <p className="text-xs text-slate-300 mt-1">
                        Masuk untuk mengelola data program studi
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoFocus
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#0b2545] focus:outline-none"
                            placeholder="admin@teknikminyak.test"
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            required
                            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#0b2545] focus:outline-none"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded border-slate-300 text-[#0b2545]"
                            />
                            Ingat saya
                        </label>

                        <Link href="/" className="text-[#0b2545] hover:underline font-semibold">
                            ← Kembali ke Beranda
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-[#0b2545] hover:bg-[#133b6b] disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-sm transition cursor-pointer"
                    >
                        {processing ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    );
}