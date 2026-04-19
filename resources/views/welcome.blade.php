<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>ALVE-XXX | Bras Robotique Intelligent</title>
    <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}">
    <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;400;500;600;700;800&family=Orbitron:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="{{ asset('web.css') }}">

    <script type="importmap">
    {
        "imports": {
            "three": "https://unpkg.com/three@0.128.0/build/three.module.js",
            "three/addons/": "https://unpkg.com/three@0.128.0/examples/jsm/"
        }
    }
    </script>
</head>
<body>
    <div id="robot-background"></div>

    <div class="bg-animation"></div>
    <div id="particlesContainer" class="particles"></div>

    <div id="loadingOverlay" class="loading-overlay">
        <div class="loading-spinner"></div>
        <div class="loading-text">Chargement du robot 3D...</div>
    </div>

    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <div class="logo">
                <img src="{{ asset('logo.png') }}" alt="ALVE ROBOT" class="logo-img">
                <span>ALVE</span><span>_ROBOT</span>
            </div>

            <div class="nav-links" id="navLinks">
                <a href="#home" class="active">Accueil</a>
                <a href="#features">Fonctionnalités</a>
                <a href="#architecture">Architecture</a>
                <a href="#workflow">Workflow</a>
                <a href="#specs">Spécifications</a>
                <a href="#applications">Applications</a>
                <a href="#technologies">Technologies</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact</a>
                @auth
                    <a href="{{ route('dashboard') }}" style="color: #ffaa44;"><i class="fas fa-user-circle"></i> Dashboard</a>
                @else
                    <a href="{{ route('login') }}" style="color: #ffaa44;"><i class="fas fa-sign-in-alt"></i> Connexion</a>
                @endauth
            </div>

            <div class="nav-toggle" id="navToggle">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    </nav>

    <div class="container">
        <section id="home" class="hero">
            <div class="hero-content">
                <div class="badge">
                    <img src="{{ asset('logo.png') }}" alt="logo" class="badge-logo">
                    <span>NOUVELLE GÉNÉRATION 2026</span>
                    <i class="fas fa-bolt"></i>
                </div>

                <h1>Bras Robotique<br><span>ALVE-ROBOT</span></h1>

                <p>
                    Solution robotique industrielle de pointe. Précision micrométrique,
                    intelligence artificielle embarquée et contrôle intuitif en temps réel.
                </p>

                <div class="stats">
                    <div class="stat">
                        <div class="stat-number">6</div>
                        <div class="stat-label">Axes</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">±0.01</div>
                        <div class="stat-label">mm précision</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">5kg</div>
                        <div class="stat-label">Charge</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">850mm</div>
                        <div class="stat-label">Portée</div>
                    </div>
                </div>

                <div class="buttons">
                    <button class="btn-primary" onclick="window.location.href='{{ route('simulation') }}'">
                        <i class="fas fa-play-circle"></i> Simulation 3D
                    </button>
                    <button class="btn-secondary" id="resetViewBtn">
                        <i class="fas fa-sync-alt"></i> Réinitialiser
                    </button>
                </div>
            </div>
        </section>

        <section id="features" class="features">
            <h2 class="section-title">Fonctionnalités avancées</h2>
            <p class="section-subtitle">Une technologie conçue pour l'excellence industrielle</p>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-brain"></i></div>
                    <h3>IA Embarquée</h3>
                    <p>Algorithmes prédictifs pour optimiser les trajectoires et anticiper les mouvements.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-chart-line"></i></div>
                    <h3>Télémétrie HD</h3>
                    <p>Capteurs haute fréquence avec analyse vibratoire en temps réel.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-shield-alt"></i></div>
                    <h3>Sécurité renforcée</h3>
                    <p>Détection de collision et arrêt d'urgence intelligent.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-cloud-upload-alt"></i></div>
                    <h3>Cloud IoT</h3>
                    <p>Surveillance à distance et mises à jour OTA sécurisées.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-hand-peace"></i></div>
                    <h3>Contrôle intuitif</h3>
                    <p>Interface tactile ou programmation par apprentissage.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon"><i class="fas fa-microchip"></i></div>
                    <h3>Edge Computing</h3>
                    <p>Traitement local ultra-rapide pour une latence minimale.</p>
                </div>
            </div>
        </section>

        <section id="architecture" class="architecture-section">
            <h2 class="section-title">Architecture du système</h2>
            <p class="section-subtitle">Une chaîne complète entre interface, simulation et commande embarquée</p>

            <div class="architecture-grid">
                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-desktop"></i></div>
                    <h3>Interface Web</h3>
                    <p>Page de présentation du projet et accès au simulateur 3D.</p>
                </div>

                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-cube"></i></div>
                    <h3>Simulation 3D</h3>
                    <p>Visualisation temps réel du bras robotique avec Three.js et modèles STL pour une représentation réaliste.</p>
                </div>

                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-microchip"></i></div>
                    <h3>Arduino / ESP32</h3>
                    <p>Carte de commande responsable de l’exécution des angles, du pilotage des actionneurs et de la logique embarquée.</p>
                </div>

                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-cogs"></i></div>
                    <h3>Servomoteurs</h3>
                    <p>Chaque axe est commandé par un moteur dédié pour garantir précision, répétabilité et contrôle du mouvement.</p>
                </div>

                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-wifi"></i></div>
                    <h3>Communication</h3>
                    <p>Les angles et ordres peuvent être transmis entre le simulateur, l’IA et le système embarqué.</p>
                </div>

                <div class="arch-card">
                    <div class="arch-icon"><i class="fas fa-shield-alt"></i></div>
                    <h3>Sécurité</h3>
                    <p>Des limites angulaires, un arrêt logique et une surveillance intelligente évitent les positions dangereuses.</p>
                </div>
            </div>
        </section>

        <section id="workflow" class="workflow-section">
            <h2 class="section-title">Fonctionnement du système</h2>
            <p class="section-subtitle">Du geste utilisateur jusqu’au mouvement du robot</p>

            <div class="workflow-steps">
                <div class="workflow-step">
                    <div class="step-number">01</div>
                    <h3>Commande utilisateur</h3>
                    <p>L’utilisateur lance le simulateur et interagit avec le bras robotique.</p>
                </div>

                <div class="workflow-step">
                    <div class="step-number">02</div>
                    <h3>Traitement logiciel</h3>
                    <p>Les angles sont traités par la simulation et analysés par le module IA.</p>
                </div>

                <div class="workflow-step">
                    <div class="step-number">03</div>
                    <h3>Simulation 3D</h3>
                    <p>Le bras virtuel reproduit instantanément les mouvements pour offrir une visualisation dynamique.</p>
                </div>

                <div class="workflow-step">
                    <div class="step-number">04</div>
                    <h3>Commande embarquée</h3>
                    <p>Les valeurs peuvent ensuite être envoyées vers une carte de contrôle pour piloter le bras réel.</p>
                </div>
            </div>
        </section>

        <section id="specs" class="specs">
            <h2 class="section-title">Spécifications techniques</h2>
            <p class="section-subtitle">Performances de classe mondiale</p>

            <div class="specs-grid">
                <div class="spec-item"><div class="spec-value">6</div><div class="spec-label">Degrés de liberté</div></div>
                <div class="spec-item"><div class="spec-value">±0.01mm</div><div class="spec-label">Répétabilité</div></div>
                <div class="spec-item"><div class="spec-value">180°/s</div><div class="spec-label">Vitesse angulaire</div></div>
                <div class="spec-item"><div class="spec-value">5kg</div><div class="spec-label">Charge utile</div></div>
                <div class="spec-item"><div class="spec-value">850mm</div><div class="spec-label">Portée max</div></div>
                <div class="spec-item"><div class="spec-value">IP67</div><div class="spec-label">Protection</div></div>
                <div class="spec-item"><div class="spec-value">24/7</div><div class="spec-label">Fonctionnement</div></div>
                <div class="spec-item"><div class="spec-value">-20°C à 50°C</div><div class="spec-label">Température</div></div>
            </div>
        </section>

        <section id="applications" class="applications">
            <h2 class="section-title">Domaines d'application</h2>
            <p class="section-subtitle">Polyvalent, robuste, adapté à tous les secteurs</p>

            <div class="apps-grid">
                <div class="app-card"><i class="fas fa-industry"></i><h4>Industrie 4.0</h4><p>Lignes d'assemblage automatisées</p></div>
                <div class="app-card"><i class="fas fa-microscope"></i><h4>Médical</h4><p>Chirurgie assistée, laboratoires</p></div>
                <div class="app-card"><i class="fas fa-boxes"></i><h4>Logistique</h4><p>Pick & place, palettisation</p></div>
                <div class="app-card"><i class="fas fa-graduation-cap"></i><h4>Recherche</h4><p>Laboratoires universitaires, R&D</p></div>
            </div>
        </section>

        <section id="technologies" class="technologies-section">
            <h2 class="section-title">Technologies utilisées</h2>
            <p class="section-subtitle">Des outils modernes pour la robotique et la visualisation intelligente</p>

            <div class="tech-grid">
                <div class="tech-badge">HTML5</div>
                <div class="tech-badge">CSS3</div>
                <div class="tech-badge">JavaScript</div>
                <div class="tech-badge">Three.js</div>
                <div class="tech-badge">STL Loader</div>
                <div class="tech-badge">Arduino / ESP32</div>
                <div class="tech-badge">Capteurs</div>
                <div class="tech-badge">Robotique industrielle</div>
            </div>
        </section>

        <section id="faq" class="faq-section">
            <h2 class="section-title">Questions fréquentes</h2>
            <p class="section-subtitle">Les réponses essentielles sur le bras robotique</p>

            <div class="faq-grid">
                <div class="faq-card">
                    <h3>Combien d’axes possède le robot ?</h3>
                    <p>Le système est présenté avec plusieurs axes articulés permettant des mouvements précis et flexibles.</p>
                </div>

                <div class="faq-card">
                    <h3>Comment contrôler le robot ?</h3>
                    <p>Le contrôle détaillé et l’IA sont exécutés dans le simulateur principal lié à bras.js.</p>
                </div>

                <div class="faq-card">
                    <h3>La simulation 3D est-elle liée au système réel ?</h3>
                    <p>Oui, la simulation peut représenter le comportement du bras réel et servir d’interface de test et de supervision.</p>
                </div>

                <div class="faq-card">
                    <h3>Quel est l’intérêt principal du projet ?</h3>
                    <p>Améliorer la précision, l’automatisation, la sécurité et l’analyse du comportement du robot en temps réel.</p>
                </div>
            </div>
        </section>

        <section id="contact" class="contact">
            <h2 class="section-title">Équipe de développement</h2>
            <p class="section-subtitle">Une équipe passionnée à votre écoute</p>

            <div class="contact-grid">
                <a href="mailto:majdoubamal64@gmail.com" class="contact-card">
                    <i class="fas fa-envelope"></i>
                    <h4>Amal Majdoub</h4>
                    <p style="font-size:0.8rem; color:#888">majdoubamal64@gmail.com</p>
                </a>

                <a href="mailto:ons.sakka2004@gmail.com" class="contact-card">
                    <i class="fas fa-envelope"></i>
                    <h4>Ons Sakka</h4>
                    <p style="font-size:0.8rem; color:#888">ons.sakka2004@gmail.com</p>
                </a>
            </div>
        </section>

        <footer class="footer">
            <p><i class="far fa-copyright"></i> 2026 ALVE-XXX Robotics — Tous droits réservés</p>
        </footer>
    </div>

    <script type="module" src="{{ asset('web.js') }}"></script>
</body>
</html>
