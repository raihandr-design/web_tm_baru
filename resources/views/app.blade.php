<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'S1 Teknik Perminyakan TAU') }}</title>

        <!-- Favicon / Logo di Tab & Address/Search Bar Browser -->
        <link rel="icon" type="image/jpeg" href="{{ asset('images/images.jpg') }}">
        <link rel="shortcut icon" type="image/jpeg" href="{{ asset('images/images.jpg') }}">
        <link rel="apple-touch-icon" href="{{ asset('images/images.jpg') }}">

        @viteReactRefresh
        @vite(['resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>