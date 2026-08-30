<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
// use App\Models\Notification;
use App\Models\Order;
use App\Models\User;

class AdminController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/Dashboard');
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
    // public function orders()
    // {
    //     return Inertia::render('admin/Orders');
    // }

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
