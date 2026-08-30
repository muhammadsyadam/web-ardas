import AdminLayout from "@/Layouts/AdminLayout";
import { router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Orders() {
    const { orders } = usePage().props;
    const [preview, setPreview] = useState(null);

    const updateStatus = (orderId, status) => {
        router.patch(`/admin/orders/${orderId}/status`, { status });
    };

    const badgeColor = (status) => {
        const colors = {
            paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
            approved: "bg-blue-50 text-blue-700 border-blue-200",
            canceled: "bg-red-50 text-red-700 border-red-200",
            pending: "bg-amber-50 text-amber-700 border-amber-200"
        };
        return colors[status] || colors.pending;
    };

    return (
        <AdminLayout>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Manajemen Pesanan</h2>
                <p className="text-slate-600">Kelola dan pantau semua pesanan pelanggan</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { label: "Total", count: orders.length, icon: "📦", color: "blue" },
                    { label: "Pending", count: orders.filter(o => o.status === 'pending').length, icon: "⏱️", color: "amber" },
                    { label: "Approved", count: orders.filter(o => o.status === 'approved').length, icon: "✅", color: "emerald" },
                    { label: "Canceled", count: orders.filter(o => o.status === 'canceled').length, icon: "❌", color: "red" }
                ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
                                <p className={`text-2xl font-bold text-${stat.color}-600 mt-1`}>{stat.count}</p>
                            </div>
                            <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center text-2xl`}>
                                {stat.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden border">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                            <tr>
                                {["Pelanggan", "Ayam", "Grade", "Qty", "Total", "Status", "Bukti", "Aksi"].map((h) => (
                                    <th key={h} className="px-6 py-4 text-left text-sm font-semibold">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((o) => (
                                <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                                                {o.user?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-800">{o.user?.name}</p>
                                                <p className="text-xs text-slate-500">ID: #{o.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-700">{o.ayam}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex w-8 h-8 rounded-lg items-center justify-center font-bold text-sm ${
                                            o.grade === 'A' ? 'bg-emerald-100 text-emerald-700' :
                                            o.grade === 'B' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                                        }`}>{o.grade}</span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-700">{o.qty}</td>
                                    <td className="px-6 py-4 font-semibold text-slate-800">
                                        Rp {o.total_price.toLocaleString("id-ID")}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold border ${badgeColor(o.status)}`}>
                                            {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {o.payment_proof ? (
                                            <button
                                                onClick={() => setPreview(`/storage/${o.payment_proof}`)}
                                                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors border border-blue-200"
                                            >
                                                Lihat Bukti Pembayaran
                                            </button>
                                        ) : (
                                            <span className="text-slate-400">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={o.status}
                                            onChange={(e) => updateStatus(o.id, e.target.value)}
                                            className="px-3 py-2 border rounded-lg text-sm font-medium bg-white hover:border-slate-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="paid">Paid</option>
                                            <option value="approved">Approved</option>
                                            <option value="canceled">Canceled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Preview */}
            {preview && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                            <h3 className="font-bold text-lg">Bukti Pembayaran</h3>
                            <button
                                onClick={() => setPreview(null)}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-xl"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-6">
                            {preview.endsWith(".pdf") ? (
                                <iframe src={preview} className="w-full h-96 rounded-lg" />
                            ) : (
                                <img src={preview} alt="Bukti Transfer" className="w-full rounded-lg shadow-lg" />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

// import AdminLayout from "@/Layouts/AdminLayout";
// import { router, usePage } from "@inertiajs/react";
// import { useState } from "react";

// export default function Orders() {
//     const { orders } = usePage().props;
//     const [preview, setPreview] = useState(null);

//     const updateStatus = (orderId, status) => {
//         router.patch(`/admin/orders/${orderId}/status`, {
//             status,
//         });
//     };

//     const badgeColor = (status) => {
//         switch (status) {
//             case "paid":
//                 return "bg-green-100 text-green-700";
//             case "approved":
//                 return "bg-blue-100 text-blue-700";
//             case "canceled":
//                 return "bg-red-100 text-red-700";
//             default:
//                 return "bg-yellow-100 text-yellow-700";
//         }
//     };

//     return (
//         <AdminLayout>
//             <h2 className="text-2xl font-bold mb-6">Manajemen Pesanan</h2>

//             <div className="bg-white shadow rounded-xl p-6 overflow-x-auto">
//                 <table className="w-full text-sm">
//                     <thead>
//                         <tr className="border-b text-left">
//                             <th>Pelanggan</th>
//                             <th>Ayam</th>
//                             <th>Grade</th>
//                             <th>Qty</th>
//                             <th>Total</th>
//                             <th>Status</th>
//                             <th>Bukti</th>
//                             <th>Aksi</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {orders.map((o) => (
//                             <tr key={o.id} className="border-b">
//                                 <td>{o.user?.name}</td>
//                                 <td>{o.ayam}</td>
//                                 <td>{o.grade}</td>
//                                 <td>{o.qty}</td>
//                                 <td>
//                                     Rp {o.total_price.toLocaleString("id-ID")}
//                                 </td>
//                                 <td>
//                                     <span
//                                         className={`px-2 py-1 rounded text-xs ${badgeColor(
//                                             o.status
//                                         )}`}
//                                     >
//                                         {o.status}
//                                     </span>
//                                 </td>
//                                 <td>
//                                     {o.payment_proof ? (
//                                         <button
//                                             onClick={() =>
//                                                 setPreview(
//                                                     `/storage/${o.payment_proof}`
//                                                 )
//                                             }
//                                             className="text-blue-600 hover:underline text-xs"
//                                         >
//                                             Lihat
//                                         </button>
//                                     ) : (
//                                         <span className="text-gray-400 text-xs">
//                                             -
//                                         </span>
//                                     )}
//                                 </td>
//                                 <td>
//                                     <select
//                                         value={o.status}
//                                         onChange={(e) =>
//                                             updateStatus(o.id, e.target.value)
//                                         }
//                                         className="border rounded px-2 py-1 text-xs"
//                                     >
//                                         <option value="pending">Pending</option>
//                                         <option value="paid">Paid</option>
//                                         <option value="approved">Approved</option>
//                                         <option value="canceled">Canceled</option>
//                                     </select>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* MODAL PREVIEW */}
//             {preview && (
//                 <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//                     <div className="bg-white p-4 rounded-lg max-w-lg w-full">
//                         <div className="flex justify-between mb-2">
//                             <h3 className="font-bold">Bukti Pembayaran</h3>
//                             <button
//                                 onClick={() => setPreview(null)}
//                                 className="text-red-500"
//                             >
//                                 ✕
//                             </button>
//                         </div>

//                         {preview.endsWith(".pdf") ? (
//                             <iframe
//                                 src={preview}
//                                 className="w-full h-96"
//                             />
//                         ) : (
//                             <img
//                                 src={preview}
//                                 alt="Bukti Transfer"
//                                 className="w-full rounded"
//                             />
//                         )}
//                     </div>
//                 </div>
//             )}
//         </AdminLayout>
//     );
// }


// <><><><><><><><><><><><><><><><><><><><><><><><><>
// import { useState } from "react";

// // Simulasi data untuk preview
// const mockOrders = [
//   {
//     id: 1,
//     user: { name: "Budi Santoso" },
//     ayam: "Broiler",
//     grade: "A",
//     qty: 50,
//     total_price: 2500000,
//     status: "paid",
//     payment_proof: "payment1.jpg"
//   },
//   {
//     id: 2,
//     user: { name: "Siti Aminah" },
//     ayam: "Kampung",
//     grade: "B",
//     qty: 30,
//     total_price: 1800000,
//     status: "approved",
//     payment_proof: "payment2.jpg"
//   },
//   {
//     id: 3,
//     user: { name: "Ahmad Wijaya" },
//     ayam: "Petelur",
//     grade: "A",
//     qty: 100,
//     total_price: 5000000,
//     status: "pending",
//     payment_proof: null
//   },
//   {
//     id: 4,
//     user: { name: "Dewi Lestari" },
//     ayam: "Broiler",
//     grade: "C",
//     qty: 25,
//     total_price: 1000000,
//     status: "canceled",
//     payment_proof: "payment4.jpg"
//   }
// ];

// export default function Orders() {
//   const orders = mockOrders;
//   const [preview, setPreview] = useState(null);

//   const updateStatus = (orderId, status) => {
//     console.log(`Update order ${orderId} to ${status}`);
//   };

//   const badgeColor = (status) => {
//     switch (status) {
//       case "paid":
//         return "bg-emerald-50 text-emerald-700 border border-emerald-200";
//       case "approved":
//         return "bg-blue-50 text-blue-700 border border-blue-200";
//       case "canceled":
//         return "bg-red-50 text-red-700 border border-red-200";
//       default:
//         return "bg-amber-50 text-amber-700 border border-amber-200";
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "paid":
//         return "✓";
//       case "approved":
//         return "✓✓";
//       case "canceled":
//         return "✕";
//       default:
//         return "○";
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h2 className="text-3xl font-bold text-slate-800 mb-2">
//             Manajemen Pesanan
//           </h2>
//           <p className="text-slate-600">
//             Kelola dan pantau semua pesanan pelanggan
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-slate-600 text-sm font-medium">Total Pesanan</p>
//                 <p className="text-2xl font-bold text-slate-800 mt-1">{orders.length}</p>
//               </div>
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <span className="text-2xl">📦</span>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-slate-600 text-sm font-medium">Pending</p>
//                 <p className="text-2xl font-bold text-amber-600 mt-1">
//                   {orders.filter(o => o.status === 'pending').length}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
//                 <span className="text-2xl">⏱️</span>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-slate-600 text-sm font-medium">Approved</p>
//                 <p className="text-2xl font-bold text-emerald-600 mt-1">
//                   {orders.filter(o => o.status === 'approved').length}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
//                 <span className="text-2xl">✅</span>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-slate-600 text-sm font-medium">Canceled</p>
//                 <p className="text-2xl font-bold text-red-600 mt-1">
//                   {orders.filter(o => o.status === 'canceled').length}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
//                 <span className="text-2xl">❌</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Table Card */}
//         <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-slate-200">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Pelanggan</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Ayam</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Grade</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Qty</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Total</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Bukti</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold">Aksi</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {orders.map((o) => (
//                   <tr
//                     key={o.id}
//                     className="hover:bg-slate-50 transition-colors duration-150"
//                   >
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
//                           {o.user?.name?.charAt(0)}
//                         </div>
//                         <div>
//                           <p className="font-medium text-slate-800">{o.user?.name}</p>
//                           <p className="text-xs text-slate-500">ID: #{o.id}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="font-medium text-slate-700">{o.ayam}</span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm ${
//                         o.grade === 'A' ? 'bg-emerald-100 text-emerald-700' :
//                         o.grade === 'B' ? 'bg-blue-100 text-blue-700' :
//                         'bg-amber-100 text-amber-700'
//                       }`}>
//                         {o.grade}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="text-slate-700 font-medium">{o.qty}</span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="font-semibold text-slate-800">
//                         Rp {o.total_price.toLocaleString("id-ID")}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span
//                         className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${badgeColor(
//                           o.status
//                         )}`}
//                       >
//                         <span>{getStatusIcon(o.status)}</span>
//                         {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       {o.payment_proof ? (
//                         <button
//                           onClick={() => setPreview(`/storage/${o.payment_proof}`)}
//                           className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors border border-blue-200"
//                         >
//                           <span>👁️</span>
//                           Lihat
//                         </button>
//                       ) : (
//                         <span className="text-slate-400 text-sm">—</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       <select
//                         value={o.status}
//                         onChange={(e) => updateStatus(o.id, e.target.value)}
//                         className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
//                       >
//                         <option value="pending">Pending</option>
//                         <option value="paid">Paid</option>
//                         <option value="approved">Approved</option>
//                         <option value="canceled">Canceled</option>
//                       </select>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* MODAL PREVIEW */}
//       {preview && (
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
//           <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white">
//               <h3 className="font-bold text-lg">Bukti Pembayaran</h3>
//               <button
//                 onClick={() => setPreview(null)}
//                 className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
//               >
//                 <span className="text-xl">✕</span>
//               </button>
//             </div>

//             <div className="p-6">
//               {preview.endsWith(".pdf") ? (
//                 <iframe src={preview} className="w-full h-96 rounded-lg" />
//               ) : (
//                 <img
//                   src={preview}
//                   alt="Bukti Transfer"
//                   className="w-full rounded-lg shadow-lg"
//                   onError={(e) => {
//                     e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f1f5f9' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-family='sans-serif' font-size='18'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
//                   }}
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
