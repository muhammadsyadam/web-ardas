// import AdminLayout from "@/Layouts/AdminLayout";

// export default function Customers() {
//     const customers = [
//         { name: "Budi", totalOrders: 5, totalSpent: "Rp 1.250.000" },
//         { name: "Siti", totalOrders: 3, totalSpent: "Rp 750.000" },
//     ];

//     return (
//         <AdminLayout>
//             <h2 className="text-2xl font-bold mb-6">Pelanggan</h2>

//             <div className="bg-white shadow rounded-xl p-6">
//                 <table className="w-full text-sm">
//                     <thead>
//                         <tr className="border-b text-left">
//                             <th>Nama</th>
//                             <th>Total Pesanan</th>
//                             <th>Total Belanja</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {customers.map((c, i) => (
//                             <tr key={i} className="border-b last:border-0">
//                                 <td>{c.name}</td>
//                                 <td>{c.totalOrders}</td>
//                                 <td>{c.totalSpent}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </AdminLayout>
//     );
// }


import AdminLayout from "@/Layouts/AdminLayout";
import { usePage } from "@inertiajs/react";

export default function Customers() {
    const { customers } = usePage().props;

    return (
        <AdminLayout>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Pelanggan</h2>
                <p className="text-slate-600">Data pelanggan dan riwayat transaksi</p>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-slate-600 text-sm font-medium">Total Pelanggan</p>
                        <span className="text-2xl">👥</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{customers?.length || 0}</p>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-slate-600 text-sm font-medium">Total Pesanan</p>
                        <span className="text-2xl">📦</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">
                        {customers?.reduce((sum, c) => sum + c.totalOrders, 0) || 0}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-slate-600 text-sm font-medium">Total Pendapatan</p>
                        <span className="text-2xl">💰</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">
                        Rp {customers?.reduce((sum, c) => sum + (parseInt(c.totalSpent.replace(/[^0-9]/g, '')) || 0), 0).toLocaleString('id-ID')}
                    </p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden border">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                            <tr>
                                {["Pelanggan", "Total Pesanan", "Total Belanja", "Status"].map((h) => (
                                    <th key={h} className="px-6 py-4 text-left text-sm font-semibold">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {customers?.map((c, i) => (
                                <tr key={i} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                                                {c.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800">{c.name}</p>
                                                <p className="text-xs text-slate-500">Customer #{i + 1}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-sm">
                                                {c.totalOrders}
                                            </span>
                                            <span className="text-sm text-slate-600">pesanan</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-bold text-emerald-600 text-base">{c.totalSpent}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border ${
                                            c.totalOrders >= 5
                                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                                : 'bg-blue-50 text-blue-700 border-blue-200'
                                        }`}>
                                            {c.totalOrders >= 5 ? '⭐ VIP' : '👤 Regular'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
