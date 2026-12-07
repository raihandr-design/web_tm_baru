<?php

namespace App\Http\Controllers;

use App\Models\Alumni;
use App\Models\Laboratory;
use App\Models\News;
use App\Models\Slider;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Welcome', [
            'sliders' => Slider::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),

            'alumni' => Alumni::latest()
                ->take(6)
                ->get(),

            'laboratories' => Laboratory::orderBy('id')
                ->take(6)
                ->get(),

            'news' => News::latest()
                ->take(3)
                ->get(),
        ]);
    }
}