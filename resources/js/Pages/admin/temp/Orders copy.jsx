// import AdminLayout from "@/Layouts/AdminLayout";

// export default function Orders() {
//     const orders = [
//         {
//             id: 1,
//             customer: "Budi",
//             chicken: "Ayam Broiler",
//             grade: "A",
//             qty: 5,
//             total: "Rp 250.000",
//             status: "Pending",
//         },
//         {
//             id: 2,
//             customer: "Siti",
//             chicken: "Ayam Kampung",
//             grade: "B",
//             qty: 3,
//             total: "Rp 210.000",
//             status: "Approved",
//         },
//     ];

//     return (
//         <AdminLayout>
//             <h2 className="text-2xl font-bold mb-6">Manajemen Pesanan</h2>

//             <div className="bg-white shadow rounded-xl p-6">
//                 <table className="w-full text-sm">
//                     <thead>
//                         <tr className="border-b text-left">
//                             <th>Pelanggan</th>
//                             <th>Ayam</th>
//                             <th>Grade</th>
//                             <th>Jumlah</th>
//                             <th>Total</th>
//                             <th>Status</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {orders.map((o) => (
//                             <tr key={o.id} className="border-b last:border-0">
//                                 <td>{o.customer}</td>
//                                 <td>{o.chicken}</td>
//                                 <td>{o.grade}</td>
//                                 <td>{o.qty}</td>
//                                 <td>{o.total}</td>
//                                 <td>
//                                     <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-700 text-xs">
//                                         {o.status}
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
import { router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Orders() {
    const { orders } = usePage().props;
    const [preview, setPreview] = useState(null);

    const updateStatus = (orderId, status) => {
        router.patch(`/admin/orders/${orderId}/status`, {
            status,
        });
    };

    const badgeColor = (status) => {
        switch (status) {
            case "paid":
                return "bg-green-100 text-green-700";
            case "approved":
                return "bg-blue-100 text-blue-700";
            case "canceled":
                return "bg-red-100 text-red-700";
            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    return (
        <AdminLayout>
            <h2 className="text-2xl font-bold mb-6">Manajemen Pesanan</h2>

            <div className="bg-white shadow rounded-xl p-6 overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b text-left">
                            <th>Pelanggan</th>
                            <th>Ayam</th>
                            <th>Grade</th>
                            <th>Qty</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Bukti</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((o) => (
                            <tr key={o.id} className="border-b">
                                <td>{o.user?.name}</td>
                                <td>{o.ayam}</td>
                                <td>{o.grade}</td>
                                <td>{o.qty}</td>
                                <td>
                                    Rp {o.total_price.toLocaleString("id-ID")}
                                </td>
                                <td>
                                    <span
                                        className={`px-2 py-1 rounded text-xs ${badgeColor(
                                            o.status
                                        )}`}
                                    >
                                        {o.status}
                                    </span>
                                </td>
                                <td>
                                    {o.payment_proof ? (
                                        <button
                                            onClick={() =>
                                                setPreview(
                                                    `/storage/${o.payment_proof}`
                                                )
                                            }
                                            className="text-blue-600 hover:underline text-xs"
                                        >
                                            Lihat
                                        </button>
                                    ) : (
                                        <span className="text-gray-400 text-xs">
                                            -
                                        </span>
                                    )}
                                </td>
                                <td>
                                    <select
                                        value={o.status}
                                        onChange={(e) =>
                                            updateStatus(o.id, e.target.value)
                                        }
                                        className="border rounded px-2 py-1 text-xs"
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

            {/* MODAL PREVIEW */}
            {preview && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-4 rounded-lg max-w-lg w-full">
                        <div className="flex justify-between mb-2">
                            <h3 className="font-bold">Bukti Pembayaran</h3>
                            <button
                                onClick={() => setPreview(null)}
                                className="text-red-500"
                            >
                                ✕
                            </button>
                        </div>

                        {preview.endsWith(".pdf") ? (
                            <iframe
                                src={preview}
                                className="w-full h-96"
                            />
                        ) : (
                            <img
                                src={preview}
                                alt="Bukti Transfer"
                                className="w-full rounded"
                            />
                        )}
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
