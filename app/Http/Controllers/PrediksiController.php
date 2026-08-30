<?php


namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Carbon\Carbon;

class PrediksiController extends Controller
{
    /**
     * URL base FastAPI — simpan di .env sebagai FASTAPI_URL=http://localhost:8000
     */
    private string $apiUrl;

    public function __construct()
    {
        $this->apiUrl = rtrim(config('services.fastapi.url', 'http://localhost:8000'), '/');
    }

    // ─────────────────────────────────────────────
    // Tampilkan halaman prediksi
    // ─────────────────────────────────────────────
    public function index()
    {
        // Cek apakah API aktif
        $apiStatus = $this->cekStatusApi();

        return Inertia::render('Prediksi/Index', [
            'apiStatus'    => $apiStatus,
            'modelInfo'    => $apiStatus ? $this->getModelInfo() : null,
            'hariOptions'  => $this->daftarHariBesar(),
        ]);
    }

    // ─────────────────────────────────────────────
    // Proses prediksi
    // ─────────────────────────────────────────────
    public function prediksi(Request $request)
    {
        $validated = $request->validate([
            'tanggal'           => 'required|date',   // ← hapus after_or_equal:today
            'stok_awal'         => 'required|integer|min:0|max:10000',
            'harga_per_ekor'    => 'required|integer|min:1000|max:500000',
            'grade'             => 'required|in:A,B,C',
            'is_libur_nasional' => 'required|boolean',
            'nama_hari_besar'   => 'nullable|string|max:100',
        ]);

        try {
            $response = Http::timeout(15)
                ->post("{$this->apiUrl}/prediksi", [
                    'tanggal'           => $validated['tanggal'],
                    'stok_awal'         => (int) $validated['stok_awal'],
                    'harga_per_ekor'    => (int) $validated['harga_per_ekor'],
                    'grade'             => $validated['grade'],
                    'is_libur_nasional' => (bool) $validated['is_libur_nasional'],
                    'nama_hari_besar'   => $validated['nama_hari_besar'] ?? null,
                ]);

            if ($response->successful()) {
                // ← PASTIKAN pakai session()->flash bukan with()
                return redirect()->back()->with('hasil', $response->json());
            }

            return redirect()->back()->withErrors([
                'api' => 'API error: ' . $response->status() . ' — ' . $response->body(),
            ]);

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            return redirect()->back()->withErrors([
                'api' => 'Tidak dapat terhubung ke FastAPI. Pastikan server berjalan di port 8000.',
            ]);
        } catch (\Exception $e) {
            return redirect()->back()->withErrors([
                'api' => 'Kesalahan: ' . $e->getMessage(),
            ]);
        }
    }
    // public function prediksi(Request $request)
    // {
    //     $validated = $request->validate([
    //         'tanggal'          => 'required|date|after_or_equal:today',
    //         'stok_awal'        => 'required|integer|min:0|max:10000',
    //         'harga_per_ekor'   => 'required|integer|min:1000|max:500000',
    //         'grade'            => 'required|in:A,B,C',
    //         'is_libur_nasional'=> 'required|boolean',
    //         'nama_hari_besar'  => 'nullable|string|max:100',
    //     ]);

    //     try {
    //         $response = Http::timeout(15)
    //             ->post("{$this->apiUrl}/prediksi", [
    //                 'tanggal'          => $validated['tanggal'],
    //                 'stok_awal'        => (int) $validated['stok_awal'],
    //                 'harga_per_ekor'   => (int) $validated['harga_per_ekor'],
    //                 'grade'            => $validated['grade'],
    //                 'is_libur_nasional'=> (bool) $validated['is_libur_nasional'],
    //                 'nama_hari_besar'  => $validated['nama_hari_besar'] ?? null,
    //             ]);

    //         if ($response->successful()) {
    //             // return back()->with('hasil', $response->json());
    //             return redirect()->back()->with('hasil', $response->json());
    //         }

    //         return back()->withErrors([
    //             'api' => 'API prediksi mengembalikan error: ' . $response->status(),
    //         ]);

    //     } catch (\Illuminate\Http\Client\ConnectionException $e) {
    //         return back()->withErrors([
    //             'api' => 'Tidak dapat terhubung ke layanan prediksi. Pastikan FastAPI berjalan.',
    //         ]);
    //     } catch (\Exception $e) {
    //         return back()->withErrors([
    //             'api' => 'Terjadi kesalahan: ' . $e->getMessage(),
    //         ]);
    //     }
    // }

    // ─────────────────────────────────────────────
    // Prediksi multi-hari (untuk grafik)
    // ─────────────────────────────────────────────
    public function prediksiRange(Request $request)
    {
        $validated = $request->validate([
            'stok_awal'      => 'required|integer|min:0',
            'harga_per_ekor' => 'required|integer|min:1000',
            'grade'          => 'required|in:A,B,C',
            'jumlah_hari'    => 'required|integer|min:7|max:30',
        ]);

        $results = [];
        $mulai   = Carbon::today();

        for ($i = 0; $i < $validated['jumlah_hari']; $i++) {
            $tgl = $mulai->copy()->addDays($i);

            try {
                $response = Http::timeout(10)->post("{$this->apiUrl}/prediksi", [
                    'tanggal'          => $tgl->toDateString(),
                    'stok_awal'        => (int) $validated['stok_awal'],
                    'harga_per_ekor'   => (int) $validated['harga_per_ekor'],
                    'grade'            => $validated['grade'],
                    'is_libur_nasional'=> false,
                    'nama_hari_besar'  => null,
                ]);

                if ($response->successful()) {
                    $data = $response->json();
                    $results[] = [
                        'tanggal'       => $tgl->toDateString(),
                        'label'         => $tgl->isoFormat('D MMM'),
                        'prediksi_ekor' => $data['prediksi_ekor'],
                        'is_weekend'    => $data['is_weekend'],
                        'hari'          => $data['hari'],
                    ];
                }
            } catch (\Exception $e) {
                // skip hari yang gagal
                continue;
            }
        }

        return response()->json(['data' => $results]);
    }

    // ─────────────────────────────────────────────
    // Helper: cek status API
    // ─────────────────────────────────────────────
    private function cekStatusApi(): bool
    {
        try {
            $response = Http::timeout(3)->get("{$this->apiUrl}/");
            return $response->successful();
        } catch (\Exception $e) {
            return false;
        }
    }

    // ─────────────────────────────────────────────
    // Helper: ambil info model dari API
    // ─────────────────────────────────────────────
    private function getModelInfo(): ?array
    {
        try {
            $response = Http::timeout(5)->get("{$this->apiUrl}/model-info");
            return $response->successful() ? $response->json() : null;
        } catch (\Exception $e) {
            return null;
        }
    }

    // ─────────────────────────────────────────────
    // Helper: daftar hari besar
    // ─────────────────────────────────────────────
    private function daftarHariBesar(): array
    {
        return [
            'Idul Fitri', 'Idul Adha', 'Natal', 'Tahun Baru',
            'Kemerdekaan', 'Lebaran', 'Nyepi', 'Waisak', 'Imlek',
        ];
    }
}

// namespace App\Http\Controllers;

// use Illuminate\Http\Request;

// class PrediksiController extends Controller
// {
//     //
// }
