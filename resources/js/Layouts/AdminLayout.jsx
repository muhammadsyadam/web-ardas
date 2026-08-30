import { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import {
    Menu,
    Home,
    ShoppingCart,
    Drumstick,
    Users,
    LogOut,
    Bell,
    User
} from "lucide-react";

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [profileOpen, setProfileOpen] = useState(false);

    // OPTIONAL: ambil user dari inertia (kalau sudah auth)
    const { auth } = usePage().props;
    const userName = auth?.user?.name || "Admin";

    // Ambil inisial (huruf pertama)
    const avatarInitial = userName.charAt(0).toUpperCase();

    const menus = [
        { name: "Dashboard", icon: Home, href: "/admin/dashboard" },
        { name: "Pesanan", icon: ShoppingCart, href: "/admin/orders" },
        { name: "Harga Ayam", icon: Drumstick, href: "/admin/chickens" },
        { name: "Pelanggan", icon: Users, href: "/admin/customers" },
    ];

    const handleLogout = () => {
        router.post("/logout");
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* SIDEBAR */}
            <aside
                className={`${
                    sidebarOpen ? "w-64" : "w-20"
                } bg-white shadow-lg transition-all duration-300 flex flex-col`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <span className="font-bold text-lg">
                        {sidebarOpen ? "🐔 Admin Ayam" : "🐔"}
                    </span>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <Menu size={20} />
                    </button>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1">
                    {menus.map((menu) => (
                        <Link
                            key={menu.name}
                            href={menu.href}
                            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-orange-100 transition"
                        >
                            <menu.icon size={20} />
                            {sidebarOpen && <span>{menu.name}</span>}
                        </Link>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 p-4 text-red-500 hover:bg-red-100"
                >
                    <LogOut size={20} />
                    {sidebarOpen && "Logout"}
                </button>
            </aside>

            {/* MAIN */}
            <div className="flex-1 flex flex-col">
                {/* TOPBAR */}
                <header className="h-16 bg-white shadow flex items-center justify-between px-6">
                    <h1 className="font-semibold">Admin Panel</h1>

                    <div className="flex items-center gap-4">
                        <Bell className="cursor-pointer text-gray-600" />

                        {/* AVATAR */}
                        <button
                            onClick={() => setProfileOpen(true)}
                            className="w-9 h-9 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center hover:ring-2 hover:ring-orange-300 transition"
                        >
                            {avatarInitial}
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>

            {/* PROFILE MODAL */}
            {profileOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-80 text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-orange-500 text-white text-2xl font-bold flex items-center justify-center">
                            {avatarInitial}
                        </div>

                        <h2 className="font-bold text-lg">{userName}</h2>
                        <p className="text-sm text-gray-500 mb-4">Administrator</p>

                        <button
                            onClick={handleLogout}
                            className="w-full bg-red-500 text-white py-2 rounded"
                        >
                            Logout
                        </button>
                        <button
                            onClick={() => setProfileOpen(false)}
                            className="w-full mt-2 text-gray-500"
                        >
                            Batal
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}


// import { useState } from "react";
// import { Link, router } from "@inertiajs/react";
// import {
//     Menu,
//     Home,
//     ShoppingCart,
//     Drumstick,
//     Users,
//     LogOut,
//     Bell,
// } from "lucide-react";

// export default function AdminLayout({ children }) {
//     const [sidebarOpen, setSidebarOpen] = useState(true);
//     const [profileOpen, setProfileOpen] = useState(false);

//     const menus = [
//         { name: "Dashboard", icon: Home, href: "/admin/dashboard" },
//         { name: "Pesanan", icon: ShoppingCart, href: "/admin/orders" },
//         { name: "Harga Ayam", icon: Drumstick, href: "/admin/chickens" },
//         { name: "Pelanggan", icon: Users, href: "/admin/customers" },
//     ];

//     const handleLogout = () => {
//         router.post("/logout");
//     };

//     return (
//         <div className="flex h-screen bg-gray-100">
//             {/* SIDEBAR */}
//             <aside
//                 className={`${
//                     sidebarOpen ? "w-64" : "w-20"
//                 } bg-white shadow-lg transition-all duration-300 flex flex-col`}
//             >
//                 <div className="flex items-center justify-between p-4 border-b">
//                     <span className="font-bold text-lg">
//                         {sidebarOpen ? "🐔 Admin Ayam" : "🐔"}
//                     </span>
//                     <button onClick={() => setSidebarOpen(!sidebarOpen)}>
//                         <Menu size={20} />
//                     </button>
//                 </div>

//                 <nav className="flex-1 px-3 py-4 space-y-1">
//                     {menus.map((menu) => (
//                         <Link
//                             key={menu.name}
//                             href={menu.href}
//                             className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-orange-100 transition"
//                         >
//                             <menu.icon size={20} />
//                             {sidebarOpen && <span>{menu.name}</span>}
//                         </Link>
//                     ))}
//                 </nav>

//                 <button
//                     onClick={handleLogout}
//                     className="flex items-center gap-3 p-4 text-red-500 hover:bg-red-100"
//                 >
//                     <LogOut size={20} />
//                     {sidebarOpen && "Logout"}
//                 </button>
//             </aside>

//             {/* MAIN */}
//             <div className="flex-1 flex flex-col">
//                 {/* TOPBAR */}
//                 <header className="h-16 bg-white shadow flex items-center justify-between px-6">
//                     <h1 className="font-semibold">Admin Panel</h1>

//                     <div className="flex items-center gap-4">
//                         <Bell className="cursor-pointer text-gray-600" />
//                         <img
//                             src="https://i.pravatar.cc/40"
//                             className="w-9 h-9 rounded-full cursor-pointer"
//                             onClick={() => setProfileOpen(true)}
//                         />
//                     </div>
//                 </header>

//                 <main className="flex-1 overflow-y-auto p-6">
//                     {children}
//                 </main>
//             </div>

//             {/* PROFILE MODAL */}
//             {profileOpen && (
//                 <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//                     <div className="bg-white p-6 rounded-lg w-80">
//                         <h2 className="font-bold mb-4">Profil Admin</h2>
//                         <button
//                             onClick={handleLogout}
//                             className="w-full bg-red-500 text-white py-2 rounded"
//                         >
//                             Logout
//                         </button>
//                         <button
//                             onClick={() => setProfileOpen(false)}
//                             className="w-full mt-2 text-gray-500"
//                         >
//                             Batal
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }
