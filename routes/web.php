<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/simulation', function () {
    return view('simulation');
})->middleware(['auth', 'verified'])->name('simulation');

use App\Models\Order;
use App\Models\Feedback;
use Illuminate\Http\Request;

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/buy', function (Request $request) {
        Order::create([
            'user_id' => auth()->id(),
            'quantity' => 1
        ]);
        return back()->with('success', 'Achat réussi ! Merci pour votre confiance.');
    })->name('buy');

    Route::post('/feedback', function (Request $request) {
        $request->validate(['rating' => 'required|integer|min:1|max:5', 'comment' => 'nullable|string']);
        Feedback::create([
            'user_id' => auth()->id(),
            'rating' => $request->rating,
            'comment' => $request->comment
        ]);
        return back()->with('success', 'Merci pour votre avis !');
    })->name('feedback');

    // Robot Positions Routes
    Route::post('/api/positions', function (Request $request) {
        $data = $request->validate([
            'name' => 'nullable|string',
            'link_1' => 'required|numeric',
            'link_2' => 'required|numeric',
            'link_3' => 'required|numeric',
            'link_4' => 'required|numeric',
        ]);
        $data['user_id'] = auth()->id();
        $position = App\Models\RobotPosition::create($data);
        return response()->json(['success' => true, 'position' => $position]);
    });

    Route::get('/api/positions', function () {
        return response()->json(auth()->user()->robotPositions ?? []);
    });

    Route::delete('/api/positions/{id}', function ($id) {
        $position = App\Models\RobotPosition::where('id', $id)->where('user_id', auth()->id())->firstOrFail();
        $position->delete();
        return response()->json(['success' => true]);
    });
});

require __DIR__.'/auth.php';
