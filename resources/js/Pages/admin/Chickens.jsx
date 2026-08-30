import AdminLayout from "@/Layouts/AdminLayout";
import { usePage } from "@inertiajs/react";

export default function Chickens() {
    const { chickens } = usePage().props;

    const getStockStatus = (stock) => {
        if (stock > 15) return { color: "emerald", label: "Tersedia", icon: "✓" };
        if (stock > 5) return { color: "amber", label: "Terbatas", icon: "!" };
        return { color: "red", label: "Habis", icon: "✕" };
    };

    return (
        <AdminLayout>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Harga Ayam</h2>
                <p className="text-slate-600">Kelola harga dan stok ayam per grade</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {chickens.map((c, i) => {
                    const stockStatus = getStockStatus(c.stock);
                    return (
                        <div
                            key={i}
                            className="bg-white rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300 overflow-hidden group"
                        >
                            {/* Header Card */}
                            <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-5 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">{c.type}</h3>
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold">
                                            Grade {c.grade}
                                        </span>
                                    </div>
                                    <div className="text-4xl opacity-80 group-hover:scale-110 transition-transform">
                                        🐔
                                    </div>
                                </div>
                            </div>

                            {/* Body Card */}
                            <div className="p-5 space-y-4">
                                {/* Harga */}
                                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <span className="text-sm font-medium text-slate-600">💰 Harga</span>
                                    <span className="text-lg font-bold text-blue-600">{c.price}</span>
                                </div>

                                {/* Stok */}
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                                    <span className="text-sm font-medium text-slate-600">📦 Stok</span>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-2xl font-bold text-${stockStatus.color}-600`}>
                                            {c.stock}
                                        </span>
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-${stockStatus.color}-50 text-${stockStatus.color}-700 border border-${stockStatus.color}-200`}>
                                            {stockStatus.icon} {stockStatus.label}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </AdminLayout>
    );
}


// import AdminLayout from "@/Layouts/AdminLayout";

// export default function Chickens() {
//     const chickens = [
//         { type: "Ayam Kampung", grade: "A", price: "Rp 70.000", stock: 20 },
//         { type: "Ayam Kampung", grade: "B", price: "Rp 60.000", stock: 10 },
//         { type: "Ayam Kampung", grade: "C", price: "Rp 50.000", stock: 5 },
//         { type: "Ayam Broiler", grade: "A", price: "Rp 45.000", stock: 30 },
//     ];

//     return (
//         <AdminLayout>
//             <h2 className="text-2xl font-bold mb-6">Harga Ayam</h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {chickens.map((c, i) => (
//                     <div
//                         key={i}
//                         className="bg-white shadow rounded-xl p-5"
//                     >
//                         <h3 className="font-semibold">{c.type}</h3>
//                         <p>Grade: {c.grade}</p>
//                         <p>Harga: {c.price}</p>
//                         <p>
//                             Stok:{" "}
//                             <span
//                                 className={`font-semibold ${
//                                     c.stock > 15
//                                         ? "text-green-600"
//                                         : c.stock > 5
//                                         ? "text-yellow-600"
//                                         : "text-red-600"
//                                 }`}
//                             >
//                                 {c.stock}
//                             </span>
//                         </p>
//                     </div>
//                 ))}
//             </div>
//         </AdminLayout>
//     );
// }
