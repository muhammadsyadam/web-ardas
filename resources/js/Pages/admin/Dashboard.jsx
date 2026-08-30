// import AdminLayout from "@/Layouts/AdminLayout";

// export default function Dashboard() {
//     const summary = [
//         { title: "Total Pesanan", value: 128 },
//         { title: "Pesanan Pending", value: 14 },
//         { title: "Total Pendapatan", value: "Rp 12.500.000" },
//     ];

//     const orders = [
//         { id: 1, customer: "Budi", type: "Ayam Broiler", status: "Pending" },
//         { id: 2, customer: "Siti", type: "Ayam Kampung", status: "Approved" },
//         { id: 3, customer: "Andi", type: "Ayam Pejantan", status: "Rejected" },
//     ];

//     return (
//         <AdminLayout>
//             <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

//             <div className="grid md:grid-cols-3 gap-4 mb-6">
//                 {summary.map((item) => (
//                     <div
//                         key={item.title}
//                         className="bg-white p-5 rounded-xl shadow"
//                     >
//                         <p className="text-gray-500 text-sm">{item.title}</p>
//                         <h3 className="text-2xl font-bold">{item.value}</h3>
//                     </div>
//                 ))}
//             </div>

//             <div className="bg-white rounded-xl shadow p-6">
//                 <h3 className="font-semibold mb-4">Pesanan Terbaru</h3>
//                 <table className="w-full text-sm">
//                     <thead>
//                         <tr className="border-b">
//                             <th className="py-2 text-left">Pelanggan</th>
//                             <th>Jenis Ayam</th>
//                             <th>Status</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {orders.map((order) => (
//                             <tr key={order.id} className="border-b last:border-0">
//                                 <td className="py-2">{order.customer}</td>
//                                 <td>{order.type}</td>
//                                 <td>
//                                     <span
//                                         className={`px-2 py-1 rounded text-xs ${
//                                             order.status === "Approved"
//                                                 ? "bg-green-100 text-green-700"
//                                                 : order.status === "Pending"
//                                                 ? "bg-yellow-100 text-yellow-700"
//                                                 : "bg-red-100 text-red-700"
//                                         }`}
//                                     >
//                                         {order.status}
//                                     </span>
//                                 </td>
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
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard() {
    const { stats, salesData, priceData, chickenTypes } = usePage().props;

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

    return (
        <AdminLayout>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h2>
                <p className="text-slate-600">Statistik & prediksi harga ayam</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { label: "Total Pesanan", value: stats?.totalOrders || 0, icon: "📦", color: "blue" },
                    { label: "Pending", value: stats?.pendingOrders || 0, icon: "⏱️", color: "amber" },
                    { label: "Total Pendapatan", value: `Rp ${(stats?.totalRevenue || 0).toLocaleString('id-ID')}`, icon: "💰", color: "emerald" },
                    { label: "Jenis Ayam", value: stats?.chickenTypes || 0, icon: "🐔", color: "purple" }
                ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
                            <span className="text-2xl">{stat.icon}</span>
                        </div>
                        <p className={`text-2xl font-bold text-${stat.color}-600`}>
                            {typeof stat.value === 'number' && stat.value > 999 ? stat.value.toLocaleString('id-ID') : stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Bar Chart - Prediksi Harga */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">📈 Prediksi Harga per Bulan</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={priceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                                formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                            />
                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                            <Bar dataKey="price" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie Chart - Penjualan per Jenis */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">🥧 Penjualan per Jenis Ayam</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={salesData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {salesData?.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${value} ekor`} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Tabel Harga Ayam */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden border">
                <div className="px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-800">
                    <h3 className="font-bold text-lg text-white">💵 Harga Ayam Terkini per Jenis</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b">
                            <tr>
                                {["Jenis Ayam", "Grade A", "Grade B", "Grade C", "Prediksi Bulan Depan", "Trend"].map((h) => (
                                    <th key={h} className="px-6 py-3 text-left text-sm font-semibold text-slate-700">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {chickenTypes?.map((chicken, i) => (
                                <tr key={i} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-slate-800">{chicken.name}</td>
                                    <td className="px-6 py-4 text-slate-700">Rp {chicken.gradeA?.toLocaleString('id-ID')}</td>
                                    <td className="px-6 py-4 text-slate-700">Rp {chicken.gradeB?.toLocaleString('id-ID')}</td>
                                    <td className="px-6 py-4 text-slate-700">Rp {chicken.gradeC?.toLocaleString('id-ID')}</td>
                                    <td className="px-6 py-4 font-semibold text-blue-600">
                                        Rp {chicken.prediction?.toLocaleString('id-ID')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                                            chicken.trend === 'up' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                            chicken.trend === 'down' ? 'bg-red-50 text-red-700 border border-red-200' :
                                            'bg-slate-50 text-slate-700 border border-slate-200'
                                        }`}>
                                            {chicken.trend === 'up' ? '📈 Naik' : chicken.trend === 'down' ? '📉 Turun' : '➡️ Stabil'}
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
