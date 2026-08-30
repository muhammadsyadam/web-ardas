import React, { useState, useEffect, useRef } from "react";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import axios from "axios";

// ─── Format helpers ─────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
const fmtTgl = (s) => {
    if (!s) return "-";
    return new Date(s).toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
};

// ─── Kategori helper ────────────────────────────────────────────
function getKategori(ekor) {
    if (ekor < 10)  return { label: "Sangat Rendah", color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" };
    if (ekor < 50)  return { label: "Normal",        color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" };
    if (ekor < 100) return { label: "Cukup Tinggi",  color: "#b45309", bg: "#fffbeb", border: "#fde68a" };
    return                  { label: "Sangat Tinggi", color: "#b91c1c", bg: "#fef2f2", border: "#fecaca" };
}

// ─── Bar chart rentang ──────────────────────────────────────────
function BarChart({ data }) {
    if (!data || data.length === 0) return null;
    const vals = data.map(d => d.prediksi_ekor);
    const max  = Math.max(...vals, 1);
    return (
        <div className="w-full">
            <div style={{ height: 140, display: "flex", alignItems: "flex-end", gap: 4 }}>
                {data.map((item, i) => {
                    const pct = (item.prediksi_ekor / max) * 100;
                    return (
                        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, height: "100%" }}
                            title={`${item.hari} ${item.tanggal}: ${item.prediksi_ekor} ekor`}>
                            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
                                <div style={{
                                    width: "100%", height: `${Math.max(pct, 5)}%`,
                                    background: item.is_weekend ? "#f59e0b" : "#16a34a",
                                    borderRadius: "4px 4px 0 0", transition: "height .3s ease",
                                }}/>
                            </div>
                            <span style={{ fontSize: 9, color: "#9ca3af", transform: "rotate(35deg)", transformOrigin: "left", whiteSpace: "nowrap", marginTop: 4 }}>
                                {item.label}
                            </span>
                        </div>
                    );
                })}
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 28, fontSize: 12, color: "#6b7280" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 10, height: 10, background: "#16a34a", borderRadius: 2, display: "inline-block" }}/>Hari kerja
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 10, height: 10, background: "#f59e0b", borderRadius: 2, display: "inline-block" }}/>Akhir pekan
                </span>
            </div>
        </div>
    );
}

// ─── Sparkline ──────────────────────────────────────────────────
function Sparkline({ data, w = 80, h = 28 }) {
    if (!data || data.length < 2) return null;
    const vals = data.map(d => d.prediksi_ekor);
    const mn = Math.min(...vals), mx = Math.max(...vals), rng = mx - mn || 1;
    const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - ((v - mn) / rng) * (h - 4) - 2}`).join(" ");
    return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
            <polyline points={pts} fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
}

// ─── Main ────────────────────────────────────────────────────────
export default function PrediksiIndex({ apiStatus, modelInfo, hariOptions }) {
    const { errors, flash } = usePage().props;
    const hasil = flash?.hasil ?? null;

    useEffect(() => {
        console.log("Flash:", flash);
        console.log("Hasil:", hasil);
    }, [flash]);

    const { data, setData, post, processing } = useForm({
        tanggal:           new Date().toISOString().split("T")[0],
        stok_awal:         100,
        harga_per_ekor:    65000,
        grade:             "A",
        is_libur_nasional: false,
        nama_hari_besar:   "",
    });

    const [chartData,    setChartData]    = useState([]);
    const [chartLoading, setChartLoading] = useState(false);
    const [jumlahHari,   setJumlahHari]   = useState(7);
    const [chartError,   setChartError]   = useState(null);
    const [isSticky,     setIsSticky]     = useState(false);
    const hasilRef = useRef(null);

    useEffect(() => {
        if (hasil && hasilRef.current) hasilRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }, [hasil]);

    useEffect(() => {
        const fn = () => setIsSticky(window.scrollY > 10);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    const loadChart = async () => {
        setChartLoading(true); setChartError(null);
        try {
            const res = await axios.post(route("prediksi.range"), {
                stok_awal: data.stok_awal, harga_per_ekor: data.harga_per_ekor,
                grade: data.grade, jumlah_hari: jumlahHari,
            });
            setChartData(res.data.data || []);
        } catch {
            setChartError("Gagal memuat grafik. Pastikan layanan prediksi aktif.");
        } finally {
            setChartLoading(false);
        }
    };

    const handleSubmit = (e) => { e.preventDefault(); post(route("prediksi.submit")); };
    const kat = hasil ? getKategori(hasil.prediksi_ekor) : null;

    return (
        <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Head>
                <title>Prediksi Stok — Ayam Cerdas</title>
                <link rel="icon" type="image/png" href="/assets/logo.png" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
            </Head>

            {/* ── Navbar ── */}
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3" : "bg-white py-5"}`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10">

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
                        <Link href="/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Home</Link>
                        <span className="text-sm font-semibold text-green-600 border-b-2 border-green-600 pb-0.5">Prediksi Stok</span>
                    </nav>
                    <Link href="/dashboard" className="hidden lg:flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                        </svg>
                        Kembali
                    </Link>
                </div>
            </header>

            {/* ── Hero strip ── */}
            <div className="pt-24 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                                <span className={`w-1.5 h-1.5 rounded-full ${apiStatus ? "bg-green-500 animate-pulse" : "bg-red-400"}`}></span>
                                {apiStatus ? "Model aktif & siap digunakan" : "Layanan prediksi tidak aktif — jalankan FastAPI"}
                            </div>
                            <h1 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
                                Prediksi Kebutuhan Stok<br/>
                                <span className="text-green-600">Ayam Kampung Harian</span>
                            </h1>
                            <p className="text-gray-500 mt-3 max-w-xl text-sm leading-relaxed">
                                Masukkan parameter hari yang ingin diprediksi. Model CatBoost akan memperkirakan berapa ekor yang dibutuhkan berdasarkan pola data historis.
                            </p>
                        </div>
                        {modelInfo && (
                            <div className="flex gap-4 shrink-0">
                                {[
                                    { val: `${modelInfo.akurasi}%`, lbl: "Akurasi" },
                                    { val: `${(modelInfo.r2_score * 100).toFixed(0)}%`, lbl: "R² Score" },
                                    { val: `${modelInfo.mape}%`, lbl: "MAPE" },
                                ].map((s, i) => (
                                    <div key={i} className="text-center bg-gray-50 rounded-2xl px-5 py-4 min-w-[80px]">
                                        <p className="text-2xl font-black text-gray-900">{s.val}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{s.lbl}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Konten utama ── */}
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
                <div className="grid lg:grid-cols-5 gap-8">

                    {/* ── Form (kiri) ── */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-1">Parameter Prediksi</h2>
                            <p className="text-xs text-gray-400 mb-7">Isi semua field di bawah lalu klik prediksi.</p>

                            {errors?.api && (
                                <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-2xl px-4 py-3 text-sm flex items-start gap-2">
                                    <i className="fas fa-exclamation-circle mt-0.5 shrink-0 text-red-400"/>
                                    <span>{errors.api}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">

                                {/* Tanggal */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Tanggal Prediksi</label>
                                    <input type="date" value={data.tanggal}
                                        min={new Date().toISOString().split("T")[0]}
                                        onChange={e => setData("tanggal", e.target.value)}
                                        className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition" required/>
                                    {errors?.tanggal && <p className="text-red-500 text-xs mt-1.5">{errors.tanggal}</p>}
                                </div>

                                {/* Grade */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Grade Ayam Kampung</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["A", "B", "C"].map(g => (
                                            <button key={g} type="button" onClick={() => setData("grade", g)}
                                                className={`py-3 rounded-2xl text-sm font-bold border-2 transition-all ${
                                                    data.grade === g
                                                        ? "bg-green-600 text-white border-green-600 shadow-sm"
                                                        : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
                                                }`}>
                                                Grade {g}
                                                <span className="block text-xs font-normal mt-0.5 opacity-70">
                                                    {g === "A" ? "Premium" : g === "B" ? "Standar" : "Ekonomis"}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                    {errors?.grade && <p className="text-red-500 text-xs mt-1.5">{errors.grade}</p>}
                                </div>

                                {/* Stok awal */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                                        Stok Awal
                                        <span className="ml-2 font-normal text-gray-400 normal-case">Berapa ekor yang tersedia?</span>
                                    </label>
                                    <div className="relative">
                                        <input type="number" value={data.stok_awal} min={0} max={10000}
                                            onChange={e => setData("stok_awal", parseInt(e.target.value) || 0)}
                                            className="w-full border border-gray-200 rounded-2xl px-4 py-3 pr-14 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition" required/>
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">ekor</span>
                                    </div>
                                    {errors?.stok_awal && <p className="text-red-500 text-xs mt-1.5">{errors.stok_awal}</p>}
                                </div>

                                {/* Harga */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                                        Harga per Ekor
                                        <span className="ml-2 font-normal text-gray-400 normal-case">Harga jual hari ini</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">Rp</span>
                                        <input type="number" value={data.harga_per_ekor} min={1000} max={500000} step={1000}
                                            onChange={e => setData("harga_per_ekor", parseInt(e.target.value) || 0)}
                                            className="w-full border border-gray-200 rounded-2xl px-4 py-3 pl-10 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition" required/>
                                    </div>
                                    {errors?.harga_per_ekor && <p className="text-red-500 text-xs mt-1.5">{errors.harga_per_ekor}</p>}
                                </div>

                                {/* Libur nasional */}
                                <div className="flex items-center justify-between bg-gray-50 rounded-2xl px-4 py-3.5">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">Hari Libur Nasional</p>
                                        <p className="text-xs text-gray-400 mt-0.5">Aktifkan jika tanggal ini libur nasional</p>
                                    </div>
                                    <button type="button" onClick={() => setData("is_libur_nasional", !data.is_libur_nasional)}
                                        className={`relative w-12 h-6 rounded-full transition-all duration-200 ${data.is_libur_nasional ? "bg-green-500" : "bg-gray-300"}`}>
                                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${data.is_libur_nasional ? "translate-x-6" : ""}`}/>
                                    </button>
                                </div>

                                {data.is_libur_nasional && (
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Nama Hari Besar</label>
                                        <select value={data.nama_hari_besar} onChange={e => setData("nama_hari_besar", e.target.value)}
                                            className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                                            <option value="">-- Pilih hari besar --</option>
                                            {hariOptions?.map(h => <option key={h} value={h}>{h}</option>)}
                                        </select>
                                    </div>
                                )}

                                {/* Submit */}
                                <button type="submit" disabled={processing || !apiStatus}
                                    className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm shadow-lg shadow-green-200">
                                    {processing ? (
                                        <><i className="fas fa-spinner fa-spin"/> Memproses...</>
                                    ) : (
                                        <><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10"/>
                                        </svg>Prediksi Sekarang</>
                                    )}
                                </button>
                                {!apiStatus && <p className="text-xs text-center text-red-400">Layanan prediksi tidak aktif. Jalankan FastAPI terlebih dahulu.</p>}
                            </form>
                        </div>
                    </div>

                    {/* ── Hasil + Grafik (kanan) ── */}
                    <div className="lg:col-span-3 space-y-6">

                        {/* Hasil prediksi */}
                        {hasil ? (
                            <div ref={hasilRef} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                                {/* Top strip warna */}
                                <div style={{ background: "linear-gradient(135deg, #16a34a, #059669)" }} className="px-8 py-8">
                                    <p className="text-green-200 text-xs font-semibold uppercase tracking-widest mb-2">Hasil Prediksi · CatBoost ML</p>
                                    <div className="flex items-end gap-3 mb-2">
                                        <span className="text-7xl font-black text-white leading-none">{hasil.prediksi_ekor}</span>
                                        <span className="text-2xl text-green-200 font-medium pb-2">ekor</span>
                                    </div>
                                    <p className="text-green-100 text-sm">{hasil.keterangan}</p>
                                </div>

                                {/* Detail grid */}
                                <div className="px-8 py-7">
                                    <div className="flex items-center gap-3 mb-6">
                                        <span style={{ background: kat.bg, color: kat.color, border: `1px solid ${kat.border}` }}
                                            className="text-xs font-bold px-3 py-1 rounded-full">
                                            {kat.label}
                                        </span>
                                        <span className="text-sm text-gray-400">{fmtTgl(hasil.tanggal)}</span>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {[
                                            { l: "Grade",         v: `Grade ${hasil.grade}`,                   bg: "#f0fdf4" },
                                            { l: "Stok Awal",     v: `${hasil.stok_awal} ekor`,                bg: "#f9fafb" },
                                            { l: "Harga/Ekor",    v: fmt(hasil.harga_per_ekor),                bg: "#f9fafb" },
                                            { l: "Hari",          v: hasil.hari,                               bg: "#f9fafb" },
                                            { l: "Akhir Pekan",   v: hasil.is_weekend ? "Ya" : "Tidak",        bg: hasil.is_weekend ? "#fffbeb" : "#f9fafb" },
                                            { l: "Libur Nasional",v: hasil.is_libur_nasional ? "Ya" : "Tidak", bg: hasil.is_libur_nasional ? "#fef2f2" : "#f9fafb" },
                                        ].map(({ l, v, bg }) => (
                                            <div key={l} style={{ background: bg }} className="rounded-2xl p-4">
                                                <p className="text-xs text-gray-400 mb-1">{l}</p>
                                                <p className="text-sm font-bold text-gray-900">{v}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-5 mt-5 pt-5 border-t border-gray-100 text-xs text-gray-400">
                                        <span>Akurasi: <strong className="text-gray-600">{hasil.model_akurasi}%</strong></span>
                                        <span>R²: <strong className="text-gray-600">{(hasil.model_r2 * 100).toFixed(1)}%</strong></span>
                                        <span className="ml-auto text-gray-300">Model CatBoost v2</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 p-14 text-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-7 h-7 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                                    </svg>
                                </div>
                                <h3 className="font-semibold text-gray-700 mb-1">Hasil prediksi muncul di sini</h3>
                                <p className="text-sm text-gray-400">Isi parameter di sebelah kiri, lalu tekan "Prediksi Sekarang"</p>
                            </div>
                        )}

                        {/* Grafik rentang */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Grafik Prediksi Rentang</h3>
                                    <p className="text-xs text-gray-400">Estimasi kebutuhan stok untuk beberapa hari ke depan berdasarkan parameter saat ini.</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <div className="flex bg-gray-100 rounded-xl p-1">
                                        {[7, 14, 30].map(n => (
                                            <button key={n} type="button" onClick={() => setJumlahHari(n)}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${jumlahHari === n ? "bg-white text-green-600 shadow-sm" : "text-gray-500"}`}>
                                                {n}h
                                            </button>
                                        ))}
                                    </div>
                                    <button type="button" onClick={loadChart} disabled={chartLoading || !apiStatus}
                                        className="flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-xl transition disabled:opacity-40">
                                        {chartLoading ? <><i className="fas fa-spinner fa-spin"/>Memuat</> : <><i className="fas fa-sync-alt"/>Muat</>}
                                    </button>
                                </div>
                            </div>

                            {chartError && <div className="bg-red-50 text-red-500 text-sm rounded-2xl px-4 py-3 mb-4">{chartError}</div>}

                            {chartData.length > 0 ? (
                                <>
                                    <div className="flex gap-6 mb-6">
                                        {[
                                            { v: Math.round(chartData.reduce((s, d) => s + d.prediksi_ekor, 0) / chartData.length), l: "Rata-rata/hari", c: "#16a34a" },
                                            { v: Math.max(...chartData.map(d => d.prediksi_ekor)),                                   l: "Puncak",        c: "#b45309" },
                                            { v: chartData.reduce((s, d) => s + d.prediksi_ekor, 0),                                 l: `Total ${jumlahHari} hari`, c: "#1d4ed8" },
                                        ].map(({ v, l, c }) => (
                                            <div key={l}>
                                                <p className="text-2xl font-black" style={{ color: c }}>{v}</p>
                                                <p className="text-xs text-gray-400 mt-0.5">{l}</p>
                                            </div>
                                        ))}
                                        <div className="ml-auto self-center"><Sparkline data={chartData}/></div>
                                    </div>
                                    <BarChart data={chartData}/>
                                </>
                            ) : (
                                <div className="h-36 flex items-center justify-center text-sm text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">
                                    {apiStatus ? 'Klik "Muat" untuk melihat prediksi rentang hari' : "Layanan prediksi tidak aktif"}
                                </div>
                            )}
                        </div>

                        {/* Info model */}
                        {modelInfo && (
                            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                                <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 bg-gray-900 rounded-xl flex items-center justify-center">
                                        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2"/>
                                        </svg>
                                    </span>
                                    Informasi Model CatBoost
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {[
                                        { l: "Akurasi",       v: `${modelInfo.akurasi}%`,                       color: "#16a34a", bg: "#f0fdf4" },
                                        { l: "R² Score",      v: `${(modelInfo.r2_score*100).toFixed(1)}%`,      color: "#1d4ed8", bg: "#eff6ff" },
                                        { l: "MAE",           v: `${modelInfo.mae} ekor`,                        color: "#374151", bg: "#f9fafb" },
                                        { l: "RMSE",          v: `${modelInfo.rmse} ekor`,                       color: "#374151", bg: "#f9fafb" },
                                        { l: "MAPE",          v: `${modelInfo.mape}%`,                           color: "#b45309", bg: "#fffbeb" },
                                        { l: "Pohon Optimal", v: `${modelInfo.pohon_optimal} pohon`,             color: "#6d28d9", bg: "#f5f3ff" },
                                    ].map(({ l, v, color, bg }) => (
                                        <div key={l} style={{ background: bg }} className="rounded-2xl p-4">
                                            <p className="text-xs text-gray-400 mb-2">{l}</p>
                                            <p className="text-lg font-black" style={{ color }}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 bg-gray-50 rounded-2xl px-4 py-3 text-xs text-gray-500">
                                    Dataset: <strong>{modelInfo.jenis_ayam}</strong> ·
                                    Split: {modelInfo.split?.train} train / {modelInfo.split?.validation} val / {modelInfo.split?.test} test
                                    {modelInfo.cv_akurasi_rata && (
                                        <> · CV 5-fold: <strong className="text-gray-700">{modelInfo.cv_akurasi_rata}% ± {modelInfo.cv_akurasi_std}%</strong></>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// import React, { useState, useEffect, useRef } from "react";
// import { Head, Link, useForm, usePage } from "@inertiajs/react";
// import axios from "axios";

// // ─── Utilitas ───────────────────────────────────────────────────
// const formatRupiah = (angka) =>
//     new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(angka);

// const formatTanggal = (str) => {
//     if (!str) return "-";
//     const d = new Date(str);
//     return d.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
// };

// // ─── Mini sparkline SVG ─────────────────────────────────────────
// const Sparkline = ({ data, width = 120, height = 36 }) => {
//     if (!data || data.length < 2) return null;
//     const vals  = data.map((d) => d.prediksi_ekor);
//     const min   = Math.min(...vals);
//     const max   = Math.max(...vals);
//     const range = max - min || 1;
//     const pts   = vals.map((v, i) => {
//         const x = (i / (vals.length - 1)) * width;
//         const y = height - ((v - min) / range) * (height - 4) - 2;
//         return `${x},${y}`;
//     });
//     return (
//         <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
//             <polyline points={pts.join(" ")} fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//     );
// };

// // ─── Bar chart 7/14/30 hari ─────────────────────────────────────
// const BarChart = ({ data }) => {
//     if (!data || data.length === 0) return null;
//     const vals = data.map((d) => d.prediksi_ekor);
//     const max  = Math.max(...vals, 1);

//     return (
//         <div className="w-full overflow-x-auto">
//             {/* ← ganti h-36 dengan style eksplisit */}
//             <div
//                 style={{ minWidth: Math.max(data.length * 40, 320), height: 144 }}
//                 className="flex items-end gap-1 px-1"
//             >
//                 {data.map((item, idx) => {
//                     const pct       = (item.prediksi_ekor / max) * 100;
//                     const isWeekend = item.is_weekend;
//                     return (
//                         <div
//                             key={idx}
//                             className="flex-1 flex flex-col items-center gap-1 group"
//                             title={`${item.hari} ${item.tanggal}: ${item.prediksi_ekor} ekor`}
//                         >
//                             {/* Nilai hover */}
//                             <span
//                                 style={{ fontSize: 10 }}
//                                 className="text-green-700 font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
//                             >
//                                 {item.prediksi_ekor}
//                             </span>

//                             {/* Bar */}
//                             <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
//                                 <div
//                                     style={{
//                                         width:           "100%",
//                                         height:          `${Math.max(pct, 4)}%`,
//                                         backgroundColor: isWeekend ? "#fbbf24" : "#22c55e",
//                                         borderRadius:    "4px 4px 0 0",
//                                         transition:      "height 0.3s ease",
//                                         minHeight:       90,
//                                     }}
//                                 />
//                             </div>

//                             {/* Label tanggal */}
//                             <span
//                                 style={{
//                                     fontSize:       9,
//                                     color:          "#6b7280",
//                                     transform:      "rotate(45deg)",
//                                     transformOrigin:"left",
//                                     whiteSpace:     "nowrap",
//                                     marginTop:      4,
//                                 }}
//                             >
//                                 {item.label}
//                             </span>
//                         </div>
//                     );
//                 })}
//             </div>

//             {/* Legend */}
//             <div className="flex gap-4 mt-8 text-xs text-gray-500">
//                 <span className="flex items-center gap-1">
//                     <span style={{ width:12, height:12, background:"#22c55e", borderRadius:2, display:"inline-block" }} />
//                     Hari kerja
//                 </span>
//                 <span className="flex items-center gap-1">
//                     <span style={{ width:12, height:12, background:"#fbbf24", borderRadius:2, display:"inline-block" }} />
//                     Weekend
//                 </span>
//             </div>
//         </div>
//     );
// };

// // ─── Komponen badge status ───────────────────────────────────────
// const StatusBadge = ({ ekor }) => {
//     if (ekor < 10)  return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">Sangat Rendah</span>;
//     if (ekor < 50)  return <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Normal</span>;
//     if (ekor < 100) return <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">Cukup Tinggi</span>;
//     return <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">Sangat Tinggi</span>;
// };

// // ─────────────────────────────────────────────────────────────────
// // Halaman utama
// // ─────────────────────────────────────────────────────────────────
// export default function PrediksiIndex({ apiStatus, modelInfo, hariOptions }) {
//     // const { errors, flash } = usePage().props;
//     // const hasil = flash?.hasil ?? null;

//     // const { errors, flash } = usePage().props;
//     // console.log("FLASH:", flash);        // ← tambahkan ini sementara
//     // console.log("ERRORS:", errors);      // ← dan ini
//     // const hasil = flash?.hasil ?? null;

//     // MENJADI:
//     const { errors, flash } = usePage().props;
//     const hasil = flash?.hasil ?? null;

//     // Tambahkan useEffect untuk debug — hapus setelah berhasil
//     useEffect(() => {
//         console.log("Flash updated:", flash);
//         console.log("Hasil:", hasil);
//     }, [flash]);

//     const { data, setData, post, processing } = useForm({
//         tanggal:           new Date().toISOString().split("T")[0],
//         stok_awal:         100,
//         harga_per_ekor:    65000,
//         grade:             "A",
//         is_libur_nasional: false,
//         nama_hari_besar:   "",
//     });

//     // ── State untuk grafik rentang ───────────────────────────────
//     const [chartData,      setChartData]      = useState([]);
//     const [chartLoading,   setChartLoading]   = useState(false);
//     const [jumlahHari,     setJumlahHari]     = useState(7);
//     const [chartError,     setChartError]     = useState(null);
//     const [isSticky,       setIsSticky]       = useState(false);
//     const hasilRef                            = useRef(null);

//     // Scroll ke hasil saat ada prediksi baru
//     useEffect(() => {
//         if (hasil && hasilRef.current) {
//             hasilRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//         }
//     }, [hasil]);

//     // Sticky header
//     useEffect(() => {
//         const fn = () => setIsSticky(window.scrollY > 10);
//         window.addEventListener("scroll", fn);
//         return () => window.removeEventListener("scroll", fn);
//     }, []);

//     // ── Load grafik rentang ──────────────────────────────────────
//     const loadChart = async () => {
//         setChartLoading(true);
//         setChartError(null);
//         try {
//             const res = await axios.post(route("prediksi.range"), {
//                 stok_awal:      data.stok_awal,
//                 harga_per_ekor: data.harga_per_ekor,
//                 grade:          data.grade,
//                 jumlah_hari:    jumlahHari,
//             });
//             setChartData(res.data.data || []);
//         } catch (e) {
//             setChartError("Gagal memuat grafik. Pastikan layanan prediksi aktif.");
//         } finally {
//             setChartLoading(false);
//         }
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         post(route("prediksi.submit"));
//     };

//     // ─────────────────────────────────────────────────────────────
//     return (
//         <div className="min-h-screen bg-gray-50">
//             <Head>
//                 <title>Prediksi Stok — Ayam Cerdas</title>
//                 <link rel="icon" type="image/png" href="/assets/logo.png" />
//                 <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
//             </Head>

//             {/* ── Header ────────────────────────────────────────── */}
//             <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? "bg-white shadow-lg py-4" : "bg-white/95 py-6"}`}>
//                 <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12">
//                     <Link href="/dashboard" className="flex items-center gap-3">
//                         <img src="/assets/logo.png" alt="logo" className="h-10" />
//                         <span className="text-2xl font-bold text-green-600">Ayam Cerdas</span>
//                     </Link>
//                     <nav className="hidden lg:flex items-center gap-8">
//                         <Link href="/dashboard" className="text-gray-700 font-medium hover:text-green-600 transition">Home</Link>
//                         <Link href="/prediksi" className="text-green-600 font-semibold border-b-2 border-green-600 pb-0.5">Prediksi Stok</Link>
//                     </nav>
//                     <Link href="/dashboard" className="text-sm text-gray-500 hover:text-green-600 flex items-center gap-1.5">
//                         <i className="fas fa-arrow-left text-xs" />
//                         Kembali ke Dashboard
//                     </Link>
//                 </div>
//             </header>

//             <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 lg:px-12">

//                 {/* ── Banner hero ───────────────────────────────── */}
//                 <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-8 lg:p-12 mb-10 relative overflow-hidden">
//                     <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
//                     <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//                         <div>
//                             <p className="text-lime-300 text-sm font-semibold mb-2 uppercase tracking-widest">CatBoost ML</p>
//                             <h1 className="text-3xl lg:text-4xl font-black text-white mb-3">Prediksi Kebutuhan<br />Stok Ayam Kampung</h1>
//                             <p className="text-green-100 max-w-lg">
//                                 Masukkan kondisi hari yang ingin diprediksi, model machine learning akan memperkirakan berapa ekor yang dibutuhkan.
//                             </p>
//                         </div>

//                         {/* Stat model */}
//                         {modelInfo && (
//                             <div className="flex gap-4 shrink-0">
//                                 <div className="bg-white/15 backdrop-blur rounded-2xl p-5 text-center min-w-[100px]">
//                                     <p className="text-3xl font-black text-white">{modelInfo.akurasi}%</p>
//                                     <p className="text-green-200 text-xs mt-1">Akurasi Model</p>
//                                 </div>
//                                 <div className="bg-white/15 backdrop-blur rounded-2xl p-5 text-center min-w-[100px]">
//                                     <p className="text-3xl font-black text-white">{(modelInfo.r2_score * 100).toFixed(0)}%</p>
//                                     <p className="text-green-200 text-xs mt-1">R² Score</p>
//                                 </div>
//                             </div>
//                         )}
//                     </div>

//                     {/* Status API */}
//                     <div className="mt-6 inline-flex items-center gap-2 text-sm">
//                         <span className={`w-2.5 h-2.5 rounded-full ${apiStatus ? "bg-lime-400 animate-pulse" : "bg-red-400"}`} />
//                         <span className={apiStatus ? "text-lime-300" : "text-red-300"}>
//                             {apiStatus ? "Layanan prediksi aktif" : "Layanan prediksi tidak aktif — jalankan FastAPI"}
//                         </span>
//                     </div>
//                 </div>

//                 <div className="grid lg:grid-cols-5 gap-8">

//                     {/* ── Kolom kiri: form ─────────────────────── */}
//                     <div className="lg:col-span-2">
//                         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
//                             <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
//                                 <i className="fas fa-sliders-h text-green-600" />
//                                 Parameter Prediksi
//                             </h2>

//                             {/* Error global API */}
//                             {errors?.api && (
//                                 <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm flex items-start gap-2">
//                                     <i className="fas fa-exclamation-circle mt-0.5 shrink-0" />
//                                     {errors.api}
//                                 </div>
//                             )}

//                             <form onSubmit={handleSubmit} className="space-y-5">

//                                 {/* Tanggal */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-gray-700 mb-1.5">
//                                         Tanggal Prediksi
//                                     </label>
//                                     <input
//                                         type="date"
//                                         value={data.tanggal}
//                                         min={new Date().toISOString().split("T")[0]}
//                                         onChange={(e) => setData("tanggal", e.target.value)}
//                                         className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                                         required
//                                     />
//                                     {errors?.tanggal && <p className="text-red-500 text-xs mt-1">{errors.tanggal}</p>}
//                                 </div>

//                                 {/* Stok awal */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-gray-700 mb-1.5">
//                                         Stok Awal (Ekor)
//                                     </label>
//                                     <div className="relative">
//                                         <input
//                                             type="number"
//                                             value={data.stok_awal}
//                                             min={0}
//                                             max={10000}
//                                             onChange={(e) => setData("stok_awal", parseInt(e.target.value) || 0)}
//                                             className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                                             required
//                                         />
//                                         <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">ekor</span>
//                                     </div>
//                                     {errors?.stok_awal && <p className="text-red-500 text-xs mt-1">{errors.stok_awal}</p>}
//                                 </div>

//                                 {/* Harga */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-gray-700 mb-1.5">
//                                         Harga per Ekor (Rp)
//                                     </label>
//                                     <div className="relative">
//                                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">Rp</span>
//                                         <input
//                                             type="number"
//                                             value={data.harga_per_ekor}
//                                             min={1000}
//                                             max={500000}
//                                             step={1000}
//                                             onChange={(e) => setData("harga_per_ekor", parseInt(e.target.value) || 0)}
//                                             className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                                             required
//                                         />
//                                     </div>
//                                     {errors?.harga_per_ekor && <p className="text-red-500 text-xs mt-1">{errors.harga_per_ekor}</p>}
//                                 </div>

//                                 {/* Grade */}
//                                 <div>
//                                     <label className="block text-sm font-semibold text-gray-700 mb-1.5">Grade Ayam</label>
//                                     <div className="grid grid-cols-3 gap-2">
//                                         {["A", "B", "C"].map((g) => (
//                                             <button
//                                                 key={g}
//                                                 type="button"
//                                                 onClick={() => setData("grade", g)}
//                                                 className={`py-3 rounded-xl text-sm font-bold border-2 transition-all ${
//                                                     data.grade === g
//                                                         ? "bg-green-600 text-white border-green-600 shadow-sm"
//                                                         : "bg-white text-gray-700 border-gray-200 hover:border-green-400"
//                                                 }`}
//                                             >
//                                                 Grade {g}
//                                             </button>
//                                         ))}
//                                     </div>
//                                     {errors?.grade && <p className="text-red-500 text-xs mt-1">{errors.grade}</p>}
//                                 </div>

//                                 {/* Libur nasional */}
//                                 <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
//                                     <div>
//                                         <p className="text-sm font-semibold text-gray-700">Hari Libur Nasional</p>
//                                         <p className="text-xs text-gray-400">Apakah tanggal ini libur nasional?</p>
//                                     </div>
//                                     <button
//                                         type="button"
//                                         onClick={() => setData("is_libur_nasional", !data.is_libur_nasional)}
//                                         className={`relative w-12 h-6 rounded-full transition-colors ${data.is_libur_nasional ? "bg-green-500" : "bg-gray-300"}`}
//                                     >
//                                         <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${data.is_libur_nasional ? "translate-x-6" : "translate-x-0"}`} />
//                                     </button>
//                                 </div>

//                                 {/* Nama hari besar (conditional) */}
//                                 {data.is_libur_nasional && (
//                                     <div>
//                                         <label className="block text-sm font-semibold text-gray-700 mb-1.5">
//                                             Nama Hari Besar (opsional)
//                                         </label>
//                                         <select
//                                             value={data.nama_hari_besar}
//                                             onChange={(e) => setData("nama_hari_besar", e.target.value)}
//                                             className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
//                                         >
//                                             <option value="">-- Pilih hari besar --</option>
//                                             {hariOptions?.map((h) => (
//                                                 <option key={h} value={h}>{h}</option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                 )}

//                                 {/* Submit */}
//                                 <button
//                                     type="submit"
//                                     disabled={processing || !apiStatus}
//                                     className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
//                                 >
//                                     {processing ? (
//                                         <>
//                                             <i className="fas fa-spinner fa-spin" />
//                                             Memproses...
//                                         </>
//                                     ) : (
//                                         <>
//                                             <i className="fas fa-brain" />
//                                             Prediksi Sekarang
//                                         </>
//                                     )}
//                                 </button>

//                                 {!apiStatus && (
//                                     <p className="text-xs text-center text-red-500">
//                                         Tombol nonaktif karena layanan FastAPI tidak berjalan.
//                                     </p>
//                                 )}
//                             </form>
//                         </div>
//                     </div>

//                     {/* ── Kolom kanan: hasil + grafik ──────────── */}
//                     <div className="lg:col-span-3 space-y-6">

//                         {/* Kartu hasil prediksi */}
//                         {hasil ? (
//                             <div ref={hasilRef} className="bg-white rounded-3xl shadow-sm border border-green-100 overflow-hidden">

//                                 {/* Header kartu */}
//                                 <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6">
//                                     <p className="text-green-200 text-sm font-semibold mb-1">Hasil Prediksi CatBoost</p>
//                                     <div className="flex items-end gap-3">
//                                         <span className="text-6xl font-black text-white">{hasil.prediksi_ekor}</span>
//                                         <span className="text-2xl font-semibold text-green-200 pb-1">ekor</span>
//                                     </div>
//                                     <p className="text-green-100 text-sm mt-2">{hasil.keterangan}</p>
//                                 </div>

//                                 {/* Detail */}
//                                 <div className="px-8 py-6">
//                                     <div className="flex items-center gap-3 mb-5">
//                                         <StatusBadge ekor={hasil.prediksi_ekor} />
//                                         <span className="text-sm text-gray-500">{formatTanggal(hasil.tanggal)}</span>
//                                     </div>

//                                     <div className="grid grid-cols-2 gap-4 text-sm">
//                                         <InfoRow label="Grade" value={`Grade ${hasil.grade}`} icon="fa-tag" />
//                                         <InfoRow label="Stok Awal" value={`${hasil.stok_awal} ekor`} icon="fa-box" />
//                                         <InfoRow label="Harga/Ekor" value={formatRupiah(hasil.harga_per_ekor)} icon="fa-money-bill-wave" />
//                                         <InfoRow label="Hari" value={hasil.hari} icon="fa-calendar-day" />
//                                         <InfoRow
//                                             label="Weekend"
//                                             value={hasil.is_weekend ? "Ya" : "Tidak"}
//                                             icon="fa-umbrella-beach"
//                                             highlight={hasil.is_weekend}
//                                         />
//                                         <InfoRow
//                                             label="Libur Nasional"
//                                             value={hasil.is_libur_nasional ? "Ya" : "Tidak"}
//                                             icon="fa-flag"
//                                             highlight={hasil.is_libur_nasional}
//                                         />
//                                     </div>

//                                     <div className="mt-5 pt-5 border-t border-gray-100 flex gap-4 text-xs text-gray-400">
//                                         <span>Akurasi model: <strong className="text-gray-600">{hasil.model_akurasi}%</strong></span>
//                                         <span>R²: <strong className="text-gray-600">{(hasil.model_r2 * 100).toFixed(1)}%</strong></span>
//                                     </div>
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center">
//                                 <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
//                                     <i className="fas fa-chart-line text-green-400 text-2xl" />
//                                 </div>
//                                 <h3 className="text-gray-700 font-semibold mb-2">Hasil prediksi akan muncul di sini</h3>
//                                 <p className="text-gray-400 text-sm">Isi parameter di sebelah kiri lalu tekan tombol "Prediksi Sekarang"</p>
//                             </div>
//                         )}

//                         {/* Grafik multi-hari */}
//                         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//                                 <div>
//                                     <h3 className="text-lg font-bold text-gray-900">Grafik Prediksi Rentang</h3>
//                                     <p className="text-sm text-gray-500">Prediksi stok untuk beberapa hari ke depan</p>
//                                 </div>
//                                 <div className="flex items-center gap-3">
//                                     <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
//                                         {[7, 14, 30].map((n) => (
//                                             <button
//                                                 key={n}
//                                                 type="button"
//                                                 onClick={() => setJumlahHari(n)}
//                                                 className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
//                                                     jumlahHari === n ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
//                                                 }`}
//                                             >
//                                                 {n} hari
//                                             </button>
//                                         ))}
//                                     </div>
//                                     <button
//                                         type="button"
//                                         onClick={loadChart}
//                                         disabled={chartLoading || !apiStatus}
//                                         className="px-4 py-2 bg-green-600 text-white text-xs font-semibold rounded-xl hover:bg-green-700 transition disabled:opacity-50 flex items-center gap-1.5"
//                                     >
//                                         {chartLoading ? (
//                                             <><i className="fas fa-spinner fa-spin" /> Memuat...</>
//                                         ) : (
//                                             <><i className="fas fa-sync-alt" /> Muat Grafik</>
//                                         )}
//                                     </button>
//                                 </div>
//                             </div>

//                             {chartError && (
//                                 <div className="bg-red-50 text-red-600 text-sm rounded-xl p-4 mb-4">{chartError}</div>
//                             )}

//                             {chartData.length > 0 ? (
//                                 <>
//                                     <div className="flex gap-6 mb-4">
//                                         <div className="text-center">
//                                             <p className="text-2xl font-black text-green-600">
//                                                 {Math.round(chartData.reduce((s, d) => s + d.prediksi_ekor, 0) / chartData.length)}
//                                             </p>
//                                             <p className="text-xs text-gray-500">Rata-rata/hari</p>
//                                         </div>
//                                         <div className="text-center">
//                                             <p className="text-2xl font-black text-amber-600">
//                                                 {Math.max(...chartData.map((d) => d.prediksi_ekor))}
//                                             </p>
//                                             <p className="text-xs text-gray-500">Puncak</p>
//                                         </div>
//                                         <div className="text-center">
//                                             <p className="text-2xl font-black text-blue-600">
//                                                 {chartData.reduce((s, d) => s + d.prediksi_ekor, 0)}
//                                             </p>
//                                             <p className="text-xs text-gray-500">Total {jumlahHari} hari</p>
//                                         </div>
//                                         <div className="ml-auto">
//                                             <Sparkline data={chartData} width={100} height={32} />
//                                         </div>
//                                     </div>
//                                     <BarChart data={chartData} />
//                                 </>
//                             ) : (
//                                 <div className="h-36 flex items-center justify-center text-gray-400 text-sm border-2 border-dashed border-gray-100 rounded-2xl">
//                                     {apiStatus
//                                         ? "Klik \"Muat Grafik\" untuk melihat prediksi rentang"
//                                         : "Layanan prediksi tidak aktif"}
//                                 </div>
//                             )}
//                         </div>

//                         {/* Info model */}
//                         {modelInfo && (
//                             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
//                                 <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
//                                     <i className="fas fa-robot text-green-600" />
//                                     Informasi Model CatBoost
//                                 </h3>
//                                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                                     <MetricCard label="Akurasi" value={`${modelInfo.akurasi}%`} color="green" />
//                                     <MetricCard label="R² Score" value={(modelInfo.r2_score * 100).toFixed(1) + "%"} color="blue" />
//                                     <MetricCard label="MAE" value={`${modelInfo.mae} ekor`} color="gray" />
//                                     <MetricCard label="RMSE" value={`${modelInfo.rmse} ekor`} color="gray" />
//                                     <MetricCard label="MAPE" value={`${modelInfo.mape}%`} color="amber" />
//                                     <MetricCard label="Pohon Optimal" value={modelInfo.pohon_optimal} color="purple" />
//                                 </div>
//                                 <div className="mt-4 bg-gray-50 rounded-2xl px-4 py-3 text-xs text-gray-500">
//                                     Dataset: {modelInfo.jenis_ayam} · Split: {modelInfo.split?.train} train / {modelInfo.split?.validation} val / {modelInfo.split?.test} test
//                                     {modelInfo.cv_akurasi_rata && (
//                                         <> · CV rata-rata: <strong className="text-gray-700">{modelInfo.cv_akurasi_rata}% ± {modelInfo.cv_akurasi_std}%</strong></>
//                                     )}
//                                 </div>
//                             </div>
//                         )}

//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// // ── Sub-komponen kecil ───────────────────────────────────────────
// function InfoRow({ label, value, icon, highlight }) {
//     return (
//         <div className={`flex items-center gap-3 p-3 rounded-xl ${highlight ? "bg-amber-50" : "bg-gray-50"}`}>
//             <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${highlight ? "bg-amber-100" : "bg-white shadow-sm"}`}>
//                 <i className={`fas ${icon} text-xs ${highlight ? "text-amber-600" : "text-gray-400"}`} />
//             </div>
//             <div className="min-w-0">
//                 <p className="text-xs text-gray-400">{label}</p>
//                 <p className="text-sm font-semibold text-gray-800 truncate">{value}</p>
//             </div>
//         </div>
//     );
// }

// function MetricCard({ label, value, color }) {
//     const colors = {
//         green:  "bg-green-50 text-green-700",
//         blue:   "bg-blue-50 text-blue-700",
//         amber:  "bg-amber-50 text-amber-700",
//         gray:   "bg-gray-50 text-gray-700",
//         purple: "bg-purple-50 text-purple-700",
//     };
//     return (
//         <div className="bg-gray-50 rounded-2xl p-4">
//             <p className="text-xs text-gray-400 mb-1">{label}</p>
//             <p className={`text-xl font-black px-2 py-0.5 rounded-lg inline-block ${colors[color] ?? colors.gray}`}>{value}</p>
//         </div>
//     );
// }
