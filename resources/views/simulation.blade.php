<x-app-layout>
    <x-slot name="header">
        <div class="flex items-center gap-4">
            <a href="/" class="text-gray-600 hover:text-black transition flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200" title="Retour à l'accueil">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </a>
            <h2 class="font-bold text-xl text-black leading-tight">
                {{ __('Simulateur 3D ALVE-XXX') }}
            </h2>
        </div>
    </x-slot>

    <!-- Background Gradient for Premium Feel (Restored Dark Mode) -->
    <div class="py-12 bg-gradient-to-br from-gray-900 via-slate-800 to-black min-h-screen">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            
            <!-- Glassmorphism Wrapper -->
            <div class="bg-white/5 backdrop-blur-lg border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl relative">
                
                <!-- Toolbar Header inside the simulation card -->
                <div class="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-black/20">
                    <div class="flex items-center space-x-3">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div class="w-3 h-3 rounded-full bg-green-500"></div>
                        <span class="ml-4 text-gray-300 font-mono text-sm tracking-wider font-bold">ROBOT_ARM_ENGINE_V2</span>
                    </div>
                    
                    <div class="flex items-center space-x-2">
                        <!-- Zoom Buttons -->
                        <div class="flex border border-white/20 rounded-lg overflow-hidden shadow-sm mr-4">
                            <button onclick="window.zoomRobot(-1)" class="px-3 py-1 bg-white/10 hover:bg-white/20 text-white font-bold border-r border-white/20" title="Zoom Arrière">
                                ➖
                            </button>
                            <button onclick="window.zoomRobot(1)" class="px-3 py-1 bg-white/10 hover:bg-white/20 text-white font-bold" title="Zoom Avant">
                                ➕
                            </button>
                        </div>

                        <!-- Fullscreen Button -->
                        <button id="fullscreenBtn" class="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all duration-300 border border-yellow-500 text-sm flex items-center gap-2 shadow-lg shadow-yellow-500/30">
                            <svg class="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path></svg>
                            Plein Écran
                        </button>
                        <button id="exitFullscreenBtn" style="display: none;" class="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-white rounded-lg transition-all duration-300 border border-red-500/30 font-mono text-sm flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            Quitter Plein Écran
                        </button>
                    </div>
                </div>

                <!-- 3D Container Area -->
                <div class="relative bg-transparent" style="height: 75vh;" id="simulationWrapper">
                    
                    <!-- Container for 3D Simulation -->
                    <div id="container" class="w-full h-full bg-[#111111]"></div>

                    <!-- Bottom Controls (Faza Louta) -->
                    <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur border border-white/20 shadow-lg px-6 py-3 rounded-full z-50">
                        <button onclick="window.panRobot(-1, 0)" class="text-gray-300 hover:text-white font-bold px-2" title="Gauche">◀</button>
                        <button onclick="window.panRobot(0, 1)" class="text-gray-300 hover:text-white font-bold px-2" title="Haut">▲</button>
                        <button onclick="window.panRobot(0, -1)" class="text-gray-300 hover:text-white font-bold px-2" title="Bas">▼</button>
                        <button onclick="window.panRobot(1, 0)" class="text-gray-300 hover:text-white font-bold px-2" title="Droite">▶</button>
                        <div class="w-px h-6 bg-white/20 mx-2"></div>
                        <button onclick="window.resetCamera()" class="text-gray-300 hover:text-white font-bold flex items-center gap-2 text-sm" title="Recentrer la caméra">
                            Recentrer
                        </button>
                    </div>

                    <!-- Save Position Button (Overlay) -->
                    <div class="absolute bottom-6 right-6 z-50">
                        <button id="savePositionDbBtn" class="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50 flex items-center gap-2 overflow-hidden">
                            <div class="absolute inset-0 w-full h-full bg-white/20 blur-md group-hover:opacity-100 opacity-0 transition-opacity duration-300"></div>
                            <svg class="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
                            <span class="relative z-10">Sauvegarder Position</span>
                        </button>
                    </div>

                </div>
            </div>
            
            <!-- Instructions/Footer text -->
            <div class="mt-6 text-center text-gray-400 font-mono text-sm">
                Utilisez le clic gauche pour bouger la caméra • Sélectionnez un axe dans le menu pour le pivoter • Utilisez la molette de la souris pour faire défiler la page web
            </div>

        </div>
    </div>

    <!-- Simulation Assets -->
    <link rel="stylesheet" href="/bras.css">
    
    <!-- Custom Scrollbar Style -->
    <style>
        html {
            overflow-y: scroll !important; /* Forces the scrollbar to appear on the entire page */
        }
        ::-webkit-scrollbar {
            width: 14px;
        }
        ::-webkit-scrollbar-track {
            background: #1e293b; /* dark slate */
        }
        ::-webkit-scrollbar-thumb {
            background: #9ca3af; /* gray */
            border-radius: 10px;
            border: 3px solid #1e293b;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #6b7280;
        }
    </style>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/STLLoader.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
    
    <!-- Token for API Calls -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <script src="/bras.js"></script>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            // --- FULLSCREEN LOGIC ---
            const fullscreenBtn = document.getElementById('fullscreenBtn');
            const exitFullscreenBtn = document.getElementById('exitFullscreenBtn');
            const simWrapper = document.getElementById('simulationWrapper');
            // Mettre container au lieu du simWrapper pour être sûr de n'avoir QUE le bras 3D sans les bordures Laravel
            const container3D = document.getElementById('container'); 

            fullscreenBtn.addEventListener('click', () => {
                if (!document.fullscreenElement) {
                    // On demande le fullscreen sur tout le wrapper (qui contient le canvas et les boutons overlay)
                    simWrapper.requestFullscreen().catch(err => {
                        alert(`Erreur: Impossible de passer en plein écran (${err.message})`);
                    });
                }
            });

            exitFullscreenBtn.addEventListener('click', () => {
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                }
            });

            document.addEventListener('fullscreenchange', () => {
                if (document.fullscreenElement) {
                    fullscreenBtn.style.display = 'none';
                    exitFullscreenBtn.style.display = 'flex';
                } else {
                    fullscreenBtn.style.display = 'flex';
                    exitFullscreenBtn.style.display = 'none';
                }
                setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
            });

            // --- SAVE POSITION LOGIC ---
            const saveBtn = document.getElementById('savePositionDbBtn');
            if(saveBtn) {
                saveBtn.addEventListener('click', async () => {
                    if(!window.guiData) {
                        alert("Données du robot non disponibles.");
                        return;
                    }

                    const positionName = prompt("Nommez cette position :", "Position " + new Date().toLocaleTimeString());
                    if(!positionName) return;

                    const token = document.querySelector('meta[name="csrf-token"]').content;

                    const originalText = saveBtn.innerHTML;
                    saveBtn.innerHTML = '<span class="relative z-10">Sauvegarde...</span>';
                    saveBtn.disabled = true;

                    try {
                        const response = await fetch('/api/positions', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': token,
                                'Accept': 'application/json'
                            },
                            body: JSON.stringify({
                                name: positionName,
                                link_1: window.guiData.link_1,
                                link_2: window.guiData.link_2,
                                link_3: window.guiData.link_3,
                                link_4: window.guiData.link_4
                            })
                        });

                        const data = await response.json();
                        if(data.success) {
                            alert("Position sauvegardée avec succès ! Vous pouvez la voir dans votre Dashboard.");
                        } else {
                            alert("Erreur lors de la sauvegarde.");
                        }
                    } catch (err) {
                        console.error(err);
                        alert("Erreur réseau.");
                    } finally {
                        saveBtn.innerHTML = originalText;
                        saveBtn.disabled = false;
                    }
                });
            }
        });
    </script>
</x-app-layout>



