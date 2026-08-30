<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\User\UserController;
use App\Http\Controllers\Admin\AdminController;

use App\Http\Controllers\PrediksiController;

/*
|--------------------------------------------------------------------------
| HOME
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

/*
|--------------------------------------------------------------------------
| GUEST (BELUM LOGIN)
|--------------------------------------------------------------------------
*/
Route::middleware('guest')->group(function () {

    // ===== LOGIN =====
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])
        ->name('login');

    Route::post('/login', [AuthenticatedSessionController::class, 'store']);

    // ===== REGISTER =====
    Route::get('/register', function () {
        return Inertia::render('Auth/Register');
    })->name('register');

    // Route::get('/ayam/{slug}', [UserController::class, 'detail'])
    //     ->name('ayam.detail');
});

Route::middleware(['auth'])->group(function () {

    Route::post('/order', [OrderController::class, 'store'])->name('order.store');
    Route::get('/checkout/{order}', [OrderController::class, 'checkout'])->name('checkout');
    Route::post('/checkout/{order}', [OrderController::class, 'pay'])->name('checkout.pay');

});


/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

/*
|--------------------------------------------------------------------------
| AUTHENTICATED USER
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {

    // ===== PROFILE =====
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| USER
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'userMiddleware'])->group(function () {
    Route::get('/dashboard', [UserController::class, 'index'])
        ->name('dashboard');

     //  ROUTE DETAIL AYAM
    Route::get('/ayam/{slug}', [UserController::class, 'detail'])
        ->name('ayam.detail');

        // ===== PREDIKSI STOK =====
    Route::get('/prediksi', [PrediksiController::class, 'index'])
        ->name('prediksi.index');

    Route::post('/prediksi', [PrediksiController::class, 'prediksi'])
        ->name('prediksi.submit');

    Route::post('/prediksi/range', [PrediksiController::class, 'prediksiRange'])
        ->name('prediksi.range');
});

/*
|--------------------------------------------------------------------------
| ADMIN
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'adminMiddleware'])->group(function () {
    Route::get('/admin/dashboard', [AdminController::class, 'index'])
        ->name('admin.dashboard');

    Route::get('/admin/orders', [AdminController::class, 'orders'])
        ->name('admin.orders');

    Route::get('/admin/chickens', [AdminController::class, 'chickens'])
        ->name('admin.chickens');

    Route::get('/admin/customers', [AdminController::class, 'customers'])
        ->name('admin.customers');


    // 🔥 ROUTE UPDATE STATUS PESANAN
    Route::patch('/admin/orders/{order}/status', [AdminController::class, 'updateOrderStatus'])
    ->name('admin.orders.updateStatus');

});
