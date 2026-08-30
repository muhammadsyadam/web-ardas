// import React, { useEffect, useRef, useState } from "react";
// import { Link, Head, usePage, useForm } from "@inertiajs/react";

// const AyamPintarDashboard = () => {
//     const user = usePage().props.auth.user;
//     const { post } = useForm();

//     const handleLogout = (e) => {
//         e.preventDefault();
//         post("/logout");
//     };

//     const [isSticky, setIsSticky] = useState(false);
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const typedRef = useRef(null);
//     const [typedText, setTypedText] = useState("");
//     const [typedIndex, setTypedIndex] = useState(0);
//     const [isDeleting, setIsDeleting] = useState(false);

//     const strings = [
//         "Harga Pasar Terkini",
//         "Prediksi Stok Ayam Akurat",
//         "Jual Ayam per Jenis Lengkap",
//         "Analisis Data Modern"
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
//         const timeout = setTimeout(() => {
//             if (!isDeleting) {
//                 if (typedText.length < currentString.length) {
//                     setTypedText(currentString.slice(0, typedText.length + 1));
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
//         }, isDeleting ? 50 : 80);
//         return () => clearTimeout(timeout);
//     }, [typedText, isDeleting, typedIndex]);

//     const handleToggle = (menu) => {
//         setActiveDropdown(activeDropdown === menu ? null : menu);
//     };

//     const menuToggle = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//         setActiveDropdown(null);
//     };

//     const ayamList = [
//     {
//         name: "Ayam Broiler",
//         slug: "ayam-broiler",
//         grade: "Grade A - C",
//         price: "24.000",
//         desc: "Kualitas daging tebal dan pertumbuhan cepat.",
//         img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80",
//     },
//     {
//         name: "Ayam Kampung",
//         slug: "ayam-kampung",
//         grade: "Grade A - C",
//         price: "45.000",
//         desc: "Tekstur daging khas dan rasa lebih gurih.",
//         img: "/assets/ayam-kampung.png",
//     },
//     {
//         name: "Ayam Merah",
//         slug: "ayam-merah",
//         grade: "Grade A - C",
//         price: "38.000",
//         desc: "Produktivitas telur tinggi, cocok untuk peternak.",
//         img: "/assets/ayam-merah.png",
//     },
//     {
//         name: "Ayam Pejantan",
//         slug: "ayam-pejantan",
//         grade: "Grade A - C",
//         price: "32.000",
//         desc: "Alternatif ayam kampung dengan harga ekonomis.",
//         img: "/assets/ayam-pejantan.png",
//     },
//     ];


//     return (
//         <div className="min-h-screen bg-gray-50">
//             <Head>
//                 <title>Dashboard - Ayam Cerdas</title>
//                 <link rel="icon" type="image/png" href="/assets/logo.png" />
//                 <link
//                     href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
//                     rel="stylesheet"
//                 />
//             </Head>

//             {/* Header */}
//             <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white shadow-lg py-4" : "bg-white/95 py-6"}`}>
//                 <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12">
//                     {/* Logo */}
//                     <Link href="/dashboard" className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-green-200 rounded-lg flex items-center justify-center">
//                             <img
//                                 src="/assets/logo.png"
//                                 alt="logo"
//                                 className="h-10"
//                             />
//                         </div>
//                         <span className="text-2xl font-bold text-green-600">ARDAS</span>
//                     </Link>

//                     {/* Desktop Navigation */}
//                     <nav className="hidden lg:flex items-center gap-8">
//                         <Link href="/dashboard" className="text-green-600 font-semibold hover:text-green-700 transition">
//                             Home
//                         </Link>
//                         <Link href="#about" className="text-gray-700 font-medium hover:text-green-600 transition">
//                             Tentang Kami
//                         </Link>
//                         <Link href="#catalog" className="text-gray-700 font-medium hover:text-green-600 transition">
//                             Price List
//                         </Link>
//                         <Link href="#prediction" className="text-gray-700 font-medium hover:text-green-600 transition">
//                             Prediksi Stok
//                         </Link>

//                         <Link href="#contact" className="text-gray-700 font-medium hover:text-green-600 transition">
//                             Kontak Kami
//                         </Link>
//                     </nav>

//                     {/* User Dropdown - Desktop */}
//                     <div className="hidden lg:block relative">
//                         <button
//                             onClick={() => handleToggle("user")}
//                             className="flex items-center gap-2 text-gray-800 font-medium hover:text-green-600 transition"
//                         >
//                             <i className="fas fa-user-circle text-2xl"></i>
//                             <span>{user.name}</span>
//                             <i className={`fas fa-chevron-${activeDropdown === "user" ? "up" : "down"} text-sm`}></i>
//                         </button>

//                         {activeDropdown === "user" && (
//                             <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-xl py-3 px-4 text-sm space-y-2 z-50 border border-gray-100">
//                                 <Link
//                                     href="/profile"
//                                     className="flex items-center gap-3 text-gray-700 hover:text-green-600 py-2 px-2 rounded-lg hover:bg-green-50 transition"
//                                 >
//                                     <i className="fas fa-user w-5"></i>
//                                     <span>Profile</span>
//                                 </Link>
//                                 <button
//                                     onClick={handleLogout}
//                                     className="flex items-center gap-3 text-red-600 hover:text-red-700 py-2 px-2 rounded-lg hover:bg-red-50 transition w-full text-left"
//                                 >
//                                     <i className="fas fa-sign-out-alt w-5"></i>
//                                     <span>Logout</span>
//                                 </button>
//                             </div>
//                         )}
//                     </div>

//                     {/* Mobile Menu Button */}
//                     <button onClick={menuToggle} className="lg:hidden text-gray-800">
//                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             {isMobileMenuOpen ? (
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             ) : (
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                             )}
//                         </svg>
//                     </button>
//                 </div>

//                 {/* Mobile Menu */}
//                 {isMobileMenuOpen && (
//                     <div className="lg:hidden bg-white border-t">
//                         <div className="px-6 py-4 space-y-4">
//                             <Link href="/dashboard" className="block text-green-600 font-semibold py-2">
//                                 Home
//                             </Link>
//                             <Link href="#about" className="block text-gray-700 font-medium py-2">
//                                 Tentang Kami
//                             </Link>
//                             <Link href="#catalog" className="block text-gray-700 font-medium py-2">
//                                 Price List
//                             </Link>
//                             <Link href="#prediction" className="block text-gray-700 font-medium py-2">
//                                 Prediksi Stok
//                             </Link>

//                             <Link href="#contact" className="block text-gray-700 font-medium py-2">
//                                 Kontak Kami
//                             </Link>

//                             {/* User Menu Mobile */}
//                             <div className="border-t pt-4 mt-4">
//                                 <div className="flex items-center gap-2 mb-3 text-gray-800 font-semibold">
//                                     <i className="fas fa-user-circle text-xl"></i>
//                                     <span>{user.name}</span>
//                                 </div>
//                                 <Link
//                                     href="/profile"
//                                     className="block text-gray-700 hover:text-green-600 py-2 px-3 rounded-lg hover:bg-green-50"
//                                 >
//                                     <i className="fas fa-user mr-2"></i> Profile
//                                 </Link>
//                                 <button
//                                     onClick={handleLogout}
//                                     className="block w-full text-left text-red-600 hover:text-red-700 py-2 px-3 rounded-lg hover:bg-red-50"
//                                 >
//                                     <i className="fas fa-sign-out-alt mr-2"></i> Logout
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </header>

//             {/* ================= HERO SECTION ================= */}
//                         <section
//                             id="landing"
//                             className="relative min-h-screen overflow-hidden"
//                         >
//                             {/* Background */}
//                             <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-600 to-emerald-700"></div>

//                             {/* Decorative Blur */}
//                             <div className="absolute top-20 right-20 w-72 h-72 bg-lime-400/30 rounded-full blur-3xl"></div>
//                             <div className="absolute bottom-20 left-20 w-72 h-72 bg-emerald-400/30 rounded-full blur-3xl"></div>

//                             <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-24">
//                                 <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
//                                     {/* LEFT */}
//                                     <div className="text-white">

//                                         <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-6">
//                                             Solusi Cerdas
//                                             <br />
//                                             <span className="text-white">
//                                                 Harga & Penjualan Ayam
//                                             </span>
//                                         </h1>

//                                         <p className="text-lg text-green-50 mb-6 max-w-xl">
//                                             Analisis harga pasar, prediksi berbasis machine
//                                             learning, dan penjualan ayam per jenis dalam
//                                             satu platform terintegrasi.
//                                         </p>

//                                         <p className="text-2xl font-bold text-white mb-10">
//                                             <span ref={typedRef}>{typedText}</span>
//                                             <span className="animate-pulse">|</span>
//                                         </p>

//                                         <div className="flex flex-wrap gap-4">
//                                             <Link
//                                                 href="#prediction"
//                                                 className="px-8 py-4 bg-lime-400 text-green-900 font-bold rounded-xl hover:bg-lime-300 transition shadow-xl"
//                                             >
//                                                 Coba Prediksi
//                                             </Link>
//                                             <Link
//                                                 href="#price-list"
//                                                 className="px-8 py-4 bg-white text-green-700 font-bold rounded-xl hover:bg-gray-100 transition shadow-lg"
//                                             >
//                                                 Lihat Produk
//                                             </Link>
//                                         </div>
//                                     </div>

//                                     {/* RIGHT */}
//                                     <div className="hidden lg:block relative">
//                                         <div className="relative w-full h-[520px]">
//                                             {/* <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl rotate-3"></div> */}
//                                             <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl"></div>

//                                             <div className="absolute inset-6 rounded-3xl overflow-hidden shadow-xl">
//                                                 <img
//                                                     // src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80"
//                                                     src="/assets/ayam-kampung.png"
//                                                     alt="Ayam"
//                                                     className="w-full h-full object-cover"
//                                                 />
//                                             </div>

//                                             <div className="absolute -top-8 -right-6 bg-lime-400 text-green-900 px-6 py-3 rounded-xl font-bold shadow-lg">
//                                                 Penjualan Ayam
//                                             </div>

//                                             <div className="absolute -bottom-8 -left-6 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
//                                                 Prediksi Stok Persediaan berbasis AI
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>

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
//                             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Tentang Kami</h2>
//                             <p className="text-lg text-gray-600 mb-4 leading-relaxed">
//                                 Ayam Pinter adalah platform digital yang dirancang untuk membantu peternak dan pedagang ayam dalam mengelola bisnis mereka dengan data yang akurat dan prediksi stok persediaan yang tepat.
//                             </p>
//                             <p className="text-lg text-gray-600 leading-relaxed">
//                                 <strong className="text-green-600">Fitur Unggulan:</strong><br />
//                                 ✔ Harga pasar real-time dari berbagai sumber<br />
//                                 ✔ Prediksi stok Ayam Kampung berbasis machine learning<br />
//                                 ✔ Web Penjualan Ayam beragai jenis ayam lengkap<br />
//                                 ✔ Analisis tren pasar dan rekomendasi bisnis
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Catalog Section */}
//             <section id="catalog" className="py-20 px-6 lg:px-12 bg-gray-50">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="text-center mb-16">
//                         <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//                             Katalog Ayam Unggulan
//                         </h2>
//                         <p className="text-lg text-gray-600">
//                             Pilihan ayam berkualitas dengan standar akademik terbaik.
//                         </p>
//                     </div>

//                     <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//                         {ayamList.map((item, idx) => (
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
//                                     {/* <button className="w-full py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition">
//                                         Lihat Detail
//                                     </button> */}
//                                     <Link
//                                         href={`/ayam/${item.slug}`}
//                                         className="block text-center w-full py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition"
//                                     >
//                                         Lihat Detail
//                                     </Link>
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
//                             {/* Left Content */}
//                             <div className="text-white">
//                                 <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//                                     Analisis & Prediksi<br />Stok Cerdas
//                                 </h2>
//                                 <p className="text-lg text-green-50 mb-8 leading-relaxed">
//                                     Gunakan teknologi machine learning kami untuk memprediksi pergerakan harga ayam di pasar masa depan. Bantu keputusan bisnis Anda dengan data yang lebih akurat.
//                                 </p>
//                                 <div className="flex flex-wrap gap-4">
//                                     <Link href="/prediksi">
//                                         <button className="px-8 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition shadow-lg">
//                                             Coba Prediksi Sekarang
//                                         </button>
//                                     </Link>

//                                     <button className="px-8 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-400 transition">
//                                         Pelajari Metodologi
//                                     </button>
//                                 </div>
//                             </div>

//                             {/* Right Content - Chart */}
//                             <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
//                                 <div className="flex items-center justify-between mb-6">
//                                     <h3 className="text-white font-bold text-lg">Grafik Prediksi 30 Hari</h3>
//                                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
//                                     </svg>
//                                 </div>

//                                 <div className="flex items-end justify-between h-48 gap-4">
//                                     {[40, 55, 45, 65, 80, 70, 60].map((height, idx) => (
//                                         <div key={idx} className="flex-1 flex flex-col items-center gap-2">
//                                             <div
//                                                 className="w-full bg-white/30 hover:bg-white/50 rounded-t-lg transition-all cursor-pointer"
//                                                 style={{ height: `${height}%` }}
//                                             ></div>
//                                             <span className="text-xs text-white/70">Minggu {idx + 1}</span>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>


            // {/* Contact Section */}
            // <section id="contact" className="py-20 px-6 lg:px-12 bg-white">
            //     <div className="max-w-7xl mx-auto">
            //         <div className="grid lg:grid-cols-2 gap-12">
            //             {/* Contact Info */}
            //             <div>
            //                 <h2 className="text-4xl font-bold text-gray-900 mb-6">
            //                     Hubungi Kami
            //                 </h2>
            //                 <p className="text-lg text-gray-600 mb-8">
            //                     Punya pertanyaan tentang ARDAS? Tim kami siap membantu Anda!
            //                 </p>

            //                 <div className="space-y-4">
            //                     <div className="flex items-start gap-4">
            //                         <div className="bg-green-100 p-3 rounded-lg">
            //                             <i className="fas fa-map-marker-alt text-green-600 text-xl"></i>
            //                         </div>
            //                         <div>
            //                             <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
            //                             <p className="text-gray-600">Jl. Meruya Selatan No.1, DKI Jakarta 12345</p>
            //                         </div>
            //                     </div>

            //                     <div className="flex items-start gap-4">
            //                         <div className="bg-green-100 p-3 rounded-lg">
            //                             <i className="fas fa-phone text-green-600 text-xl"></i>
            //                         </div>
            //                         <div>
            //                             <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
            //                             <p className="text-gray-600">+62 812-3456-7890</p>
            //                         </div>
            //                     </div>

            //                     <div className="flex items-start gap-4">
            //                         <div className="bg-green-100 p-3 rounded-lg">
            //                             <i className="fas fa-envelope text-green-600 text-xl"></i>
            //                         </div>
            //                         <div>
            //                             <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
            //                             <p className="text-gray-600">info@ayamcerdas.com</p>
            //                         </div>
            //                     </div>
            //                 </div>

            //                 <div className="flex gap-4 mt-8">
            //                     <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
            //                         <i className="fab fa-instagram text-xl"></i>
            //                     </a>
            //                     <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
            //                         <i className="fab fa-whatsapp text-xl"></i>
            //                     </a>
            //                     <a href="#" className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center hover:bg-green-700 transition">
            //                         <i className="fab fa-facebook text-xl"></i>
            //                     </a>
            //                 </div>
            //             </div>

            //             {/* Map */}
            //             <div className="h-96 rounded-2xl overflow-hidden shadow-xl">
            //                 <iframe
            //                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.2087634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sJakarta!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
            //                     width="100%"
            //                     height="100%"
            //                     style={{ border: 0 }}
            //                     allowFullScreen=""
            //                     loading="lazy"
            //                     referrerPolicy="no-referrer-when-downgrade"
            //                     title="Google Maps"
            //                 ></iframe>
            //             </div>
            //         </div>
            //     </div>
            // </section>

//             {/* Footer */}
//             <footer className="bg-gray-900 text-white py-12 px-6">
//                 <div className="max-w-7xl mx-auto text-center">
//                     <div className="flex items-center justify-center gap-3 mb-6">
//                         <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
//                             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//                             </svg>
//                         </div>
//                         <span className="text-2xl font-bold text-green-500">ARDAS</span>
//                     </div>
//                     <p className="text-gray-400 mb-6">
//                         Platform No.1 untuk analisis harga dan penjualan ayam di Indonesia
//                     </p>
//                     <div className="border-t border-gray-800 pt-6">
//                         <Link href="/privacy-policy" className="text-green-500 hover:text-green-400 mr-4">
//                             Privacy Policy
//                         </Link>
//                         <p className="text-sm text-gray-500 mt-2">
//                             All Rights Reserved. © 2026 Ayam Cerdas
//                         </p>
//                     </div>
//                 </div>
//             </footer>
//         </div>
//     );
// };

// export default AyamPintarDashboard;
import React, { useEffect, useRef, useState } from "react";
import { Link, Head, usePage, useForm } from "@inertiajs/react";

// ─── Konstanta data ─────────────────────────────────────────────
const STATS = [
    { value: "87,62%", label: "Akurasi Model CatBoost" },
    { value: "4 Jenis", label: "Ayam Tersedia" },
    { value: "30 Hari", label: "Rentang Prediksi" },
];

const FITUR = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
        ),
        judul: "Prediksi Stok Harian",
        deskripsi: "Masukkan tanggal, grade, dan harga — model CatBoost menghasilkan estimasi kebutuhan stok ayam kampung secara instan.",
        link: "/prediksi",
        cta: "Coba Prediksi",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
        ),
        judul: "Katalog & Pemesanan",
        deskripsi: "Pilih jenis ayam — Broiler, Kampung, Merah, atau Pejantan — dengan harga transparan dan proses pemesanan yang mudah.",
        link: "#catalog",
        cta: "Lihat Katalog",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
        ),
        judul: "Riwayat Pesanan",
        deskripsi: "Pantau status setiap pesanan dari pending hingga selesai. Upload bukti pembayaran dan lacak transaksi kapan saja.",
        link: "/profile",
        cta: "Lihat Pesanan",
    },
];

const AYAM_LIST = [
    { name: "Ayam Broiler", slug: "ayam-broiler", grade: "Grade A – C", price: "24.000", desc: "Daging tebal, pertumbuhan cepat, cocok untuk konsumsi harian.", img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80" },
    { name: "Ayam Kampung", slug: "ayam-kampung", grade: "Grade A – C", price: "45.000", desc: "Tekstur khas dan rasa lebih gurih, pilihan peternak tradisional.", img: "/assets/ayam-kampung.png" },
    { name: "Ayam Merah",   slug: "ayam-merah",   grade: "Grade A – C", price: "38.000", desc: "Produktivitas tinggi, cocok untuk peternak skala menengah.",    img: "/assets/ayam-merah.png" },
    { name: "Ayam Pejantan",slug: "ayam-pejantan",grade: "Grade A – C", price: "32.000", desc: "Alternatif ekonomis ayam kampung dengan kualitas terjaga.",     img: "/assets/ayam-pejantan.png" },
];

const LANGKAH = [
    { no: "01", judul: "Pilih tanggal prediksi", desc: "Tentukan hari yang ingin Anda prediksi kebutuhan stoknya." },
    { no: "02", judul: "Isi parameter stok",     desc: "Masukkan stok awal, harga per ekor, dan grade ayam kampung." },
    { no: "03", judul: "Dapatkan hasil instan",  desc: "Model CatBoost menghitung estimasi berapa ekor yang dibutuhkan." },
    { no: "04", judul: "Rencanakan pengadaan",   desc: "Gunakan hasil prediksi untuk keputusan pembelian yang lebih tepat." },
];

const ayamList = [
    {
        name: "Ayam Broiler",
        slug: "ayam-broiler",
        grade: "Grade A - C",
        price: "24.000",
        desc: "Kualitas daging tebal dan pertumbuhan cepat.",
        img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80",
    },
    {
        name: "Ayam Kampung",
        slug: "ayam-kampung",
        grade: "Grade A - C",
        price: "45.000",
        desc: "Tekstur daging khas dan rasa lebih gurih.",
        img: "/assets/ayam-kampung.png",
    },
    {
        name: "Ayam Merah",
        slug: "ayam-merah",
        grade: "Grade A - C",
        price: "38.000",
        desc: "Produktivitas telur tinggi, cocok untuk peternak.",
        img: "/assets/ayam-merah.png",
    },
    {
        name: "Ayam Pejantan",
        slug: "ayam-pejantan",
        grade: "Grade A - C",
        price: "32.000",
        desc: "Alternatif ayam kampung dengan harga ekonomis.",
        img: "/assets/ayam-pejantan.png",
    },
    ];

// ─── Komponen utama ─────────────────────────────────────────────
export default function Dashboard() {
    const user = usePage().props.auth.user;
    const { post } = useForm();

    const [isSticky, setIsSticky]           = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [typedText, setTypedText]         = useState("");
    const [typedIndex, setTypedIndex]       = useState(0);
    const [isDeleting, setIsDeleting]       = useState(false);

    const strings = ["Stok Ayam Kampung", "Kebutuhan Harian", "Permintaan Pasar", "Jadwal Pengadaan"];

    const handleLogout = (e) => { e.preventDefault(); post("/logout"); };

    useEffect(() => {
        const fn = () => setIsSticky(window.scrollY > 10);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    useEffect(() => {
        const cur = strings[typedIndex % strings.length];
        const t = setTimeout(() => {
            if (!isDeleting) {
                if (typedText.length < cur.length) setTypedText(cur.slice(0, typedText.length + 1));
                else setTimeout(() => setIsDeleting(true), 2200);
            } else {
                if (typedText.length > 0) setTypedText(typedText.slice(0, -1));
                else { setIsDeleting(false); setTypedIndex(i => i + 1); }
            }
        }, isDeleting ? 45 : 75);
        return () => clearTimeout(t);
    }, [typedText, isDeleting, typedIndex]);

    return (
        <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Head>
                <title>ARDAS</title>
                <link rel="icon" type="image/png" href="/assets/logo.png" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
            </Head>

            {/* ── NAVBAR ── */}
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3" : "bg-transparent py-5"}`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10">
                    {/* <Link href="/dashboard" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                            </svg>
                        </div>
                        <span className="text-lg font-bold text-gray-900">Ayam Cerdas</span>
                    </Link> */}
                    {/* Logo */}
                        <Link href="/dashboard" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-200 rounded-lg flex items-center justify-center">
                                <img
                                    src="/assets/logo.png"
                                    alt="logo"
                                    className="h-10"
                                />
                            </div>
                            <span className="text-2xl font-bold text-green-600">ARDAS</span>
                        </Link>

                    <nav className="hidden lg:flex items-center gap-8">
                        {[
                            { label: "Home",      href: "/dashboard" },
                            { label: "Prediksi Stok",href: "/prediksi" },
                            { label: "Price List",      href: "#catalog" },
                            { label: "Cara Kerja",   href: "#cara-kerja" },
                            { label: "Kontak",       href: "#contact" },
                        ].map(item => (
                            <a key={item.label} href={item.href}
                                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center gap-3 relative">
                        <button onClick={() => setActiveDropdown(activeDropdown === "user" ? null : "user")}
                            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition-all">
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span>{user.name}</span>
                            <i className={`fas fa-chevron-${activeDropdown === "user" ? "up" : "down"} text-xs text-gray-400`}></i>
                        </button>
                        {activeDropdown === "user" && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                                <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                                    <i className="fas fa-user text-gray-400 w-4"></i> Profil Saya
                                </Link>
                                <Link href="/prediksi" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                                    <i className="fas fa-chart-bar text-gray-400 w-4"></i> Prediksi Stok
                                </Link>
                                <div className="border-t border-gray-100 mt-1 pt-1">
                                    <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition">
                                        <i className="fas fa-sign-out-alt w-4"></i> Keluar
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
                        {["Prediksi Stok|/prediksi", "Katalog|#catalog", "Cara Kerja|#cara-kerja", "Kontak|#contact"].map(item => {
                            const [label, href] = item.split("|");
                            return <a key={label} href={href} onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl">{label}</a>;
                        })}
                        <div className="border-t border-gray-100 pt-3 mt-2">
                            <p className="px-3 py-1 text-xs text-gray-400 font-medium uppercase tracking-wide">Akun — {user.name}</p>
                            <Link href="/profile" className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-xl">Profil Saya</Link>
                            <button onClick={handleLogout} className="block w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl">Keluar</button>
                        </div>
                    </div>
                )}
            </header>

            {/* ── HERO ── */}
            <section id="landing" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50/40">
                {/* Subtle background decoration */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-green-100/50 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-emerald-50/80 rounded-full blur-3xl"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-6 lg:px-28 pt-36 pb-16 w-full">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Kiri */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                Sistem Prediksi Stok Kampung Cerdas (ARDAS)
                            </div>

                            <h1 className="text-5xl lg:text-5xl font-black text-gray-900 leading-[1.08] tracking-tight mb-6">
                                Prediksi kebutuhan{" "}
                                <span className="text-green-600 italic">{typedText}</span>
                                <span className="text-green-400 animate-pulse">|</span>
                                <br />sebelum kehabisan.
                            </h1>

                            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                                Teknologi machine learning CatBoost membantu peternak dan pedagang
                                memprediksi berapa ekor ayam kampung yang dibutuhkan setiap harinya —
                                akurasi <strong className="text-gray-700">87,62%</strong>, hasil instan.
                            </p>

                            <div className="flex flex-wrap gap-3 mb-12">
                                <Link href="/prediksi"
                                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3.5 rounded-full transition-all shadow-lg shadow-green-200 text-sm">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10"/>
                                    </svg>
                                    Coba Prediksi Sekarang
                                </Link>
                                <a href="#catalog"
                                    className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold px-6 py-3.5 rounded-full transition-all text-sm">
                                    Lihat Katalog Ayam →
                                </a>
                            </div>


                            <div className="flex gap-8">
                                {STATS.map((s, i) => (
                                    <div key={i}>
                                        <p className="text-2xl font-black text-gray-900">{s.value}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* HERO IMAGE */}
                        <div className="hidden lg:flex justify-end">
                            <div className="relative w-full max-w-xl">

                                {/* Gambar utama */}
                                <div className="overflow-hidden rounded-[36px] shadow-2xl">
                                    <img
                                        // src="/assets/hero-dashboard.jpg"
                                        src="/assets/ayam-kampung.png"
                                        alt="Dashboard Ayam"
                                        className="w-full h-[620px] object-cover"
                                    />

                                    {/* Gradient bawah */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-[36px]" />
                                </div>

                                {/* Floating Card */}
                                <div className="absolute -left-8 bottom-8 bg-white rounded-3xl shadow-xl p-6 w-64">

                                    <p className="text-xs font-semibold text-green-600 uppercase mb-2">
                                        Prediksi AI
                                    </p>

                                    <h3 className="text-3xl font-black text-gray-900">
                                        87,62%
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                                        Akurasi model CatBoost dalam memprediksi stok ayam kampung.
                                    </p>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FITUR UTAMA ── */}
            <section className="py-24 px-6 lg:px-10 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-14">
                        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Fitur Sistem</p>
                        <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">Satu platform,<br/>semua yang dibutuhkan.</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {FITUR.map((f, i) => (
                            <div key={i} className="group bg-gray-50 hover:bg-green-600 rounded-3xl p-8 transition-all duration-300 cursor-pointer">
                                <div className="w-14 h-14 bg-white group-hover:bg-green-500 rounded-2xl flex items-center justify-center mb-6 transition-colors shadow-sm text-green-600 group-hover:text-white">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">{f.judul}</h3>
                                <p className="text-sm text-gray-500 group-hover:text-green-100 leading-relaxed mb-6 transition-colors">{f.deskripsi}</p>
                                <a href={f.link} className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 group-hover:text-white transition-colors">
                                    {f.cta} <span className="text-base">→</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CARA KERJA ── */}
            <section id="cara-kerja" className="py-24 px-6 lg:px-10 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Cara Kerja</p>
                            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">Prediksi stok dalam <span className="text-green-600 italic">4 langkah.</span></h2>
                            <p className="text-gray-500 leading-relaxed mb-8">Model machine learning kami dilatih dari ribuan catatan transaksi harian. Ia belajar pola dari hari, harga, musim, dan hari besar — lalu menghasilkan estimasi yang bisa dipercaya.</p>
                            <Link href="/prediksi" className="inline-flex items-center gap-2 bg-gray-900 hover:bg-green-600 text-white font-semibold px-6 py-3.5 rounded-full transition-all text-sm">
                                Mulai Prediksi →
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {LANGKAH.map((l, i) => (
                                <div key={i} className="flex items-start gap-5 bg-white rounded-2xl p-6 border border-gray-100">
                                    <span className="text-3xl font-black text-green-200 leading-none shrink-0">{l.no}</span>
                                    <div>
                                        <p className="font-semibold text-gray-900 mb-1">{l.judul}</p>
                                        <p className="text-sm text-gray-500 leading-relaxed">{l.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── KATALOG ── */}
            <section id="catalog" className="py-24 px-6 lg:px-10 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-end justify-between mb-14">
                        <div>
                            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Katalog Produk Jenis Ayam</p>
                            <h2 className="text-4xl lg:text-5xl font-black text-gray-900">Pilih jenis ayam<br/>sesuai kebutuhan.</h2>
                        </div>
                        {/* <p className="hidden lg:block text-sm text-gray-400 max-w-xs text-right">Harga adalah estimasi pasar. Harga final dikonfirmasi saat pemesanan.</p> */}
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {AYAM_LIST.map((item, idx) => (
                            <div key={idx} className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-2xl hover:shadow-xl hover:border-green-600 transition-all duration-300">
                                <div className="relative h-48 bg-gray-100 overflow-hidden">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                                        {item.grade}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">{item.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-gray-400">Estimasi harga</p>
                                            <p className="text-lg font-black text-green-600">Rp {item.price}</p>
                                        </div>
                                        <Link href={`/ayam/${item.slug}`}
                                            className="text-xs font-semibold bg-gray-900 hover:bg-green-600 text-white px-4 py-2 rounded-full transition-all">
                                            Detail →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA BANNER ── */}
            <section className="py-20 px-6 lg:px-10">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gray-900 rounded-3xl px-10 py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 relative overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="relative">
                            <p className="text-xs font-semibold text-green-400 uppercase tracking-widest mb-3">Fitur Unggulan</p>
                            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight">Prediksi stok akurat<br/>mulai dari sekarang.</h2>
                            <p className="text-gray-400 mt-3 max-w-md text-sm leading-relaxed">Dengan akurasi 87,62% dan cross-validation 5 fold, model CatBoost kami siap membantu perencanaan stok harian Anda.</p>
                        </div>
                        <Link href="/prediksi"
                            className="relative shrink-0 inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full transition-all text-sm shadow-lg shadow-green-900/30">
                            Coba Prediksi Gratis
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── KONTAK ── */}
            <section id="contact" className="py-20 px-6 lg:px-14 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                Hubungi Kami
                            </h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Punya pertanyaan tentang ARDAS? Tim kami siap membantu Anda!
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="bg-green-100 p-3 rounded-lg">
                                        <i className="fas fa-map-marker-alt text-green-600 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
                                        <p className="text-gray-600">Jl. Meruya Selatan No.1, DKI Jakarta 12345</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-green-100 p-3 rounded-lg">
                                        <i className="fas fa-phone text-green-600 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                                        <p className="text-gray-600">+62 812-3456-7890</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-green-100 p-3 rounded-lg">
                                        <i className="fas fa-envelope text-green-600 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                                        <p className="text-gray-600">info@ayamcerdas.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-8">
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

                        {/* Map */}
                        <div className="h-96 rounded-2xl overflow-hidden shadow-xl">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.2087634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sJakarta!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Maps"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
             {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                            <Link href="/privacy-policy" className="text-green-500 hover:text-green-400 mr-4">
                                Privacy Policy
                            </Link>
                            <p className="text-sm text-gray-500 mt-2">
                                All Rights Reserved. © 2026 Ayam Cerdas
                            </p>
                </div>
            </footer>
        </div>
    );
}
