import React, { useEffect, useRef, useState } from "react";
import { Link, Head, usePage, useForm } from "@inertiajs/react";

const AyamPintarLanding = () => {
    // const [isSticky, setIsSticky] = useState(false);
    // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    // const typedRef = useRef(null);
    // const [typedText, setTypedText] = useState("");
    // const [typedIndex, setTypedIndex] = useState(0);
    // const [isDeleting, setIsDeleting] = useState(false);

    // const strings = [
    //     "Harga Pasar Terkini",
    //     "Prediksi Harga Akurat",
    //     "Penjualan Ayam per Jenis Terlengkap",
    //     "Analisis Data Modern",
    // ];

    // useEffect(() => {
    //     const handleScroll = () => {
    //         setIsSticky(window.scrollY > 10);
    //     };
    //     window.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, []);

    // useEffect(() => {
    //     const currentString = strings[typedIndex % strings.length];
    //     const timeout = setTimeout(
    //         () => {
    //             if (!isDeleting) {
    //                 if (typedText.length < currentString.length) {
    //                     setTypedText(
    //                         currentString.slice(0, typedText.length + 1)
    //                     );
    //                 } else {
    //                     setTimeout(() => setIsDeleting(true), 2000);
    //                 }
    //             } else {
    //                 if (typedText.length > 0) {
    //                     setTypedText(typedText.slice(0, -1));
    //                 } else {
    //                     setIsDeleting(false);
    //                     setTypedIndex(typedIndex + 1);
    //                 }
    //             }
    //         },
    //         isDeleting ? 50 : 80
    //     );
    //     return () => clearTimeout(timeout);
    // }, [typedText, isDeleting, typedIndex]);

    // const menuToggle = () => {
    //     setIsMobileMenuOpen(!isMobileMenuOpen);
    // };
    const [isSticky, setIsSticky] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const typedRef = useRef(null);
    const [typedText, setTypedText] = useState("");
    const [typedIndex, setTypedIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const strings = [
        "Harga Pasar Terkini",
        "Prediksi Harga Akurat",
        "Penjualan Ayam per Jenis Terlengkap",
        "Analisis Data Modern",
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const currentString = strings[typedIndex % strings.length];
        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    if (typedText.length < currentString.length) {
                        setTypedText(
                            currentString.slice(0, typedText.length + 1)
                        );
                    } else {
                        setTimeout(() => setIsDeleting(true), 2000);
                    }
                } else {
                    if (typedText.length > 0) {
                        setTypedText(typedText.slice(0, -1));
                    } else {
                        setIsDeleting(false);
                        setTypedIndex(typedIndex + 1);
                    }
                }
            },
            isDeleting ? 50 : 80
        );
        return () => clearTimeout(timeout);
    }, [typedText, isDeleting, typedIndex]);

    const menuToggle = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head>
                <title>Welcome - Ayam Cerdas</title>
                <link rel="icon" type="image/png" href="/assets/logo.png" />
                <link
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
                    rel="stylesheet"
                />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,1,0"
                />
            </Head>

            {/* Header - FIXED VERSION */}
            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                    isSticky ? "bg-white shadow-lg py-4" : "bg-white/95 py-6"
                }`}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <img
                                src="/assets/logo.png"
                                alt="logo"
                                className="h-10"
                            />
                        </div>
                        <span className="text-2xl font-bold text-green-600">
                            Ayam Cerdas
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <a
                            href="#landing"
                            className="text-green-600 font-semibold hover:text-green-700 transition"
                        >
                            Home
                        </a>
                        <a
                            href="#about"
                            className="text-gray-700 font-medium hover:text-green-600 transition"
                        >
                            About Us
                        </a>
                        <a
                            href="#price-list"
                            className="text-gray-700 font-medium hover:text-green-600 transition"
                        >
                            Price List
                        </a>
                        <a
                            href="#prediction"
                            className="text-gray-700 font-medium hover:text-green-600 transition"
                        >
                            Prediksi Harga
                        </a>
                        <a
                            href="#contact"
                            className="text-gray-700 font-medium hover:text-green-600 transition"
                        >
                            Kontak Kami
                        </a>
                    </nav>

                    {/* Auth Buttons - Desktop */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Link
                            href={route("login")}
                            className="px-6 py-2.5 border-2 border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition"
                        >
                            Login
                        </Link>
                        <Link
                            href={route("register")}
                            className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
                        >
                            Register
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={menuToggle}
                        className="lg:hidden text-gray-800"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t">
                        <div className="px-6 py-4 space-y-4">
                            <a
                                href="#landing"
                                onClick={menuToggle}
                                className="block text-green-600 font-semibold py-2"
                            >
                                Home
                            </a>
                            <a
                                href="#about"
                                onClick={menuToggle}
                                className="block text-gray-700 font-medium py-2"
                            >
                                About Us
                            </a>
                            <a
                                href="#price-list"
                                onClick={menuToggle}
                                className="block text-gray-700 font-medium py-2"
                            >
                                Price List
                            </a>
                            <a
                                href="#prediction"
                                onClick={menuToggle}
                                className="block text-gray-700 font-medium py-2"
                            >
                                Prediksi Harga
                            </a>
                            <a
                                href="#contact"
                                onClick={menuToggle}
                                className="block text-gray-700 font-medium py-2"
                            >
                                Kontak Kami
                            </a>
                            <div className="pt-4 space-y-2 border-t">
                                <Link
                                    href={route("login")}
                                    className="block w-full px-6 py-2.5 border-2 border-gray-800 text-gray-800 text-center font-semibold rounded-lg"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={route("register")}
                                    className="block w-full px-6 py-2.5 bg-green-600 text-white text-center font-semibold rounded-lg"
                                >
                                    Register
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Hero Section */}
             {/* Hero Section - New Design */}
            <section id="landing" className="relative min-h-screen overflow-hidden">
                {/* Background Split */}
                <div className="absolute inset-0 flex">
                    <div className="w-full lg:w-3/5 bg-gradient-to-br from-red-600 via-red-600 to-red-700"></div>
                    <div className="hidden lg:block lg:w-2/5 bg-gradient-to-bl from-yellow-400 via-yellow-400 to-yellow-500"></div>
                </div>

                {/* Diagonal Split Effect */}
                <div className="absolute inset-0 hidden lg:block">
                    <svg className="absolute right-0 h-full w-1/3" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polygon points="30,0 100,0 100,100 0,100" fill="url(#gradient)" />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
                        {/* Left Content */}
                        <div className="text-white z-10">
                            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
                                Renyahnya Kebahagiaan
                                <br />
                                <span className="text-yellow-300">dalam Setiap Gigitan</span>
                            </h1>

                            <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                                Setiap gigitan adalah perpaduan sempurna antara renyah di luar dan lembut di dalam
                            </p>

                            <div className="mb-8">
                                <p className="text-2xl text-yellow-300 font-bold">
                                    <span ref={typedRef}>{typedText}</span>
                                    <span className="animate-pulse">|</span>
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <button className="px-8 py-4 bg-yellow-400 text-red-700 font-bold rounded-full hover:bg-yellow-300 transition shadow-2xl text-lg">
                                    Promo
                                </button>
                                <button className="px-8 py-4 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition shadow-xl text-lg">
                                    Pesan
                                </button>
                            </div>
                        </div>

                        {/* Right Content - Chicken Images */}
                        <div className="relative z-10 hidden lg:block">
                            <div className="relative h-[600px] flex items-center justify-center">
                                {/* Main Container Box - White takeout style */}
                                <div className="relative w-full h-full">
                                    {/* White Box Container */}
                                    <div className="absolute bottom-0 right-0 w-4/5 h-3/4 bg-white rounded-3xl shadow-2xl transform rotate-3 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-50"></div>
                                    </div>

                                    {/* Chicken Images Arrangement */}
                                    <div className="relative w-full h-full">
                                        {/* Center - Main Chicken (Broiler) */}
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 z-30">
                                            <div className="w-full h-full rounded-full overflow-hidden shadow-2xl">
                                                <img
                                                    src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80"
                                                    alt="Ayam Broiler"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        {/* Top Left - Ayam Kampung */}
                                        <div className="absolute top-8 left-12 w-48 h-48 z-20">
                                            <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
                                                <img
                                                    src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&q=80"
                                                    alt="Ayam Kampung"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        {/* Top Right - Ayam Merah */}
                                        <div className="absolute top-20 right-8 w-40 h-40 z-20">
                                            <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
                                                <img
                                                    src="https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=300&q=80"
                                                    alt="Ayam Merah"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        {/* Bottom Right - Ayam Pejantan */}
                                        <div className="absolute bottom-8 right-16 w-44 h-44 z-20">
                                            <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
                                                <img
                                                    src="https://images.unsplash.com/photo-1562160694-57c01cd1b6c9?w=300&q=80"
                                                    alt="Ayam Pejantan"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        {/* Decorative Tomato Slices */}
                                        <div className="absolute bottom-12 left-8 w-16 h-16 z-10">
                                            <div className="w-full h-full bg-red-500 rounded-full opacity-80 shadow-lg"></div>
                                        </div>
                                        <div className="absolute bottom-20 left-20 w-12 h-12 z-10">
                                            <div className="w-full h-full bg-red-600 rounded-full opacity-70 shadow-lg"></div>
                                        </div>
                                        <div className="absolute bottom-16 left-4 w-14 h-14 z-10">
                                            <div className="w-full h-full bg-red-500 rounded-full opacity-60 shadow-lg"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Chicken Display */}
                        <div className="lg:hidden relative h-80">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80"
                                        alt="Ayam"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 px-6 lg:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                                alt="About Us"
                                className="w-full h-96 object-cover rounded-3xl shadow-xl"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">About Us</h2>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                AyamPintar adalah platform digital yang dirancang untuk membantu peternak dan pedagang ayam dalam mengelola bisnis mereka dengan data yang akurat dan prediksi harga yang tepat.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                <strong className="text-green-600">Fitur Unggulan:</strong><br />
                                ✔ Harga pasar real-time dari berbagai sumber<br />
                                ✔ Prediksi harga berbasis machine learning<br />
                                ✔ Web Penjualan Ayam berbagai jenis lengkap<br />
                                ✔ Analisis tren pasar dan rekomendasi bisnis
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Catalog Section */}
            <section id="price-list" className="py-20 px-6 lg:px-12 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Penjualan Ayam per Jenis Unggulan
                        </h2>
                        <p className="text-lg text-gray-600">
                            Pilihan ayam berkualitas dengan standar akademik terbaik.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                name: "Ayam Broiler",
                                grade: "Grade A",
                                price: "24.000",
                                desc: "Kualitas daging tebal dan pertumbuhan cepat.",
                                img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80",
                            },
                            {
                                name: "Ayam Kampung",
                                grade: "Grade A",
                                price: "45.000",
                                desc: "Tekstur daging khas dan rasa lebih gurih.",
                                img: "/assets/ayam-kampung.png",
                            },
                            {
                                name: "Ayam Merah",
                                grade: "Grade A",
                                price: "38.000",
                                desc: "Produktivitas telur tinggi, cocok untuk peternak.",
                                img: "/assets/ayam-merah.png",
                            },
                            {
                                name: "Ayam Pejantan",
                                grade: "Grade A",
                                price: "32.000",
                                desc: "Alternatif ayam kampung dengan harga ekonomis.",
                                img: "/assets/ayam-pejantan.png",
                            },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-green-500 transition-all duration-300"
                            >
                                <div className="relative h-48 overflow-hidden bg-gray-100">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        {item.grade}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4">
                                        {item.desc}
                                    </p>
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Estimasi Harga
                                            </p>
                                            <p className="text-2xl font-bold text-green-600">
                                                Rp {item.price}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="w-full py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition">
                                        Lihat Detail
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Prediction Section */}
            <section id="prediction" className="py-20 px-6 lg:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-3xl p-12 lg:p-16 shadow-2xl">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            {/* Left Content */}
                            <div className="text-white">
                                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                                    Analisis & Prediksi
                                    <br />
                                    Harga Cerdas
                                </h2>
                                <p className="text-lg text-green-50 mb-8 leading-relaxed">
                                    Gunakan teknologi machine learning kami
                                    untuk memprediksi pergerakan harga ayam di
                                    pasar masa depan. Bantu keputusan bisnis
                                    Anda dengan data yang lebih akurat.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <button className="px-8 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition shadow-lg">
                                        Coba Prediksi Sekarang
                                    </button>
                                    <button className="px-8 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-400 transition">
                                        Pelajari Metodologi
                                    </button>
                                </div>
                            </div>

                            {/* Right Content - Chart */}
                            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-white font-bold text-lg">
                                        Grafik Prediksi 30 Hari
                                    </h3>
                                    <svg
                                        className="w-6 h-6 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                        />
                                    </svg>
                                </div>

                                <div className="flex items-end justify-between h-48 gap-4">
                                    {[40, 55, 45, 65, 80, 70, 60].map(
                                        (height, idx) => (
                                            <div
                                                key={idx}
                                                className="flex-1 flex flex-col items-center gap-2"
                                            >
                                                <div
                                                    className="w-full bg-white/30 hover:bg-white/50 rounded-t-lg transition-all cursor-pointer"
                                                    style={{
                                                        height: `${height}%`,
                                                    }}
                                                ></div>
                                                <span className="text-xs text-white/70">
                                                    Minggu {idx + 1}
                                                </span>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 px-6 lg:px-12 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Hubungi Kami
                        </h2>
                        <p className="text-lg text-gray-600">
                            Punya pertanyaan? Kami siap membantu Anda!
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-map-marker-alt text-green-600 text-2xl"></i>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Alamat</h3>
                            <p className="text-gray-600">Jl. Contoh No. 123<br />Jakarta Selatan, DKI Jakarta</p>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-phone text-green-600 text-2xl"></i>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Telepon</h3>
                            <p className="text-gray-600">+62 812-3456-7890</p>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-envelope text-green-600 text-2xl"></i>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                            <p className="text-gray-600">info@ayampintar.com</p>
                        </div>
                    </div>

                    <div className="flex justify-center gap-4 mt-12">
                        <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
                            <i className="fab fa-instagram text-xl"></i>
                        </a>
                        <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
                            <i className="fab fa-whatsapp text-xl"></i>
                        </a>
                        <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
                            <i className="fab fa-facebook text-xl"></i>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-green-500">
                            AyamPintar
                        </span>
                    </div>
                    <p className="text-gray-400 mb-6">
                        Platform No.1 untuk analisis harga dan penjualan ayam di Indonesia
                    </p>
                    <div className="border-t border-gray-800 pt-6">
                        <p className="text-sm text-gray-500">
                            All Rights Reserved. © 2025 AyamPintar
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default AyamPintarLanding;



// import React, { useEffect, useRef, useState } from "react";

// const AyamPintarLanding = () => {
//     const [isSticky, setIsSticky] = useState(false);
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const typedRef = useRef(null);
//     const [typedText, setTypedText] = useState("");
//     const [typedIndex, setTypedIndex] = useState(0);
//     const [isDeleting, setIsDeleting] = useState(false);

//     const strings = [
//         "Harga Pasar Terkini",
//         "Prediksi Harga Akurat",
//         "Penjualan Ayam per Jenis Terlengkap",
//         "Analisis Data Modern",
//     ];

//     useEffect(() => {
//         const handleScroll = () => {
//             setIsSticky(window.scrollY > 10);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     useEffect(() => {
//         const currentString = strings[typedIndex % strings.length];
//         const timeout = setTimeout(
//             () => {
//                 if (!isDeleting) {
//                     if (typedText.length < currentString.length) {
//                         setTypedText(
//                             currentString.slice(0, typedText.length + 1)
//                         );
//                     } else {
//                         setTimeout(() => setIsDeleting(true), 2000);
//                     }
//                 } else {
//                     if (typedText.length > 0) {
//                         setTypedText(typedText.slice(0, -1));
//                     } else {
//                         setIsDeleting(false);
//                         setTypedIndex(typedIndex + 1);
//                     }
//                 }
//             },
//             isDeleting ? 50 : 80
//         );
//         return () => clearTimeout(timeout);
//     }, [typedText, isDeleting, typedIndex]);

//     const menuToggle = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//     };

//     return (
//         <div className="min-h-screen bg-white">
//             {/* Header - FIXED VERSION */}
//             <header
//                 className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//                     isSticky ? "bg-white shadow-lg py-4" : "bg-white/95 py-6"
//                 }`}
//             >
//                 <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12">
//                     {/* Logo */}
//                     <a href="#landing" className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
//                             <span className="text-white text-xl font-bold">AP</span>
//                         </div>
//                         <span className="text-2xl font-bold text-green-600">
//                             AyamPintar
//                         </span>
//                     </a>

//                     {/* Desktop Navigation */}
//                     <nav className="hidden lg:flex items-center gap-8">
//                         <a
//                             href="#landing"
//                             className="text-green-600 font-semibold hover:text-green-700 transition"
//                         >
//                             Home
//                         </a>
//                         <a
//                             href="#about"
//                             className="text-gray-700 font-medium hover:text-green-600 transition"
//                         >
//                             Menu
//                         </a>
//                         <a
//                             href="#price-list"
//                             className="text-gray-700 font-medium hover:text-green-600 transition"
//                         >
//                             Promo
//                         </a>
//                         <a
//                             href="#prediction"
//                             className="text-gray-700 font-medium hover:text-green-600 transition"
//                         >
//                             Cabang
//                         </a>
//                         <a
//                             href="#contact"
//                             className="text-gray-700 font-medium hover:text-green-600 transition"
//                         >
//                             Testimoni
//                         </a>
//                     </nav>

//                     {/* Auth Buttons - Desktop */}
//                     <div className="hidden lg:flex items-center gap-4">
//                         <button className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-green-600 transition">
//                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                             </svg>
//                         </button>
//                         <button className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-green-600 transition relative">
//                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
//                             </svg>
//                             <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
//                         </button>
//                         <button className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition shadow-lg">
//                             Login
//                         </button>
//                     </div>

//                     {/* Mobile Menu Button */}
//                     <button
//                         onClick={menuToggle}
//                         className="lg:hidden text-gray-800"
//                     >
//                         <svg
//                             className="w-6 h-6"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                         >
//                             {isMobileMenuOpen ? (
//                                 <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M6 18L18 6M6 6l12 12"
//                                 />
//                             ) : (
//                                 <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M4 6h16M4 12h16M4 18h16"
//                                 />
//                             )}
//                         </svg>
//                     </button>
//                 </div>

//                 {/* Mobile Menu */}
//                 {isMobileMenuOpen && (
//                     <div className="lg:hidden bg-white border-t">
//                         <div className="px-6 py-4 space-y-4">
//                             <a
//                                 href="#landing"
//                                 onClick={menuToggle}
//                                 className="block text-green-600 font-semibold py-2"
//                             >
//                                 Home
//                             </a>
//                             <a
//                                 href="#about"
//                                 onClick={menuToggle}
//                                 className="block text-gray-700 font-medium py-2"
//                             >
//                                 Menu
//                             </a>
//                             <a
//                                 href="#price-list"
//                                 onClick={menuToggle}
//                                 className="block text-gray-700 font-medium py-2"
//                             >
//                                 Promo
//                             </a>
//                             <a
//                                 href="#prediction"
//                                 onClick={menuToggle}
//                                 className="block text-gray-700 font-medium py-2"
//                             >
//                                 Cabang
//                             </a>
//                             <a
//                                 href="#contact"
//                                 onClick={menuToggle}
//                                 className="block text-gray-700 font-medium py-2"
//                             >
//                                 Testimoni
//                             </a>
//                             <div className="pt-4 space-y-2 border-t">
//                                 <button className="block w-full px-6 py-2.5 bg-green-600 text-white text-center font-semibold rounded-full">
//                                     Login
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </header>

//             {/* Hero Section - New Design */}
//             <section id="landing" className="relative min-h-screen overflow-hidden">
//                 {/* Background Split */}
//                 <div className="absolute inset-0 flex">
//                     <div className="w-full lg:w-3/5 bg-gradient-to-br from-red-600 via-red-600 to-red-700"></div>
//                     <div className="hidden lg:block lg:w-2/5 bg-gradient-to-bl from-yellow-400 via-yellow-400 to-yellow-500"></div>
//                 </div>

//                 {/* Diagonal Split Effect */}
//                 <div className="absolute inset-0 hidden lg:block">
//                     <svg className="absolute right-0 h-full w-1/3" viewBox="0 0 100 100" preserveAspectRatio="none">
//                         <polygon points="30,0 100,0 100,100 0,100" fill="url(#gradient)" />
//                         <defs>
//                             <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                                 <stop offset="0%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
//                                 <stop offset="100%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
//                             </linearGradient>
//                         </defs>
//                     </svg>
//                 </div>

//                 <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
//                     <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
//                         {/* Left Content */}
//                         <div className="text-white z-10">
//                             <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
//                                 Renyahnya Kebahagiaan
//                                 <br />
//                                 <span className="text-yellow-300">dalam Setiap Gigitan</span>
//                             </h1>

//                             <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
//                                 Setiap gigitan adalah perpaduan sempurna antara renyah di luar dan lembut di dalam
//                             </p>

//                             <div className="mb-8">
//                                 <p className="text-2xl text-yellow-300 font-bold">
//                                     <span ref={typedRef}>{typedText}</span>
//                                     <span className="animate-pulse">|</span>
//                                 </p>
//                             </div>

//                             <div className="flex flex-wrap gap-4">
//                                 <button className="px-8 py-4 bg-yellow-400 text-red-700 font-bold rounded-full hover:bg-yellow-300 transition shadow-2xl text-lg">
//                                     Promo
//                                 </button>
//                                 <button className="px-8 py-4 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition shadow-xl text-lg">
//                                     Pesan
//                                 </button>
//                             </div>
//                         </div>

//                         {/* Right Content - Chicken Images */}
//                         <div className="relative z-10 hidden lg:block">
//                             <div className="relative h-[600px] flex items-center justify-center">
//                                 {/* Main Container Box - White takeout style */}
//                                 <div className="relative w-full h-full">
//                                     {/* White Box Container */}
//                                     <div className="absolute bottom-0 right-0 w-4/5 h-3/4 bg-white rounded-3xl shadow-2xl transform rotate-3 overflow-hidden">
//                                         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-50"></div>
//                                     </div>

//                                     {/* Chicken Images Arrangement */}
//                                     <div className="relative w-full h-full">
//                                         {/* Center - Main Chicken (Broiler) */}
//                                         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 z-30">
//                                             <div className="w-full h-full rounded-full overflow-hidden shadow-2xl">
//                                                 <img
//                                                     src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80"
//                                                     alt="Ayam Broiler"
//                                                     className="w-full h-full object-cover"
//                                                 />
//                                             </div>
//                                         </div>

//                                         {/* Top Left - Ayam Kampung */}
//                                         <div className="absolute top-8 left-12 w-48 h-48 z-20">
//                                             <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
//                                                 <img
//                                                     src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&q=80"
//                                                     alt="Ayam Kampung"
//                                                     className="w-full h-full object-cover"
//                                                 />
//                                             </div>
//                                         </div>

//                                         {/* Top Right - Ayam Merah */}
//                                         <div className="absolute top-20 right-8 w-40 h-40 z-20">
//                                             <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
//                                                 <img
//                                                     src="https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=300&q=80"
//                                                     alt="Ayam Merah"
//                                                     className="w-full h-full object-cover"
//                                                 />
//                                             </div>
//                                         </div>

//                                         {/* Bottom Right - Ayam Pejantan */}
//                                         <div className="absolute bottom-8 right-16 w-44 h-44 z-20">
//                                             <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white">
//                                                 <img
//                                                     src="https://images.unsplash.com/photo-1562160694-57c01cd1b6c9?w=300&q=80"
//                                                     alt="Ayam Pejantan"
//                                                     className="w-full h-full object-cover"
//                                                 />
//                                             </div>
//                                         </div>

//                                         {/* Decorative Tomato Slices */}
//                                         <div className="absolute bottom-12 left-8 w-16 h-16 z-10">
//                                             <div className="w-full h-full bg-red-500 rounded-full opacity-80 shadow-lg"></div>
//                                         </div>
//                                         <div className="absolute bottom-20 left-20 w-12 h-12 z-10">
//                                             <div className="w-full h-full bg-red-600 rounded-full opacity-70 shadow-lg"></div>
//                                         </div>
//                                         <div className="absolute bottom-16 left-4 w-14 h-14 z-10">
//                                             <div className="w-full h-full bg-red-500 rounded-full opacity-60 shadow-lg"></div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Mobile Chicken Display */}
//                         <div className="lg:hidden relative h-80">
//                             <div className="absolute inset-0 flex items-center justify-center">
//                                 <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white">
//                                     <img
//                                         src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80"
//                                         alt="Ayam"
//                                         className="w-full h-full object-cover"
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* About Section */}
//             <section id="about" className="py-20 px-6 lg:px-12 bg-white">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="grid lg:grid-cols-2 gap-12 items-center">
//                         <div className="relative">
//                             <img
//                                 src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
//                                 alt="About Us"
//                                 className="w-full h-96 object-cover rounded-3xl shadow-xl"
//                             />
//                         </div>
//                         <div>
//                             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">About Us</h2>
//                             <p className="text-lg text-gray-600 mb-4 leading-relaxed">
//                                 AyamPintar adalah platform digital yang dirancang untuk membantu peternak dan pedagang ayam dalam mengelola bisnis mereka dengan data yang akurat dan prediksi harga yang tepat.
//                             </p>
//                             <p className="text-lg text-gray-600 leading-relaxed">
//                                 <strong className="text-green-600">Fitur Unggulan:</strong><br />
//                                 ✔ Harga pasar real-time dari berbagai sumber<br />
//                                 ✔ Prediksi harga berbasis machine learning<br />
//                                 ✔ Web Penjualan Ayam berbagai jenis lengkap<br />
//                                 ✔ Analisis tren pasar dan rekomendasi bisnis
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Catalog Section */}
//             <section id="price-list" className="py-20 px-6 lg:px-12 bg-gray-50">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="text-center mb-16">
//                         <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//                             Penjualan Ayam per Jenis Unggulan
//                         </h2>
//                         <p className="text-lg text-gray-600">
//                             Pilihan ayam berkualitas dengan standar akademik terbaik.
//                         </p>
//                     </div>

//                     <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//                         {[
//                             {
//                                 name: "Ayam Broiler",
//                                 grade: "Grade A",
//                                 price: "24.000",
//                                 desc: "Kualitas daging tebal dan pertumbuhan cepat.",
//                                 img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80",
//                             },
//                             {
//                                 name: "Ayam Kampung",
//                                 grade: "Grade A",
//                                 price: "45.000",
//                                 desc: "Tekstur daging khas dan rasa lebih gurih.",
//                                 img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80",
//                             },
//                             {
//                                 name: "Ayam Merah",
//                                 grade: "Grade A",
//                                 price: "38.000",
//                                 desc: "Produktivitas telur tinggi, cocok untuk peternak.",
//                                 img: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=400&q=80",
//                             },
//                             {
//                                 name: "Ayam Pejantan",
//                                 grade: "Grade A",
//                                 price: "32.000",
//                                 desc: "Alternatif ayam kampung dengan harga ekonomis.",
//                                 img: "https://images.unsplash.com/photo-1562160694-57c01cd1b6c9?w=400&q=80",
//                             },
//                         ].map((item, idx) => (
//                             <div
//                                 key={idx}
//                                 className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-green-500 transition-all duration-300"
//                             >
//                                 <div className="relative h-48 overflow-hidden bg-gray-100">
//                                     <img
//                                         src={item.img}
//                                         alt={item.name}
//                                         className="w-full h-full object-cover"
//                                     />
//                                     <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
//                                         {item.grade}
//                                     </div>
//                                 </div>
//                                 <div className="p-6">
//                                     <h3 className="text-xl font-bold text-gray-900 mb-2">
//                                         {item.name}
//                                     </h3>
//                                     <p className="text-sm text-gray-600 mb-4">
//                                         {item.desc}
//                                     </p>
//                                     <div className="flex justify-between items-center mb-4">
//                                         <div>
//                                             <p className="text-xs text-gray-500">
//                                                 Estimasi Harga
//                                             </p>
//                                             <p className="text-2xl font-bold text-green-600">
//                                                 Rp {item.price}
//                                             </p>
//                                         </div>
//                                     </div>
//                                     <button className="w-full py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition">
//                                         Lihat Detail
//                                     </button>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Prediction Section */}
//             <section id="prediction" className="py-20 px-6 lg:px-12 bg-white">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-3xl p-12 lg:p-16 shadow-2xl">
//                         <div className="grid lg:grid-cols-2 gap-12 items-center">
//                             <div className="text-white">
//                                 <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//                                     Analisis & Prediksi
//                                     <br />
//                                     Harga Cerdas
//                                 </h2>
//                                 <p className="text-lg text-green-50 mb-8 leading-relaxed">
//                                     Gunakan teknologi machine learning kami
//                                     untuk memprediksi pergerakan harga ayam di
//                                     pasar masa depan. Bantu keputusan bisnis
//                                     Anda dengan data yang lebih akurat.
//                                 </p>
//                                 <div className="flex flex-wrap gap-4">
//                                     <button className="px-8 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition shadow-lg">
//                                         Coba Prediksi Sekarang
//                                     </button>
//                                     <button className="px-8 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-400 transition">
//                                         Pelajari Metodologi
//                                     </button>
//                                 </div>
//                             </div>

//                             <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
//                                 <div className="flex items-center justify-between mb-6">
//                                     <h3 className="text-white font-bold text-lg">
//                                         Grafik Prediksi 30 Hari
//                                     </h3>
//                                     <svg
//                                         className="w-6 h-6 text-white"
//                                         fill="none"
//                                         stroke="currentColor"
//                                         viewBox="0 0 24 24"
//                                     >
//                                         <path
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth={2}
//                                             d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
//                                         />
//                                     </svg>
//                                 </div>

//                                 <div className="flex items-end justify-between h-48 gap-4">
//                                     {[40, 55, 45, 65, 80, 70, 60].map(
//                                         (height, idx) => (
//                                             <div
//                                                 key={idx}
//                                                 className="flex-1 flex flex-col items-center gap-2"
//                                             >
//                                                 <div
//                                                     className="w-full bg-white/30 hover:bg-white/50 rounded-t-lg transition-all cursor-pointer"
//                                                     style={{
//                                                         height: `${height}%`,
//                                                     }}
//                                                 ></div>
//                                                 <span className="text-xs text-white/70">
//                                                     W{idx + 1}
//                                                 </span>
//                                             </div>
//                                         )
//                                     )}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

