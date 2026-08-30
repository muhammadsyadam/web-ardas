<?php

namespace App\Http\Controllers\User;

use Inertia\Inertia;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard');
    }

    public function detail($slug)
    {
        $ayam = [
            'ayam-kampung' => [
                'nama' => 'Ayam Kampung',
                'gambar_hidup' => '/assets/ayam-kampung.png',
                'gambar_daging' => '/assets/ayam-kampung-daging.jpeg',
                'harga' => [
                    'A' => 56000,
                    'B' => 54000,
                    'C' => 49000,
                ]
            ],
            'ayam-merah' => [
                'nama' => 'Ayam Merah',
                'gambar_hidup' => '/assets/ayam-merah.png',
                'gambar_daging' => '/assets/ayam-merah-daging.jpeg',
                'harga' => [
                    'A' => 75000,
                    'B' => 60000,
                    'C' => 50000,
                ]
            ],
            'ayam-pejantan' => [
                'nama' => 'Ayam Pejantan',
                'gambar_hidup' => '/assets/ayam-kalasan.jpg',
                'gambar_daging' => '/assets/ayam-kalasan-daging.jpeg',
                'harga' => [
                    'A' => 50000,
                    'B' => 45000,
                    'C' => 40000,
                ]
            ],
            'ayam-broiler' => [
                'nama' => 'Ayam Broiler',
                'gambar_hidup' => '/assets/ayam-broiler.png',
                'gambar_daging' => '/assets/ayam-broiler-daging.jpeg',
                'harga' => [
                    'A' => 55000,
                    'B' => 45000,
                    'C' => 35000,
                ]
            ],
        ];

        abort_if(!isset($ayam[$slug]), 404);

        return Inertia::render('Ayam/Detail', [
            'ayam' => array_merge(
                $ayam[$slug],
                ['slug' => $slug]
            ),
        ]);
    }
}


// class UserController extends Controller
// {
//     public function index() {
//         return Inertia::render('Dashboard');
//     }

//     public function detail($slug)
//     {
//         $ayam = [
//             'ayam-kampung' => [
//                 'nama' => 'Ayam Kampung',
//                 'gambar_hidup' => '/assets/ayam-kampung.png',
//                 'gambar_daging' => '/assets/ayam-kampung-daging.jpeg',
//                 'harga' => [
//                     'A' => 56000,
//                     'B' => 54000,
//                     'C' => 49000,
//                 ]
//             ],
//             'ayam-merah' => [
//                 'nama' => 'Ayam Merah',
//                 'gambar_hidup' => '/assets/ayam-merah.png',
//                 'gambar_daging' => '/assets/ayam-merah-daging.jpeg',
//                 'harga' => [
//                     'A' => 75000,
//                     'B' => 60000,
//                     'C' => 50000,
//                 ]
//             ],
//             'ayam-pejantan' => [
//                 'nama' => 'Ayam Pejantan',
//                 'gambar_hidup' => '/assets/ayam-kalasan.jpg',
//                 'gambar_daging' => '/assets/ayam-kalasan-daging.jpeg',
//                 'harga' => [
//                     'A' => 50000,
//                     'B' => 45000,
//                     'C' => 40000,
//                 ]
//             ],
//             'ayam-broiler' => [
//                 'nama' => 'Ayam Broiler',
//                 'gambar_hidup' => '/assets/ayam-broiler.png',
//                 'gambar_daging' => '/assets/ayam-broiler-daging.jpeg',
//                 'harga' => [
//                     'A' => 55000,
//                     'B' => 45000,
//                     'C' => 35000,
//                 ]
//             ],
//         ];

//         abort_if(!isset($ayam[$slug]), 404);

//         return Inertia::render('Ayam/Detail', [
//             'ayam' => $ayam[$slug],
//         ]);
//     }
// }


