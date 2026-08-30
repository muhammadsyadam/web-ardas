import { useForm } from '@inertiajs/react';
import React, { useEffect } from 'react';
import { Link, Head } from "@inertiajs/react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    return (
        <>
            <Head>
                <title>Login - AyamPintar</title>
                <link rel="icon" type="image/png" href="/assets/logo.png" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen flex">
                {/* Left Side - Form */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
                    <div className="w-full max-w-md">
                        {/* Logo */}
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                <img
                                    src="/assets/logo.png"
                                    alt="logo"
                                    className="h-8 w-8 object-contain"
                                />
                            </div>
                            <span className="text-3xl font-bold text-green-600" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                ARDAS
                            </span>
                        </div>

                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                Selamat Datang Kembali
                            </h1>
                            <p className="text-gray-600">
                                Masuk untuk mengakses prediksi stok ayam kampung dan penjualan ayam per jenis terlengkap
                            </p>
                        </div>

                        {/* Status Message */}
                        {status && (
                            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">
                                <p className="text-sm">{status}</p>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={submit} className="space-y-5">
                            {/* Email Input */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                        </svg>
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                                        placeholder="nama@email.com"
                                        required
                                        autoFocus
                                    />
                                </div>
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>

                            {/* Password Input */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                            </div>

                            {/* Remember & Forgot */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                    />
                                    <span className="text-sm text-gray-700">Ingat saya</span>
                                </label>
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm font-semibold text-green-600 hover:text-green-700 transition"
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Memproses...' : 'Masuk Sekarang'}
                            </button>

                            {/* Divider */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-white text-gray-500">atau</span>
                                </div>
                            </div>

                            {/* Register Link */}
                            <div className="text-center">
                                <p className="text-gray-600">
                                    Belum punya akun?{' '}
                                    <Link
                                        href={route('register')}
                                        className="font-bold text-green-600 hover:text-green-700 transition"
                                    >
                                        Daftar Sekarang
                                    </Link>
                                </p>
                            </div>
                        </form>

                        {/* Features */}
                        <div className="mt-10 pt-8 border-t border-gray-100">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <span className="text-sm text-gray-700 font-medium">Data Akurat</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <span className="text-sm text-gray-700 font-medium">Update Real-time</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Image & Info */}
                <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-500 to-green-700 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col justify-center items-center text-center p-12 text-white w-full">
                        <div className="max-w-lg">
                            {/* Icon */}
                            <div className="mb-8">
                                <div className="w-20 h-20 bg-white backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto">
                                    <img
                                    src="/assets/logo.png"
                                    alt="logo"
                                    className="h-20 w-20 object-contain"
                                    />
                                </div>
                            </div>

                            {/* Title */}
                            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                Kelola Bisnis Ayam
                                <br />
                                Lebih Cerdas
                            </h2>
                            <p className="text-green-50 text-lg mb-12">
                                Platform lengkap untuk prediksi harga pasar, analisis tren, dan katalog ayam terbaik di Indonesia
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-8">
                                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                                    <div className="text-3xl font-bold mb-1">1000+</div>
                                    <div className="text-green-100 text-sm">Pengguna Aktif</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                                    <div className="text-3xl font-bold mb-1">86%</div>
                                    <div className="text-green-100 text-sm">Akurasi Prediksi</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                                    <div className="text-3xl font-bold mb-1">24/7</div>
                                    <div className="text-green-100 text-sm">Update Harga</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
