import { Head, useForm, Link } from "@inertiajs/react";

export default function Detail({ ayam }) {
    // const { data, setData, post } = useForm({
    //     ayam: ayam.nama,
    //     grade: "A",
    //     qty: 1,
    //     price: ayam.harga.A,
    // });

    const { data, setData, post } = useForm({
        ayam: ayam.slug,
        grade: "A",
        qty: 1,
        price: ayam.harga.A,
    });


    const submit = () => {
        post("/order");
    };

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-16">
            <Head title={`Detail ${ayam.nama}`} />

            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
                <Link href="/dashboard" className="text-green-600 font-semibold">
                    ← Kembali
                </Link>

                <div className="grid lg:grid-cols-2 gap-10 mt-6">
                    {/* IMAGE SECTION */}
                    <div className="space-y-4">
                        <img
                            src={ayam.gambar_hidup}
                            className="rounded-2xl h-60 w-full object-cover"
                        />
                        <img
                            src={ayam.gambar_daging}
                            className="rounded-2xl h-60 w-full object-cover"
                        />
                    </div>

                    {/* FORM */}
                    <div>
                        <h1 className="text-4xl font-bold mb-6">{ayam.nama}</h1>

                        <label className="block mb-2 font-semibold">Grade</label>
                        <select
                            className="w-full border rounded-xl p-3 mb-4"
                            onChange={(e) => {
                                setData("grade", e.target.value);
                                setData("price", ayam.harga[e.target.value]);
                            }}
                        >
                            {Object.keys(ayam.harga).map((g) => (
                                <option key={g} value={g}>
                                    Grade {g}
                                </option>
                            ))}
                        </select>

                        <label className="block mb-2 font-semibold">Jumlah (Kg)</label>
                        <input
                            type="number"
                            min="1"
                            className="w-full border rounded-xl p-3 mb-4"
                            value={data.qty}
                            onChange={(e) => setData("qty", e.target.value)}
                        />

                        <div className="bg-gray-100 p-4 rounded-xl mb-6">
                            <p className="text-sm">Total Harga</p>
                            <p className="text-3xl font-bold text-green-600">
                                Rp {(data.qty * data.price).toLocaleString("id-ID")}
                            </p>
                        </div>

                        <button
                            onClick={submit}
                            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700"
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}



// <><><><><><><><>
// import { Head, Link, useForm } from "@inertiajs/react";

// export default function Detail({ ayam }) {
//     const { post, data, setData } = useForm({
//         ayam_slug: ayam.slug,
//         grade: "A",
//         jumlah: 1,
//         harga: ayam.harga.A,
//     });

//     const submit = (e) => {
//         e.preventDefault();
//         post(route("order.store"));
//     };

//     return (
//         <div className="min-h-screen bg-gray-50 px-6 py-16">
//             <Head title={`Detail ${ayam.nama}`} />

//             <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
//                 <Link href="/dashboard" className="text-green-600 font-semibold">
//                     ← Kembali ke Dashboard
//                 </Link>

//                 {/* GAMBAR */}
//                 <div className="grid md:grid-cols-2 gap-8 mt-8">
//                     <div>
//                         <p className="font-semibold mb-2">Ayam Hidup</p>
//                         <img
//                             src={ayam.gambar_hidup}
//                             className="rounded-2xl h-64 w-full object-cover"
//                         />
//                     </div>

//                     <div>
//                         <p className="font-semibold mb-2">Daging Ayam</p>
//                         <img
//                             src={ayam.gambar_daging}
//                             className="rounded-2xl h-64 w-full object-cover"
//                         />
//                     </div>
//                 </div>

//                 {/* INFO */}
//                 <h1 className="text-4xl font-bold text-gray-900 mt-10">
//                     {ayam.nama}
//                 </h1>

//                 {/* FORM ORDER */}
//                 <form onSubmit={submit} className="mt-8 space-y-6">
//                     <div>
//                         <label className="font-semibold">Pilih Grade</label>
//                         <select
//                             className="w-full mt-2 border rounded-xl px-4 py-3"
//                             value={data.grade}
//                             onChange={(e) => {
//                                 setData("grade", e.target.value);
//                                 setData("harga", ayam.harga[e.target.value]);
//                             }}
//                         >
//                             {Object.keys(ayam.harga).map((g) => (
//                                 <option key={g} value={g}>
//                                     Grade {g} - Rp{" "}
//                                     {ayam.harga[g].toLocaleString("id-ID")}
//                                 </option>
//                             ))}
//                         </select>
//                     </div>

//                     <div>
//                         <label className="font-semibold">Jumlah (ekor)</label>
//                         <input
//                             type="number"
//                             min="1"
//                             className="w-full mt-2 border rounded-xl px-4 py-3"
//                             value={data.jumlah}
//                             onChange={(e) =>
//                                 setData("jumlah", e.target.value)
//                             }
//                         />
//                     </div>

//                     <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold transition">
//                         Pesan Sekarang
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// <><><><><><><>
// import { Head, Link } from "@inertiajs/react";

// export default function Detail({ ayam }) {
//     return (
//         <div className="min-h-screen bg-gray-50 px-6 py-16">
//             <Head title={`Detail ${ayam.nama}`} />

//             <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8">
//                 <Link
//                     href="/dashboard"
//                     className="text-green-600 font-semibold mb-6 inline-block"
//                 >
//                     ← Kembali ke Dashboard
//                 </Link>

//                 <div className="grid md:grid-cols-2 gap-10 items-center">
//                     <img
//                         src={ayam.gambar}
//                         alt={ayam.nama}
//                         className="w-full h-72 object-cover rounded-2xl"
//                     />

//                     <div>
//                         <h1 className="text-4xl font-bold text-gray-900 mb-6">
//                             {ayam.nama}
//                         </h1>

//                         <div className="space-y-4">
//                             {Object.entries(ayam.harga).map(([grade, harga]) => (
//                                 <div
//                                     key={grade}
//                                     className="flex justify-between items-center bg-gray-100 px-6 py-4 rounded-xl"
//                                 >
//                                     <span className="font-semibold text-lg">
//                                         Grade {grade}
//                                     </span>
//                                     <span className="text-2xl font-bold text-green-600">
//                                         Rp {harga.toLocaleString("id-ID")}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>

//                         <button className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold transition">
//                             Pesan Sekarang
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
