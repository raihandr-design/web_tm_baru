<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\StudyProgramProfileController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/study-program-profiles', [StudyProgramProfileController::class, 'index']);

Route::get('/study-program-profiles/{id}', [StudyProgramProfileController::class, 'show']);
