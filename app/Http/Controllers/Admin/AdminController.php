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
        return Inertia::render('admin/Dashboard', [
            'stats' => [
                'totalOrders' => Order::count(),
                'pendingOrders' => Order::where('status', 'pending')->count(),
                'totalRevenue' => 150000000,
                'chickenTypes' => 4,
            ],
        ]);
    }

    /**
     * =========================
     * HALAMAN HARGA AYAM
     * =========================
     */
    public function chickens()
    {
        return Inertia::render('admin/Chickens', [
            'chickens' => [
                [
                    'type' => 'Ayam Kampung',
                    'grade' => 'A',
                    'price' => 'Rp 65.000',
                    'stock' => 20,
                ],
                [
                    'type' => 'Ayam Kampung',
                    'grade' => 'B',
                    'price' => 'Rp 60.000',
                    'stock' => 12,
                ],
                [
                    'type' => 'Ayam Kalasan',
                    'grade' => 'A',
                    'price' => 'Rp 70.000',
                    'stock' => 8,
                ],
                [
                    'type' => 'Ayam Merah',
                    'grade' => 'A',
                    'price' => 'Rp 62.000',
                    'stock' => 4,
                ],
                [
                    'type' => 'Ayam Broiler',
                    'grade' => 'C',
                    'price' => 'Rp 40.000',
                    'stock' => 0,
                ],
            ],
        ]);
    }

    /**
     * =========================
     * HALAMAN PELANGGAN
     * =========================
     */
    public function customers()
    {
        return Inertia::render('admin/Customers', [
            'customers' => [
                [
                    'name' => 'Budi Santoso',
                    'totalOrders' => 7,
                    'totalSpent' => 'Rp 3.500.000',
                ],
                [
                    'name' => 'Siti Aminah',
                    'totalOrders' => 3,
                    'totalSpent' => 'Rp 1.250.000',
                ],
                [
                    'name' => 'Ahmad Fauzi',
                    'totalOrders' => 10,
                    'totalSpent' => 'Rp 6.800.000',
                ],
                [
                    'name' => 'Dewi Lestari',
                    'totalOrders' => 2,
                    'totalSpent' => 'Rp 750.000',
                ],
            ],
        ]);
    }

    /**
     * =========================
     * HALAMAN PESANAN
     * =========================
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
}
