// import { useForm, Link, usePage, Head } from "@inertiajs/react";
// import { useState, useEffect } from "react";
// import { ShoppingCart } from "lucide-react";

// export default function Checkout({ order }) {
//     const user = usePage().props.auth.user;
//     const { post: postLogout } = useForm();
//     const [isSticky, setIsSticky] = useState(false);
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [fileName, setFileName] = useState("");

//     const { data, setData, post } = useForm({
//         payment_proof: null,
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

//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         setData("payment_proof", file);
//         setFileName(file ? file.name : "");
//     };

//     const submit = () => {
//         post(`/checkout/${order.id}`);
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
//             <Head title="Checkout - AyamPintar" />

//             {/* Header */}
//             <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white shadow-lg py-3" : "bg-white/95 py-5"}`}>
//                 <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
//                     <Link href="/dashboard" className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
//                             <img src="/assets/logo.png" alt="logo" className="h-8" />
//                         </div>
//                         <span className="text-2xl font-bold text-green-600">Ayam Cerdas</span>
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
//             <div className="pt-28 pb-16 px-4">
//                 <div className="max-w-4xl mx-auto">
//                     {/* Breadcrumb */}
//                     <div className="flex items-center gap-2 text-sm mb-6">
//                         <Link href="/dashboard" className="text-green-600 hover:underline">Dashboard</Link>
//                         <span className="text-gray-400">/</span>
//                         <span className="text-gray-600">Checkout</span>
//                     </div>

//                     <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
//                         {/* Header Card */}
//                         <div className="bg-gradient-to-r from-green-600 to-green-700 p-8 text-white">
//                             <div className="flex items-center gap-3 mb-2">
//                                 <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
//                                     <ShoppingCart className="w-6 h-6 text-white" />
//                                 </div>
//                                 <div>
//                                     <h1 className="text-3xl font-bold">Checkout</h1>
//                                     <p className="text-green-100">Order ID: #{order.id}</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="p-8 lg:p-10">
//                             {/* Order Summary */}
//                             <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-2xl p-6 mb-8">
//                                 <div className="flex justify-between items-center mb-4">
//                                     <span className="text-gray-700 font-semibold">Total Pembayaran</span>
//                                     <span className="text-3xl font-bold text-green-600">
//                                         Rp {order.total_price.toLocaleString("id-ID")}
//                                     </span>
//                                 </div>
//                                 <div className="pt-4 border-t border-green-300">
//                                     <p className="text-sm text-gray-600">
//                                         <i className="fas fa-info-circle mr-2"></i>
//                                         Silakan transfer sesuai nominal di atas
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Payment Instructions */}
//                             <div className="mb-8">
//                                 <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                                     <i className="fas fa-university text-green-600"></i>
//                                     Informasi Rekening Transfer
//                                 </h3>

//                                 <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-6">
//                                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                                         <div>
//                                             <p className="text-xs text-gray-500 mb-1">Nama Bank</p>
//                                             <p className="font-bold text-gray-900 text-lg">Bank BCA</p>
//                                         </div>
//                                         <div>
//                                             <p className="text-xs text-gray-500 mb-1">Nomor Rekening</p>
//                                             <div className="flex items-center gap-2">
//                                                 <p className="font-bold text-gray-900 text-lg">1234567890</p>
//                                                 <button className="text-green-600 hover:text-green-700" title="Copy">
//                                                     <i className="fas fa-copy"></i>
//                                                 </button>
//                                             </div>
//                                         </div>
//                                         <div>
//                                             <p className="text-xs text-gray-500 mb-1">Atas Nama</p>
//                                             <p className="font-bold text-gray-900 text-lg">PT. ARDAS</p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Upload Section */}
//                             <div className="mb-8">
//                                 <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                                     <i className="fas fa-cloud-upload-alt text-green-600"></i>
//                                     Upload Bukti Transfer
//                                 </h3>

//                                 <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-green-500 transition-all duration-300 cursor-pointer bg-gray-50 hover:bg-green-50">
//                                     <input
//                                         type="file"
//                                         id="file-upload"
//                                         className="hidden"
//                                         accept="image/*"
//                                         onChange={handleFileChange}
//                                     />
//                                     <label htmlFor="file-upload" className="cursor-pointer">
//                                         <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                                             <i className="fas fa-image text-green-600 text-2xl"></i>
//                                         </div>
//                                         <p className="text-gray-700 font-semibold mb-2">
//                                             {fileName || "Pilih file bukti transfer"}
//                                         </p>
//                                         <p className="text-sm text-gray-500">
//                                             Format: JPG, PNG, PDF (Max 5MB)
//                                         </p>
//                                     </label>
//                                 </div>
//                             </div>

//                             {/* Action Buttons */}
//                             <div className="flex flex-col sm:flex-row gap-4">
//                                 <button
//                                     onClick={submit}
//                                     disabled={!data.payment_proof}
//                                     className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:from-green-700 hover:to-green-800 transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//                                 >
//                                     <i className="fas fa-paper-plane mr-2"></i>
//                                     Kirim Bukti Transfer
//                                 </button>
//                                 <Link
//                                     href="/dashboard"
//                                     className="sm:w-auto w-full text-center px-6 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"
//                                 >
//                                     <i className="fas fa-times mr-2"></i>
//                                     Batal
//                                 </Link>
//                             </div>

//                             {/* Help Text */}
//                             <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
//                                 <i className="fas fa-lightbulb text-blue-600 text-xl"></i>
//                                 <div className="text-sm text-blue-800">
//                                     <p className="font-semibold mb-1">Tips Pembayaran:</p>
//                                     <p>Pastikan nominal transfer sesuai dengan total pembayaran. Upload bukti transfer yang jelas untuk proses verifikasi lebih cepat.</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

import { useForm, Link, usePage, Head } from "@inertiajs/react";
import { useState, useEffect } from "react";

// ─── Format helper ───────────────────────────────────────────────
const fmt = (n) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(n);

// ─── Langkah progress ────────────────────────────────────────────
const STEPS = ["Detail Pesanan", "Pembayaran", "Konfirmasi"];

export default function Checkout({ order }) {
    const user      = usePage().props.auth.user;
    const { post: postLogout } = useForm();

    const [isSticky,       setIsSticky]       = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [fileName,       setFileName]       = useState("");
    const [previewUrl,     setPreviewUrl]     = useState(null);
    const [copied,         setCopied]         = useState(false);

    const { data, setData, post } = useForm({ payment_proof: null });

    useEffect(() => {
        const fn = () => setIsSticky(window.scrollY > 10);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    const handleLogout   = (e) => { e.preventDefault(); postLogout("/logout"); };
    const submit         = () => { post(`/checkout/${order.id}`); };

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData("payment_proof", file);
        setFileName(file.name);
        const reader = new FileReader();
        reader.onloadend = () => setPreviewUrl(reader.result);
        reader.readAsDataURL(file);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (!file) return;
        setData("payment_proof", file);
        setFileName(file.name);
        const reader = new FileReader();
        reader.onloadend = () => setPreviewUrl(reader.result);
        reader.readAsDataURL(file);
    };

    const copyRekening = () => {
        navigator.clipboard.writeText("1234567890");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Format nama ayam dari slug
    const namaAyam = order.ayam
        ? order.ayam.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
        : "Ayam";

    return (
        <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Head title="Checkout — Ayam Cerdas"/>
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
                        <Link href="/dashboard"        className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Beranda</Link>
                        <Link href="/prediksi"         className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Prediksi Stok</Link>
                        <Link href="/dashboard#catalog" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Katalog</Link>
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
                            <button onClick={handleLogout} className="block w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl">Keluar</button>
                        </div>
                    </div>
                )}
            </header>

            {/* ── Konten ── */}
            <div className="pt-24 pb-16 px-6 lg:px-10">
                <div className="max-w-5xl mx-auto">

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
                        <Link href="/dashboard" className="hover:text-green-600 transition font-medium">Beranda</Link>
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                        </svg>
                        <span className="text-gray-600 font-medium">Checkout</span>
                    </div>

                    {/* Progress steps */}
                    <div className="flex items-center gap-0 mb-10">
                        {STEPS.map((step, i) => (
                            <div key={step} className="flex items-center flex-1 last:flex-none">
                                <div className="flex items-center gap-2">
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                                        i === 1 ? "bg-green-600 text-white ring-4 ring-green-100"
                                        : i < 1  ? "bg-green-600 text-white"
                                        :          "bg-gray-100 text-gray-400"
                                    }`}>
                                        {i < 1
                                            ? <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                                            : i + 1}
                                    </div>
                                    <span className={`text-xs font-semibold hidden sm:block ${i <= 1 ? "text-gray-900" : "text-gray-400"}`}>
                                        {step}
                                    </span>
                                </div>
                                {i < STEPS.length - 1 && (
                                    <div className={`flex-1 h-px mx-3 ${i < 1 ? "bg-green-300" : "bg-gray-200"}`}/>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-5 gap-8">

                        {/* ── Kiri: Pembayaran ── */}
                        <div className="lg:col-span-3 space-y-5">

                            {/* Rekening tujuan */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                                <h2 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/>
                                    </svg>
                                    Rekening Tujuan Transfer
                                </h2>
                                <p className="text-xs text-gray-400 mb-6">Transfer tepat sesuai nominal yang tertera pada ringkasan pesanan.</p>

                                <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-gray-400 mb-1">Bank</p>
                                            <p className="text-base font-bold text-gray-900">Bank BCA</p>
                                        </div>
                                        <div className="w-12 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                            <span className="text-white text-xs font-black">BCA</span>
                                        </div>
                                    </div>
                                    <div className="border-t border-gray-200 pt-4">
                                        <p className="text-xs text-gray-400 mb-1">Nomor Rekening</p>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl font-black text-gray-900 tracking-widest">1234·5678·90</span>
                                            <button onClick={copyRekening}
                                                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                                                    copied ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                                                }`}>
                                                {copied
                                                    ? <><svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>Tersalin</>
                                                    : <><svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>Salin</>}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="border-t border-gray-200 pt-4">
                                        <p className="text-xs text-gray-400 mb-1">Atas Nama</p>
                                        <p className="text-base font-bold text-gray-900">PT. Ayam Cerdas Indonesia</p>
                                    </div>
                                </div>
                            </div>

                            {/* Upload bukti */}
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                                <h2 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                                    </svg>
                                    Upload Bukti Transfer
                                </h2>
                                <p className="text-xs text-gray-400 mb-6">Upload screenshot atau foto bukti transfer yang jelas.</p>

                                {/* Drop zone */}
                                <label htmlFor="file-upload"
                                    onDrop={handleDrop}
                                    onDragOver={e => e.preventDefault()}
                                    className={`block cursor-pointer rounded-2xl border-2 border-dashed transition-all ${
                                        previewUrl
                                            ? "border-green-300 bg-green-50 p-4"
                                            : "border-gray-200 bg-gray-50 hover:border-green-400 hover:bg-green-50 p-10 text-center"
                                    }`}>

                                    {previewUrl ? (
                                        <div className="relative">
                                            <img src={previewUrl} alt="Preview" className="w-full h-48 object-cover rounded-xl"/>
                                            <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                                                </svg>
                                                Terpilih
                                            </div>
                                            <p className="text-xs text-gray-500 mt-3 text-center truncate">{fileName}</p>
                                            <p className="text-xs text-green-600 text-center mt-1 font-medium">Klik untuk mengganti file</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                                <svg className="w-7 h-7 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                                </svg>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-700 mb-1">Drag & drop atau klik untuk pilih file</p>
                                            <p className="text-xs text-gray-400">Format: JPG, PNG, PDF · Maksimal 5MB</p>
                                        </>
                                    )}
                                    <input id="file-upload" type="file" accept="image/*,.pdf" className="hidden" onChange={handleFile}/>
                                </label>
                            </div>

                            {/* Tips */}
                            <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4 flex items-start gap-3">
                                <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                                <div className="text-xs text-blue-700 leading-relaxed">
                                    <span className="font-semibold">Tips:</span> Pastikan nominal transfer sesuai dengan total pembayaran dan gambar bukti transfer terlihat jelas agar proses verifikasi lebih cepat.
                                </div>
                            </div>
                        </div>

                        {/* ── Kanan: Ringkasan ── */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 sticky top-24">
                                <h3 className="text-base font-bold text-gray-900 mb-6">Ringkasan Pesanan</h3>

                                {/* ID Order */}
                                <div className="bg-gray-50 rounded-2xl px-4 py-3 flex items-center justify-between mb-5">
                                    <span className="text-xs text-gray-400">Order ID</span>
                                    <span className="text-sm font-bold text-gray-800">#{String(order.id).padStart(6, "0")}</span>
                                </div>

                                {/* Detail item */}
                                <div className="space-y-3 mb-5">
                                    {[
                                        { l: "Produk",  v: namaAyam },
                                        { l: "Grade",   v: `Grade ${order.grade}` },
                                        { l: "Jumlah",  v: `${order.qty} kg` },
                                        { l: "Harga/kg",v: fmt(order.price) },
                                    ].map(({ l, v }) => (
                                        <div key={l} className="flex items-center justify-between text-sm">
                                            <span className="text-gray-400">{l}</span>
                                            <span className="font-semibold text-gray-800">{v}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Total */}
                                <div className="border-t border-gray-100 pt-5 mb-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">Total Pembayaran</span>
                                        <span className="text-2xl font-black text-green-600">{fmt(order.total_price)}</span>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="flex items-center gap-2 mb-6">
                                    <span className="w-2 h-2 rounded-full bg-amber-400"/>
                                    <span className="text-xs text-amber-700 font-semibold">Menunggu Pembayaran</span>
                                </div>

                                {/* Tombol kirim */}
                                <button onClick={submit} disabled={!data.payment_proof}
                                    className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-200 disabled:opacity-40 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2">
                                    {!data.payment_proof
                                        ? <><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>Pilih Bukti Transfer Dulu</>
                                        : <><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>Kirim Bukti Transfer</>}
                                </button>

                                <Link href="/dashboard"
                                    className="block text-center mt-3 text-xs text-gray-400 hover:text-gray-600 transition">
                                    Batalkan pesanan
                                </Link>

                                {/* Keamanan */}
                                <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                                    </svg>
                                    <p className="text-xs text-gray-400">Transaksi aman & terverifikasi tim kami.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
