<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\StudentOrganizationController;
use App\Http\Controllers\Admin\LaboratoryController;
use App\Http\Controllers\Admin\LecturerController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\Admin\ProfileContentController;
use App\Http\Controllers\Admin\AlumniController;
use App\Http\Controllers\Admin\OrganizationStructureController;
use App\Http\Controllers\Admin\ProdiProfileController;
use App\Http\Controllers\Admin\GalleryController;
use App\Http\Controllers\Admin\KurikulumController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SliderController;
use App\Http\Controllers\HistoryController;
use Inertia\Inertia;
use App\Models\Laboratory;
use App\Models\Lecturer;
use App\Models\News;
use App\Models\ProdiProfile;
use App\Models\OrganizationStructure;
use App\Models\Alumni;
use App\Models\CurriculumCourse;
use App\Models\Slider;


Route::get('/', function () {
    $sliders = collect();

    if (Schema::hasTable('sliders')) {
        $query = Slider::query();

        if (Schema::hasColumn('sliders', 'is_active')) {
            $query->where('is_active', true);
        }

        if (Schema::hasColumn('sliders', 'sort_order')) {
            $query->orderBy('sort_order');
        } elseif (Schema::hasColumn('sliders', 'order')) {
            $query->orderBy('order');
        }

        $sliders = $query->orderBy('id')->get();
    }

    return Inertia::render('Welcome', [
        'sliders' => $sliders,
        'profile' => Schema::hasTable('prodi_profiles') ? ProdiProfile::first() : null,
        'latestNews' => Schema::hasTable('news') ? News::latest()->take(3)->get() : [],
        'laboratories' => Schema::hasTable('laboratories') ? Laboratory::take(3)->get() : [],
        'lecturers' => Schema::hasTable('lecturers') ? Lecturer::take(4)->get() : [],
        'alumniList' => Schema::hasTable('alumnis') ? Alumni::take(4)->get() : [],
    ]);
})->name('home');

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('dashboard', DashboardController::class)->name('dashboard');
    });


// Blokir akses publik ke halaman /register (alihkan ke /login)
Route::match(['get', 'post'], '/register', function () {
    return redirect('/login');
});
Route::get('/', function () {
    return Inertia::render('welcome', [
        'profile' => ProdiProfile::first(),
        'latestNews' => News::orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(3)
            ->get(),
        'laboratories' => Laboratory::orderBy('id')
            ->limit(3)
            ->get(),
        'lecturers' => Lecturer::orderBy('order')
            ->orderBy('id')
            ->limit(4)
            ->get(),
        'alumniList' => Alumni::orderBy('order')
            ->orderByDesc('graduation_year')
            ->orderBy('id')
            ->limit(4)
            ->get(),
        'sliders' => Slider::where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->limit(3)
            ->get(),
    ]);
})->name('home');
// 1. Route Daftar Semua Berita
Route::get('/berita', function () {
    return Inertia::render('news/index', [
        'newsList' => News::latest()->get(),
    ]);
})->name('news.index');

// 2. Route Baca Detail Berita berdasarkan Slug
Route::get('/berita/{slug}', function (string $slug) {
    $news = News::where('slug', $slug)->firstOrFail();
    $relatedNews = News::where('id', '!=', $news->id)
        ->latest()
        ->take(3)
        ->get();

    return Inertia::render('news/show', [
        'news' => $news,
        'relatedNews' => $relatedNews,
    ]);
})->name('news.show');

Route::get('/profil', function () {
    return Inertia::render('profile/index', [
        'profile' => ProdiProfile::first(),
        'structures' => OrganizationStructure::orderBy('order')->orderBy('id')->get(),
        'lecturers' => Lecturer::orderBy('order')->orderBy('id')->get(),
        'alumni' => Alumni::orderBy('order')->orderBy('id')->get(),
    ]);
})->name('profile.index');

Route::get('/profil/{lecturer}', function (Lecturer $lecturer) {
    $otherLecturers = Lecturer::where('id', '!=', $lecturer->id)
        ->orderBy('order')
        ->orderBy('id')
        ->take(4)
        ->get();

    return Inertia::render('profile/show', [
        'lecturer' => $lecturer,
        'otherLecturers' => $otherLecturers,
    ]);
})->name('profile.show');

Route::get('/visi-misi', function () {
    return Inertia::render('visi-misi/index', [
        'profile' => ProdiProfile::first(),
        'structures' => OrganizationStructure::orderBy('order')->orderBy('id')->get(),
    ]);
})->name('visi-misi.index');

Route::get('/himpunan', function () {
    return Inertia::render('hmtm/index');
})->name('hmtm.index');

Route::get('/profil', function () {
    return Inertia::render('profile/index', [
        'profile' => ProdiProfile::first(),
        'structures' => OrganizationStructure::orderBy('order')->orderBy('id')->get(),
        'lecturers' => Lecturer::orderBy('order')->orderBy('id')->get(),
    ]);
})->name('profile.index');

Route::get('/alumni', function () {
    return Inertia::render('alumni/index', [
        'alumniList' => Alumni::orderBy('order')
            ->orderByDesc('graduation_year')
            ->orderBy('id')
            ->get(),
    ]);
})->name('alumni.index');
Route::get('/laboratorium', function () {
    return Inertia::render('laboratories/index', [
        'laboratories' => Laboratory::orderBy('id')->get(),
    ]);
})->name('laboratories.index');

Route::get('/laboratorium/{slug}', function (string $slug) {
    $laboratory = Laboratory::where('slug', $slug)->firstOrFail();
    $otherLaboratories = Laboratory::where('id', '!=', $laboratory->id)
        ->orderBy('id')
        ->get();

    return Inertia::render('laboratories/show', [
        'laboratory' => $laboratory,
        'otherLaboratories' => $otherLaboratories,
    ]);
})->name('laboratories.show');

Route::get('/himpunan', function () {
    return Inertia::render('hmtm/index');
})->name('hmtm.index');

Route::get('/organisasi', [StudentOrganizationController::class, 'publicIndex'])->name('organisasi.index');
Route::get('/organisasi/{organization}', [StudentOrganizationController::class, 'publicShow'])->name('organisasi.show');

Route::get('/sejarah', [HistoryController::class, 'index'])->name('sejarah.index');


Route::get('/alumni', function () {
    $alumni = Alumni::orderByDesc('graduation_year')
        ->orderBy('name')
        ->get();

    return Inertia::render('alumni/index', [
        'alumniList' => $alumni,
        'alumni' => $alumni,
    ]);
})->name('alumni.public');
Route::get('/berita', function () {
    return Inertia::render('news/index', [
        'newsList' => News::orderByDesc('published_at')->orderByDesc('id')->get(),
    ]);
})->name('news.index');

Route::get('/berita/{slug}', function (string $slug) {
    $news = News::where('slug', $slug)->firstOrFail();
    $relatedNews = News::where('id', '!=', $news->id)
        ->orderByDesc('published_at')
        ->limit(3)
        ->get();

    return Inertia::render('news/show', [
        'news' => $news,
        'relatedNews' => $relatedNews,
    ]);
})->name('news.show');

Route::get('/kurikulum', function () {
    return Inertia::render('curriculum/index', [
        'courses' => CurriculumCourse::orderBy('semester')
            ->orderBy('code')
            ->get(),
    ]);
})->name('curriculum.public');

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [LoginController::class, 'login'])->name('login.store');
});

Route::post('/logout', [LoginController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {


Route::get('/dashboard', function () {
        $countIfExists = fn (string $table) => Schema::hasTable($table) ? \DB::table($table)->count() : 0;

        return Inertia::render('Admin/Dashboard/Index', [
            'stats' => [
                'news' => $countIfExists('news'),
                'laboratories' => $countIfExists('laboratories'),
                'alumni' => $countIfExists('alumnis'),
                'histories' => $countIfExists('histories'),
                'sliders' => $countIfExists('sliders'),
                'organizations' => $countIfExists('student_organizations'),
            ],
        ]);
    })->name('dashboard');

    // 1. Profil, Visi & Misi, Struktur Organisasi, Alumni
    Route::get('/profil', [ProfileContentController::class, 'index'])->name('profile.index');
    Route::get('/profil/umum', [ProfileContentController::class, 'index'])->defaults('tab', 'visi-misi');
    Route::get('/profil/struktur', [ProfileContentController::class, 'index'])->defaults('tab', 'struktur');
    //Route::get('/profil/alumni', [ProfileContentController::class, 'index'])->defaults('tab', 'alumni');
    Route::get('/profil-akademik', [ProfileController::class, 'index'])->name('academic.profile');

     Route::put('/profil/umum', [ProfileContentController::class, 'updateProfile'])->name('profile.update');
    Route::post('/profil/struktur', [ProfileContentController::class, 'storeStructure'])->name('profile.structure.store');
    Route::delete('/profil/struktur/{structure}', [ProfileContentController::class, 'destroyStructure'])->name('profile.structure.destroy');
    Route::post('/profil/alumni', [ProfileContentController::class, 'storeAlumni'])->name('profile.alumni.store');
    Route::delete('/profil/alumni/{alumni}', [ProfileContentController::class, 'destroyAlumni'])->name('profile.alumni.destroy');

    // 2. Berita & Agenda
    Route::get('/berita', [NewsController::class, 'index'])->name('news.index');
    Route::post('/berita', [NewsController::class, 'store'])->name('news.store');
    Route::put('/berita/{news}', [NewsController::class, 'update'])->name('news.update');
    Route::delete('/berita/{news}', [NewsController::class, 'destroy'])->name('news.destroy');

    // 3. Dosen & Pengajar
    Route::get('/dosen', [LecturerController::class, 'index'])->name('lecturers.index');
    Route::post('/dosen', [LecturerController::class, 'store'])->name('lecturers.store');
    Route::put('/dosen/{lecturer}', [LecturerController::class, 'update'])->name('lecturers.update');
    Route::delete('/dosen/{lecturer}', [LecturerController::class, 'destroy'])->name('lecturers.destroy');

    // 4. Laboratorium
    Route::get('/laboratorium', [LaboratoryController::class, 'index'])->name('laboratories.index');
    Route::post('/laboratorium', [LaboratoryController::class, 'store'])->name('laboratories.store');
    Route::put('/laboratorium/{laboratory}', [LaboratoryController::class, 'update'])->name('laboratories.update');
    Route::delete('/laboratorium/{laboratory}', [LaboratoryController::class, 'destroy'])->name('laboratories.destroy');

    // 5. Kurikulum & Mata Kuliah
  Route::get('/kurikulum', [CourseController::class, 'index'])->name('curriculum.index');
    Route::post('/kurikulum', [CourseController::class, 'store'])->name('curriculum.store');
    Route::put('/kurikulum/{course}', [CourseController::class, 'update'])->name('curriculum.update');
    Route::delete('/kurikulum/{course}', [CourseController::class, 'destroy'])->name('curriculum.destroy');

    //6. user 
    Route::get('/user', [UserController::class, 'index'])->name('users.index');
    Route::post('/user', [UserController::class, 'store'])->name('users.store');
    Route::put('/user/{user}', [UserController::class, 'update'])->name('users.update');
    Route::delete('/user/{user}', [UserController::class, 'destroy'])->name('users.destroy');

   Route::get('/sliders', [SliderController::class, 'index'])->name('sliders.index');
    Route::redirect('/slider', '/admin/sliders');
    Route::post('/sliders', [SliderController::class, 'store'])->name('sliders.store');
    Route::post('/sliders/{slider}', [SliderController::class, 'update'])->name('sliders.update');
    Route::delete('/sliders/{slider}', [SliderController::class, 'destroy'])->name('sliders.destroy');


Route::get('/organisasi', [StudentOrganizationController::class, 'index'])->name('organisasi.index');
    Route::post('/organisasi', [StudentOrganizationController::class, 'store'])->name('organisasi.store');
    Route::post('/organisasi/{organization}', [StudentOrganizationController::class, 'update'])->name('organisasi.update');
    Route::delete('/organisasi/{organization}', [StudentOrganizationController::class, 'destroy'])->name('organisasi.destroy');

    Route::get('/sejarah', [HistoryController::class, 'adminIndex'])->name('sejarah.index');
    Route::post('/sejarah', [HistoryController::class, 'store'])->name('sejarah.store');
    Route::post('/sejarah/{history}', [HistoryController::class, 'update'])->name('sejarah.update');
    Route::delete('/sejarah/{history}', [HistoryController::class, 'destroy'])->name('sejarah.destroy');

});

   // Route::prefix('admin')->group(function () {
  //  Route::get('/academic', [AdminAcademicController::class, 'index'])->name('admin.academic');

   // Route::post('/lecturers', [AdminAcademicController::class, 'storeLecturer']);
   // Route::post('/alumni', [AdminAcademicController::class, 'storeAlumni']);
  //  Route::post('/laboratories', [AdminAcademicController::class, 'storeLaboratory']);
   // Route::post('/news', [AdminAcademicController::class, 'storeNews']);

  //  Route::delete('/lecturers/{lecturer}', [AdminAcademicController::class, 'destroyLecturer']);
  //  Route::delete('/alumni/{alumni}', [AdminAcademicController::class, 'destroyAlumni']);
  //  Route::delete('/laboratories/{laboratory}', [AdminAcademicController::class, 'destroyLaboratory']);
  //  Route::delete('/news/{news}', [AdminAcademicController::class, 'destroyNews']);


  


//Route::post('/galleries/{type}/{id}', [GalleryController::class, 'store'])->name('galleries.store');
//Route::patch('/galleries/{gallery}/cover', [GalleryController::class, 'setCover'])->name('galleries.cover');
//Route::delete('/galleries/{gallery}', [GalleryController::class, 'destroy'])->name('galleries.destroy');

    


if (file_exists(__DIR__.'/settings.php')) {
    require __DIR__.'/settings.php';
}
if (file_exists(__DIR__.'/auth.php')) {
    require __DIR__.'/auth.php';
}
