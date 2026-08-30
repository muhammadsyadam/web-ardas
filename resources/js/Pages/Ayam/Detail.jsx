import { Head, useForm, Link, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";

// ─── Format helpers ─────────────────────────────────────────────
const fmt = (n) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(n);

// ─── Grade badge ─────────────────────────────────────────────────
const GRADE_INFO = {
    A: { label: "Premium",  color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0", desc: "Kualitas terbaik, bobot ideal, tampilan sempurna." },
    B: { label: "Standar",  color: "#b45309", bg: "#fffbeb", border: "#fde68a", desc: "Kualitas baik dengan harga lebih terjangkau." },
    C: { label: "Ekonomis", color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe", desc: "Pilihan hemat dengan kualitas yang tetap terjaga." },
};

export default function Detail({ ayam }) {
    const user      = usePage().props.auth.user;
    const { post: postLogout } = useForm();

    const [isSticky,       setIsSticky]       = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeImg,      setActiveImg]      = useState("hidup");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const { data, setData, post } = useForm({
        ayam:  ayam.slug,
        grade: "A",
        qty:   1,
        price: ayam.harga.A,
    });

    useEffect(() => {
        const fn = () => setIsSticky(window.scrollY > 10);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    const handleLogout = (e) => { e.preventDefault(); postLogout("/logout"); };
    const submit = () => { post("/order"); };

    const selectedGrade = GRADE_INFO[data.grade] || GRADE_INFO.A;
    const total         = data.qty * data.price;

    return (
        <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Head title={`${ayam.nama} — Ayam Cerdas`} />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
            <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet"/>

            {/* ── Navbar ── */}
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3" : "bg-white py-5"}`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10">
                    <Link href="/dashboard" className="flex items-center gap-2.5">
                        <img src="/assets/logo.png" alt="logo" className="h-9 w-9 object-contain"/>
                        <span className="text-lg font-bold text-gray-900">Ayam Cerdas</span>
                    </Link>
                    

                    <nav className="hidden lg:flex items-center gap-8">
                        <Link href="/dashboard"   className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Beranda</Link>
                        <Link href="/prediksi"    className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Prediksi Stok</Link>
                        <Link href="/dashboard#catalog" className="text-sm font-medium text-green-600 font-semibold">Katalog</Link>
                    </nav>

                    <div className="hidden lg:flex items-center gap-3 relative">
                        <button onClick={() => setActiveDropdown(!activeDropdown)}
                            className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition-all">
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span>{user.name}</span>
                            <i className={`fas fa-chevron-${activeDropdown ? "up" : "down"} text-xs text-gray-400`}/>
                        </button>
                        {activeDropdown && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                                <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                                    <i className="fas fa-user text-gray-400 w-4"/> Profil Saya
                                </Link>
                                <Link href="/prediksi" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                                    <i className="fas fa-chart-bar text-gray-400 w-4"/> Prediksi Stok
                                </Link>
                                <div className="border-t border-gray-100 mt-1 pt-1">
                                    <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition">
                                        <i className="fas fa-sign-out-alt w-4"/> Keluar
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
                        </svg>
                    </button>
                </div>

                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-1">
                        <Link href="/dashboard" className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl">Beranda</Link>
                        <Link href="/prediksi"  className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl">Prediksi Stok</Link>
                        <div className="border-t border-gray-100 pt-3 mt-2">
                            <Link href="/profile" className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl">Profil Saya</Link>
                            <button onClick={handleLogout} className="block w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl">Keluar</button>
                        </div>
                    </div>
                )}
            </header>

            {/* ── Konten ── */}
            <div className="pt-24 pb-16 px-6 lg:px-10">
                <div className="max-w-6xl mx-auto">

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
                        <Link href="/dashboard" className="hover:text-green-600 transition font-medium">Beranda</Link>
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                        </svg>
                        <span className="text-gray-600 font-medium">{ayam.nama}</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* ── Kolom Kiri: Gambar ── */}
                        <div className="space-y-4">
                            {/* Gambar utama */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                                <div className="relative h-80 bg-gray-50 flex items-center justify-center p-8">
                                    <img
                                        src={activeImg === "hidup" ? ayam.gambar_hidup : ayam.gambar_daging}
                                        alt={activeImg === "hidup" ? "Ayam Hidup" : "Daging Ayam"}
                                        className="max-w-full max-h-full object-contain transition-all duration-300"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-100">
                                            {activeImg === "hidup" ? "Ayam Hidup" : "Daging Ayam"}
                                        </span>
                                    </div>
                                </div>

                                {/* Thumbnail switcher */}
                                <div className="flex border-t border-gray-100">
                                    {[
                                        { key: "hidup",  src: ayam.gambar_hidup,  label: "Hidup" },
                                        { key: "daging", src: ayam.gambar_daging, label: "Daging" },
                                    ].map(({ key, src, label }) => (
                                        <button key={key} onClick={() => setActiveImg(key)}
                                            className={`flex-1 flex flex-col items-center gap-2 py-4 px-6 transition-all ${activeImg === key ? "bg-green-50 border-t-2 border-green-500" : "hover:bg-gray-50"}`}>
                                            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-100">
                                                <img src={src} alt={label} className="w-full h-full object-cover"/>
                                            </div>
                                            <span className={`text-xs font-semibold ${activeImg === key ? "text-green-600" : "text-gray-500"}`}>{label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Info singkat */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                                <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                    Tentang Produk
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { l: "Jenis",    v: ayam.nama },
                                        { l: "Grade",    v: "Tersedia A, B, C" },
                                        { l: "Satuan",   v: "Per kilogram (kg)" },
                                        { l: "Status",   v: "Tersedia",  green: true },
                                    ].map(({ l, v, green }) => (
                                        <div key={l} className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">{l}</span>
                                            <span className={`font-semibold ${green ? "text-green-600" : "text-gray-800"}`}>{v}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ── Kolom Kanan: Form Pesan ── */}
                        <div className="space-y-4">

                            {/* Header produk */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                                <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"/>
                                    Stok Tersedia
                                </div>
                                <h1 className="text-3xl font-black text-gray-900 mb-2">{ayam.nama}</h1>
                                <p className="text-gray-500 text-sm mb-6">
                                    Pilih grade dan jumlah kilogram untuk melanjutkan pemesanan.
                                </p>

                                {/* Harga rentang */}
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs text-gray-400">Harga mulai dari</span>
                                    <span className="text-2xl font-black text-green-600">
                                        {fmt(Math.min(...Object.values(ayam.harga)))}
                                    </span>
                                    <span className="text-xs text-gray-400">/ kg</span>
                                </div>
                            </div>

                            {/* Form order */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-6">
                                <h2 className="text-lg font-bold text-gray-900">Detail Pesanan</h2>

                                {/* Grade */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                                        Pilih Grade
                                    </label>
                                    <div className="space-y-2">
                                        {Object.entries(ayam.harga).map(([g, harga]) => {
                                            const info    = GRADE_INFO[g] || GRADE_INFO.A;
                                            const aktif   = data.grade === g;
                                            return (
                                                <button key={g} type="button"
                                                    onClick={() => { setData("grade", g); setData("price", harga); }}
                                                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                                                        aktif ? "border-green-500 bg-green-50" : "border-gray-100 bg-gray-50 hover:border-gray-200"
                                                    }`}>
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black transition-all ${
                                                        aktif ? "bg-green-600 text-white" : "bg-white text-gray-400 border border-gray-200"
                                                    }`}>
                                                        {g}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-0.5">
                                                            <span className="text-sm font-bold text-gray-900">Grade {g}</span>
                                                            <span style={{ background: info.bg, color: info.color, border: `1px solid ${info.border}` }}
                                                                className="text-xs font-semibold px-2 py-0.5 rounded-full">
                                                                {info.label}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-400 truncate">{info.desc}</p>
                                                    </div>
                                                    <span className="text-sm font-black text-green-600 shrink-0">{fmt(harga)}/kg</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Jumlah */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                                        Jumlah (Kg)
                                    </label>
                                    <div className="flex items-center gap-3">
                                        <button type="button"
                                            onClick={() => setData("qty", Math.max(1, data.qty - 1))}
                                            className="w-12 h-12 rounded-2xl border-2 border-gray-200 hover:border-green-400 flex items-center justify-center text-gray-600 hover:text-green-600 transition font-bold text-lg">
                                            −
                                        </button>
                                        <input type="number" min="1" value={data.qty}
                                            onChange={e => setData("qty", Math.max(1, parseInt(e.target.value) || 1))}
                                            className="flex-1 text-center border-2 border-gray-200 rounded-2xl py-3 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"/>
                                        <button type="button"
                                            onClick={() => setData("qty", data.qty + 1)}
                                            className="w-12 h-12 rounded-2xl border-2 border-gray-200 hover:border-green-400 flex items-center justify-center text-gray-600 hover:text-green-600 transition font-bold text-lg">
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Ringkasan harga */}
                            <div className="bg-gray-900 rounded-3xl p-7">
                                <div className="space-y-3 mb-6">
                                    {[
                                        { l: "Harga per kg",   v: fmt(data.price) },
                                        { l: "Jumlah",         v: `${data.qty} kg` },
                                        { l: "Grade",          v: `Grade ${data.grade} — ${selectedGrade.label}` },
                                    ].map(({ l, v }) => (
                                        <div key={l} className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">{l}</span>
                                            <span className="text-white font-medium">{v}</span>
                                        </div>
                                    ))}
                                    <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                                        <span className="text-gray-400 text-sm">Total Pembayaran</span>
                                        <span className="text-2xl font-black text-green-400">{fmt(total)}</span>
                                    </div>
                                </div>

                                <button onClick={submit}
                                    className="w-full py-4 bg-green-500 hover:bg-green-400 text-white font-bold rounded-2xl transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-900/30">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                    </svg>
                                    Checkout Sekarang
                                </button>

                                <Link href="/dashboard"
                                    className="block text-center mt-3 text-xs text-gray-500 hover:text-white transition">
                                    ← Kembali ke katalog
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


// import { Head, useForm, Link, usePage } from "@inertiajs/react";
// import { useState, useEffect } from "react";

// export default function Detail({ ayam }) {
//     const user = usePage().props.auth.user;
//     const { post: postLogout } = useForm();
//     const [isSticky, setIsSticky] = useState(false);
//     const [activeDropdown, setActiveDropdown] = useState(null);

//     const { data, setData, post } = useForm({
//         ayam: ayam.slug,
//         grade: "A",
//         qty: 1,
//         price: ayam.harga.A,
//     });

//     useEffect(() => {
//         const handleScroll = () => setIsSticky(window.scrollY > 10);
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const handleLogout = (e) => {
//         e.preventDefault();
//         postLogout("/logout");
//     };

//     const submit = () => {
//         post("/order");
//     };

//     const totalPrice = (data.qty * data.price).toLocaleString("id-ID");

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
//             <Head title={`Detail ${ayam.nama}`} />

//             {/* Header */}
//             <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white shadow-lg py-3" : "bg-white/95 py-5"}`}>
//                 <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
//                     <Link href="/dashboard" className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
//                             <img src="/assets/logo.png" alt="logo" className="h-8" />
//                         </div>
//                         <span className="text-2xl font-bold text-green-600">ARDAS</span>
//                     </Link>

//                     <nav className="hidden md:flex items-center gap-6">
//                         <Link href="/dashboard" className="text-gray-700 font-medium hover:text-green-600 transition">Home</Link>
//                         <Link href="/dashboard" className="text-gray-700 font-medium hover:text-green-600 transition">Price List</Link>
//                         <Link href="/dashboard" className="text-gray-700 font-medium hover:text-green-600 transition">Prediksi</Link>
//                     </nav>

//                     <div className="relative">
//                         <button onClick={() => setActiveDropdown(!activeDropdown)} className="flex items-center gap-2 text-gray-800 font-medium hover:text-green-600 transition">
//                             <i className="fas fa-user-circle text-2xl"></i>
//                             <span className="hidden md:inline">{user.name}</span>
//                             <i className={`fas fa-chevron-${activeDropdown ? "up" : "down"} text-sm`}></i>
//                         </button>

//                         {activeDropdown && (
//                             <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-xl py-2 border">
//                                 <Link href="/profile" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 transition">
//                                     <i className="fas fa-user w-5"></i>
//                                     <span>Profile</span>
//                                 </Link>
//                                 <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition w-full text-left">
//                                     <i className="fas fa-sign-out-alt w-5"></i>
//                                     <span>Logout</span>
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </header>

//             {/* Content */}
//             <div className="pt-28 pb-16 px-4 sm:px-6">
//                 <div className="max-w-6xl mx-auto">
//                     {/* Breadcrumb */}
//                     <div className="flex items-center gap-2 text-sm mb-6">
//                         <Link href="/dashboard" className="text-green-600 hover:underline">Dashboard</Link>
//                         <span className="text-gray-400">/</span>
//                         <span className="text-gray-600">{ayam.nama}</span>
//                     </div>

//                     <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
//                         <div className="grid lg:grid-cols-2 gap-0">
//                             {/* Left: Images */}
//                             <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 lg:p-12">
//                                 <div className="space-y-4">
//                                     <div className="relative group bg-white rounded-2xl shadow-lg overflow-hidden">
//                                         <div className="w-full h-64 flex items-center justify-center p-4">
//                                             <img src={ayam.gambar_hidup} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300" alt="Ayam Hidup" />
//                                         </div>
//                                         <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-sm font-semibold text-gray-700">Ayam Hidup</div>
//                                     </div>
//                                     <div className="relative group bg-white rounded-2xl shadow-lg overflow-hidden">
//                                         <div className="w-full h-64 flex items-center justify-center p-4">
//                                             <img src={ayam.gambar_daging} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300" alt="Daging Ayam" />
//                                         </div>
//                                         <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-sm font-semibold text-gray-700">Daging Ayam</div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Right: Form */}
//                             <div className="p-8 lg:p-12">
//                                 <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">Tersedia</div>
//                                 <h1 className="text-4xl font-bold text-gray-900 mb-2">{ayam.nama}</h1>
//                                 <p className="text-gray-500 mb-8">Pilih grade dan jumlah untuk melanjutkan pemesanan</p>

//                                 <div className="space-y-6">
//                                     {/* Grade Select */}
//                                     <div>
//                                         <label className="block text-sm font-semibold text-gray-700 mb-2">Grade Ayam</label>
//                                         <select
//                                             className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
//                                             value={data.grade}
//                                             onChange={(e) => {
//                                                 setData("grade", e.target.value);
//                                                 setData("price", ayam.harga[e.target.value]);
//                                             }}
//                                         >
//                                             {Object.keys(ayam.harga).map((g) => (
//                                                 <option key={g} value={g}>
//                                                     Grade {g} - Rp {ayam.harga[g].toLocaleString("id-ID")}/kg
//                                                 </option>
//                                             ))}
//                                         </select>
//                                     </div>

//                                     {/* Quantity Input */}
//                                     <div>
//                                         <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah (Kg)</label>
//                                         <input
//                                             type="number"
//                                             min="1"
//                                             className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
//                                             value={data.qty}
//                                             onChange={(e) => setData("qty", e.target.value)}
//                                         />
//                                     </div>

//                                     {/* Price Display */}
//                                     <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 p-6 rounded-2xl">
//                                         <div className="flex justify-between items-center">
//                                             <div>
//                                                 <p className="text-sm text-gray-600 mb-1">Total Pembayaran</p>
//                                                 <p className="text-3xl font-bold text-green-600">Rp {totalPrice}</p>
//                                             </div>
//                                             <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
//                                                 <i className="fas fa-shopping-cart text-white text-xl"></i>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Checkout Button */}
//                                     <button
//                                         onClick={submit}
//                                         className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:from-green-700 hover:to-green-800 transform hover:-translate-y-1 transition-all duration-200"
//                                     >
//                                         <i className="fas fa-check-circle mr-2"></i>
//                                         Checkout Sekarang
//                                     </button>

//                                     <Link href="/dashboard" className="block text-center text-gray-600 hover:text-green-600 font-medium transition">
//                                         <i className="fas fa-arrow-left mr-2"></i>
//                                         Kembali ke Dashboard
//                                     </Link>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
