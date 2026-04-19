<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>ALVE-XXX | Mot de passe oublié</title>

<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=Orbitron:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">

<link rel="stylesheet" href="{{ asset('css/oublier.css') }}">

<body>

<canvas id="bgCanvas"></canvas>
<div class="gradient-overlay"></div>

<div class="forgot-container">

    <div class="forgot-card">

        <div class="card-header">

            <a href="{{ route('login') }}" class="back-link">                <i class="fas fa-arrow-left"></i>
                <span>Retour</span>
            </a>

            <div class="logo">
                <i class="fas fa-microchip"></i>
                <span>ALVE-<span>XXX</span></span>
            </div>

            

        </div>

        <div class="card-body">

            <div class="welcome-section">
                <div class="icon-lock">
                    <i class="fas fa-unlock-alt"></i>
                </div>
            <div class="status-badge">
                <i class="fas fa-key"></i>
                <span>RÉCUPÉRATION</span>
            </div>
                <h1>Mot de passe oublié ?</h1>
                <p>Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>
            </div>

            <form method="POST" action="{{ route('password.email') }}" id="forgotForm" class="forgot-form">
                @csrf

                <div class="input-group">
                    <div class="input-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <input type="email" id="email" name="email" value="{{ old('email') }}" placeholder="Adresse email" required autofocus autocomplete="email">
                </div>

                @if (session('status'))
                <div id="successMsg" class="success-message" style="display: flex;">
                    <i class="fas fa-check-circle"></i>
                    <span>{{ session('status') }}</span>
                </div>
                @endif

                @error('email')
                <div id="errorMsg" class="error-message" style="display: flex;">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>{{ $message }}</span>
                </div>
                @enderror

                <button type="submit" class="btn-reset">
                    <i class="fas fa-paper-plane"></i>
                    <span>ENVOYER LE LIEN</span>
                </button>

            </form>

            <div class="divider">
                <span class="divider-line"></span>
                <span class="divider-text">OU</span>
                <span class="divider-line"></span>
            </div>

            <div class="help-section">
                <p>Vous vous souvenez de votre mot de passe ?</p>
                <a href="{{ route('login') }}" class="login-link">                    <i class="fas fa-sign-in-alt"></i>
                    Se connecter
                </a>
            </div>

        </div>
    </div>
</div>


</body>
</html>