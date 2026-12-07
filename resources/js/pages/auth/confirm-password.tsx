import React, { FormEvent } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/confirm-password', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <Head title="Konfirmasi Kata Sandi" />
            <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow max-w-md w-full space-y-4">
                <h1 className="text-lg font-bold text-[#0b2545]">Konfirmasi Kata Sandi</h1>
                <p className="text-xs text-slate-500">
                    Masukkan kata sandi Anda sebelum melanjutkan ke halaman ini.
                </p>
                <input
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    required
                    placeholder="Kata sandi"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
                {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
                <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#0b2545] text-white font-bold text-sm py-2.5 rounded-lg"
                >
                    Konfirmasi
                </button>
            </form>
        </div>
    );
}