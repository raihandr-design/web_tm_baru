import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <Head title="Verifikasi Email" />
            <div className="bg-white p-8 rounded-xl shadow max-w-md w-full text-center space-y-4">
                <h1 className="text-xl font-bold text-[#0b2545]">Verifikasi Email</h1>
                <p className="text-sm text-slate-600">
                    Silakan periksa kotak masuk email Anda untuk memverifikasi akun.
                </p>
                {status === 'verification-link-sent' && (
                    <p className="text-xs text-emerald-600 font-semibold">
                        Tautan verifikasi baru telah dikirim ke email Anda.
                    </p>
                )}
                <div className="flex justify-center gap-3 pt-2">
                    <button
                        onClick={() => router.post('/email/verification-notification')}
                        className="bg-[#0b2545] text-white text-xs font-bold px-4 py-2 rounded-lg"
                    >
                        Kirim Ulang Email
                    </button>
                    <Link href="/logout" method="post" as="button" className="text-xs text-red-600 font-bold">
                        Logout
                    </Link>
                </div>
            </div>
        </div>
    );
}