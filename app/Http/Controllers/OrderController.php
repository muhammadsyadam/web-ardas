<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{


    public function store(Request $request)
{
    $request->validate([
        'ayam' => 'required|string',
        'grade' => 'required|string',
        'qty' => 'required|integer|min:1',
        'price' => 'required|integer',
    ]);

    $order = Order::create([
        'user_id'     => Auth::id(),
        'ayam'        => $request->ayam, // slug ayam
        'grade'       => $request->grade,
        'qty'         => $request->qty,
        'price'       => $request->price,
        'total_price' => $request->qty * $request->price,
        'status'      => 'pending',
    ]);

    return redirect()->route('checkout', $order->id);
}


    public function checkout(Order $order)
    {
        return Inertia::render('Checkout', [
            'order' => $order
        ]);
    }

    public function pay(Request $request, Order $order)
    {
        $path = $request->file('payment_proof')->store('payments', 'public');

        $order->update([
            'payment_proof' => $path,
            'status' => 'paid'
        ]);

        return redirect('/dashboard')->with('success', 'Pembayaran berhasil dikirim');
    }
}
