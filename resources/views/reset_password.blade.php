<!DOCTYPE html>
<html lang="fr">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>ALVE-XXX | Nouveau mot de passe</title>

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Orbitron:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<link rel="stylesheet" href="{{ asset('css/reset_password.css') }}">
</head>

<body>

<canvas id="bgCanvas"></canvas>
<div class="gradient-overlay"></div>

<div class="login-wrapper">

<div class="login-card">

<div class="login-header" style="position: relative;">

<a href="{{ route('login') }}" class="back-link">
    <i class="fas fa-arrow-left"></i>
    <span>Annuler</span>
</a>

<div class="logo">
<i class="fas fa-microchip"></i>
<span>ALVE-<span>XXX</span></span>
</div>

</div>

<div class="login-body">

<div class="welcome-text">
<h1>Nouveau mot de passe</h1>
<p>Choisissez un mot de passe sécurisé</p>
</div>

<form method="POST" action="{{ route('password.store') }}" class="login-form">
@csrf

<input type="hidden" name="token" value="{{ $request->route('token') }}">

<div class="input-group">
<div class="input-icon">
<i class="fas fa-envelope"></i>
</div>
<input type="email" name="email" value="{{ old('email', $request->email) }}" required autofocus placeholder="Adresse email">
</div>
@error('email')
<div style="color: #ff4d4d; font-size: 0.85em; margin-top: -10px; margin-bottom: 10px;">{{ $message }}</div>
@enderror

<div class="input-group">
<div class="input-icon">
<i class="fas fa-lock"></i>
</div>
<input type="password" name="password" required placeholder="Nouveau mot de passe">

<button type="button" class="toggle-password">
<i class="fas fa-eye"></i>
</button>

</div>
@error('password')
<div style="color: #ff4d4d; font-size: 0.85em; margin-top: -10px; margin-bottom: 10px;">{{ $message }}</div>
@enderror

<div class="input-group">
<div class="input-icon">
<i class="fas fa-lock"></i>
</div>
<input type="password" name="password_confirmation" required placeholder="Confirmer le mot de passe">

<button type="button" class="toggle-password">
<i class="fas fa-eye"></i>
</button>

</div>

<button type="submit" class="btn-login">
<i class="fas fa-check-circle"></i>
RÉINITIALISER
</button>

</form>

</div>
</div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const toggleButtons = document.querySelectorAll('.toggle-password');
        toggleButtons.forEach(button => {
            button.addEventListener('click', function() {
                const input = this.parentElement.querySelector('input');
                const icon = this.querySelector('i');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });
        });
    });
</script>
</body>
</html>
