<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;

class AdminController extends Controller
{
    public function index()
    {
        // =========================
        // MANUAL / DUMMY SETTINGS
        // =========================
        $manualTotalRevenue = 150000000; // <-- UBAH ANGKA SESUAI KEINGINAN

        return Inertia::render('admin/Dashboard', [
            'stats' => [
                'totalOrders' => Order::count(),
                'pendingOrders' => Order::where('status', 'pending')->count(),
                'totalRevenue' => $manualTotalRevenue,
                'chickenTypes' => 4,
            ],

            // Grafik Harga per Bulan
            'priceData' => [
                ['month' => 'Jan', 'price' => 50000],
                ['month' => 'Feb', 'price' => 52000],
                ['month' => 'Mar', 'price' => 54000],
                ['month' => 'Apr', 'price' => 56000],
            ],

            // Pie Chart Penjualan
            'salesData' => [
                ['name' => 'Ayam Kampung', 'value' => 320],
                ['name' => 'Ayam Kalasan', 'value' => 280],
                ['name' => 'Ayam Merah', 'value' => 210],
                ['name' => 'Ayam Broiler', 'value' => 450],
            ],

            // Tabel Harga Ayam
            'chickenTypes' => [
                [
                    'name' => 'Ayam Kampung',
                    'gradeA' => 65000,
                    'gradeB' => 60000,
                    'gradeC' => 55000,
                    'prediction' => 68000,
                    'trend' => 'up'
                ],
                [
                    'name' => 'Ayam Kalasan',
                    'gradeA' => 70000,
                    'gradeB' => 65000,
                    'gradeC' => 60000,
                    'prediction' => 72000,
                    'trend' => 'up'
                ],
                [
                    'name' => 'Ayam Merah',
                    'gradeA' => 62000,
                    'gradeB' => 58000,
                    'gradeC' => 54000,
                    'prediction' => 60000,
                    'trend' => 'stable'
                ],
                [
                    'name' => 'Ayam Broiler',
                    'gradeA' => 50000,
                    'gradeB' => 45000,
                    'gradeC' => 40000,
                    'prediction' => 52000,
                    'trend' => 'down'
                ],
            ],
        ]);
    }

    /**
     * Manajemen Pesanan
     */
    public function orders()
    {
        $orders = Order::with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('admin/Orders', [
            'orders' => $orders
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|string'
        ]);

        $order->update([
            'status' => $request->status
        ]);

        return back();
    }

    /**
     * Kelola Harga Ayam
     */
    public function chickens()
    {
        return Inertia::render('admin/Chickens');
    }

    /**
     * Daftar Pelanggan
     */
    public function customers()
    {
        return Inertia::render('admin/Customers');
    }
}
