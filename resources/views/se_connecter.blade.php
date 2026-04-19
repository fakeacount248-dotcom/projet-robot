<!DOCTYPE html>
<html lang="fr">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>ALVE-XXX | Connexion</title>

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Orbitron:wght@400;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet"
href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<link rel="stylesheet" href="{{ asset('css/se_connecter.css') }}">
</head>

<body>

<canvas id="bgCanvas"></canvas>
<div class="gradient-overlay"></div>

<div class="login-wrapper">

<div class="login-card">

<div class="login-header">

<div class="logo">
<i class="fas fa-microchip"></i>
<span>ALVE-<span>XXX</span></span>
</div>

</div>

<div class="login-body">

<div class="welcome-text">
<h1>Connexion</h1>
<p>Accédez à votre compte</p>
</div>

<form method="POST" action="{{ route('login') }}" class="login-form">
@csrf

<div class="input-group">
<div class="input-icon">
<i class="fas fa-envelope"></i>
</div>
<input type="email" name="email" value="{{ old('email') }}" required autofocus placeholder="Adresse email">
</div>
@error('email')
<div style="color: #ff4d4d; font-size: 0.85em; margin-top: -10px; margin-bottom: 10px;">{{ $message }}</div>
@enderror

<div class="input-group">
<div class="input-icon">
<i class="fas fa-lock"></i>
</div>
<input type="password" name="password" required placeholder="Mot de passe">

<button type="button" class="toggle-password">
<i class="fas fa-eye"></i>
</button>

</div>
@error('password')
<div style="color: #ff4d4d; font-size: 0.85em; margin-top: -10px; margin-bottom: 10px;">{{ $message }}</div>
@enderror

<button type="submit" class="btn-login">
<i class="fas fa-arrow-right-to-bracket"></i>
SE CONNECTER
</button>

<a href="{{ route('password.request') }}" class="forgot-password-bottom">
Mot de passe oublié ?
</a>

<div class="remember-section">

<div class="divider-line"></div>

<label class="checkbox-container">

<input type="checkbox" name="remember">
<span class="checkmark"></span>

<span class="checkbox-text">
Se souvenir de moi
</span>

</label>

</div>

</form>

<div class="divider">

<div class="divider-line"></div>
<span>OU</span>
<div class="divider-line"></div>

</div>

<div class="social-login">

<a href="#" class="social-btn">
<i class="fab fa-google"></i>
<span>Google</span>
</a>

<a href="#" class="social-btn">
<i class="fab fa-github"></i>
<span>GitHub</span>
</a>

<a href="#" class="social-btn">
<i class="fab fa-microsoft"></i>
<span>Microsoft</span>
</a>

</div>

<div class="signup-footer">

Pas encore de compte ?

<a href="{{ route('register') }}">Créer un compte</a>

</div>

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