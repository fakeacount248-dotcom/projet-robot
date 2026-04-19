import { initRobotBackground } from './brasBG.js';
import { analyzeRobotAngles, getRobotDashboardData } from './ai.js';

const robotApp = initRobotBackground('robot-background', {
    interactive: false,
    transparent: true,
    showGrid: false,
    autoRotate: true,
    autoRotateSpeed: 0.5,
    cameraPosition: { x: 30, y: 24, z: 52 },
    target: { x: 0, y: 12, z: 0 }
});

/* ===== Navbar ===== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('show'));
    });
}

if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
        this.classList.add('active');

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ===== Reset caméra ===== */
const resetBtn = document.getElementById('resetViewBtn');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (robotApp && typeof robotApp.resetView === 'function') {
            robotApp.resetView();
        }
    });
}

/* ===== Loading ===== */
window.addEventListener('load', () => {
    const loading = document.getElementById('loadingOverlay');
    if (loading) {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }
});

/* ===== Animation apparition sections ===== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(
    '.feature-card, .spec-item, .app-card, .contact-card, .arch-card, .workflow-step, .faq-card, .tech-badge'
).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

/* ===== Contrôle robot ===== */
const jointConfigs = [
    { id: 'joint1', valueId: 'joint1Value', name: 'link_1' },
    { id: 'joint2', valueId: 'joint2Value', name: 'link_2' },
    { id: 'joint3', valueId: 'joint3Value', name: 'link_3' },
    { id: 'joint4', valueId: 'joint4Value', name: 'link_4' }
];

let savedPositions = [];
let autoModeActive = false;
let autoAnimationFrame = null;
let autoTime = 0;

function setModeText(text) {
    const modeEl = document.getElementById("robotMode");
    if (modeEl) modeEl.textContent = text;
}

function updateJointUI(jointName, angle) {
    const uiMap = {
        link_1: 'joint1',
        link_2: 'joint2',
        link_3: 'joint3',
        link_4: 'joint4'
    };

    const sliderId = uiMap[jointName];
    if (!sliderId) return;

    const slider = document.getElementById(sliderId);
    const value = document.getElementById(`${sliderId}Value`);

    if (slider) slider.value = angle;
    if (value) value.textContent = `${Math.round(angle)}°`;
}

jointConfigs.forEach(joint => {
    const slider = document.getElementById(joint.id);
    const value = document.getElementById(joint.valueId);

    if (slider && value) {
        slider.addEventListener('input', () => {
            stopAutoMode();
            value.textContent = `${slider.value}°`;

            if (window.robot && typeof window.robot.setJointAngle === 'function') {
                window.robot.setJointAngle(joint.name, parseFloat(slider.value));
            }

            setModeText("Manuel");
        });
    }
});

/* ===== Reset axes ===== */
const resetRobotBtn = document.getElementById('resetRobotBtn');
if (resetRobotBtn) {
    resetRobotBtn.addEventListener('click', () => {
        stopAutoMode();

        jointConfigs.forEach(joint => {
            const slider = document.getElementById(joint.id);
            const value = document.getElementById(joint.valueId);

            if (slider) slider.value = 0;
            if (value) value.textContent = '0°';
        });

        if (window.robot && typeof window.robot.resetAll === 'function') {
            window.robot.resetAll();
        }

        setModeText("Manuel");
    });
}

/* ===== Lancer animation ===== */
const playSequenceBtn = document.getElementById('playSequenceBtn');
if (playSequenceBtn) {
    playSequenceBtn.addEventListener('click', async () => {
        stopAutoMode();

        if (!window.robot || typeof window.robot.setJointAngle !== 'function') return;

        setModeText("Séquence");

        const sequence = [
            { joint: 'link_1', angle: 30 },
            { joint: 'link_2', angle: -20 },
            { joint: 'link_3', angle: 40 },
            { joint: 'link_4', angle: 25 },
            { joint: 'link_1', angle: -15 },
            { joint: 'link_2', angle: 35 },
            { joint: 'link_3', angle: -10 },
            { joint: 'link_4', angle: 0 }
        ];

        for (const step of sequence) {
            window.robot.setJointAngle(step.joint, step.angle);
            updateJointUI(step.joint, step.angle);
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        setModeText("Manuel");
    });
}

/* ===== Mode auto ===== */
const autoModeBtn = document.getElementById('autoModeBtn');

function startAutoMode() {
    if (!window.robot || typeof window.robot.setJointAngle !== 'function') return;

    autoModeActive = true;
    setModeText("Automatique");

    if (autoModeBtn) {
        autoModeBtn.innerHTML = `<i class="fas fa-pause"></i> Stop auto`;
    }

    function autoStep() {
        if (!autoModeActive || !window.robot || typeof window.robot.setJointAngle !== 'function') return;

        autoTime += 0.05;

        const a1 = Math.sin(autoTime) * 30;
        const a2 = Math.cos(autoTime * 0.8) * 20;
        const a3 = Math.sin(autoTime * 1.2) * 40;
        const a4 = Math.cos(autoTime) * 25;

        window.robot.setJointAngle("link_1", a1);
        window.robot.setJointAngle("link_2", a2);
        window.robot.setJointAngle("link_3", a3);
        window.robot.setJointAngle("link_4", a4);

        updateJointUI("link_1", a1);
        updateJointUI("link_2", a2);
        updateJointUI("link_3", a3);
        updateJointUI("link_4", a4);

        autoAnimationFrame = requestAnimationFrame(autoStep);
    }

    autoStep();
}

function stopAutoMode() {
    autoModeActive = false;

    if (autoAnimationFrame) {
        cancelAnimationFrame(autoAnimationFrame);
        autoAnimationFrame = null;
    }

    if (autoModeBtn) {
        autoModeBtn.innerHTML = `<i class="fas fa-robot"></i> Mode auto`;
    }
}

if (autoModeBtn) {
    autoModeBtn.addEventListener('click', () => {
        if (autoModeActive) {
            stopAutoMode();
            setModeText("Manuel");
        } else {
            startAutoMode();
        }
    });
}

/* ===== Save position ===== */
function refreshSavedPositionsList() {
    const list = document.getElementById("savedPositionsList");
    if (!list) return;

    list.innerHTML = "";

    if (savedPositions.length === 0) {
        list.innerHTML = "<li>Aucune position sauvegardée</li>";
        return;
    }

    savedPositions.forEach((pos, index) => {
        const li = document.createElement("li");
        li.textContent =
            `Position ${index + 1} : ` +
            `A1=${Math.round(pos.link_1 || 0)}°, ` +
            `A2=${Math.round(pos.link_2 || 0)}°, ` +
            `A3=${Math.round(pos.link_3 || 0)}°, ` +
            `A4=${Math.round(pos.link_4 || 0)}°`;
        list.appendChild(li);
    });
}

const savePositionBtn = document.getElementById("savePositionBtn");
if (savePositionBtn) {
    savePositionBtn.addEventListener("click", () => {
        if (!window.robot || typeof window.robot.getAngles !== 'function') return;

        const angles = window.robot.getAngles();

        savedPositions.push({
            link_1: angles.link_1 || 0,
            link_2: angles.link_2 || 0,
            link_3: angles.link_3 || 0,
            link_4: angles.link_4 || 0
        });

        refreshSavedPositionsList();
    });
}

refreshSavedPositionsList();

/* ===== IA + Dashboard ===== */
function updateAIAndDashboard() {
    if (!window.robot || typeof window.robot.getAngles !== 'function') return;

    const angles = window.robot.getAngles();

    const aiResult = analyzeRobotAngles(angles);
    const dashboardData = getRobotDashboardData(angles);

    const tempEl = document.getElementById("tempValue");
    const powerEl = document.getElementById("powerValue");
    const statusEl = document.getElementById("robotStatus");
    const safetyEl = document.getElementById("safetyStatus");
    const aiEl = document.getElementById("ai-status");

    if (tempEl) tempEl.textContent = `${dashboardData.temperature}°C`;
    if (powerEl) powerEl.textContent = `${dashboardData.power}W`;
    if (statusEl) statusEl.textContent = dashboardData.status;
    if (safetyEl) safetyEl.textContent = aiResult.safety;
    if (aiEl) aiEl.textContent = aiResult.message;
}

/* ===== Mise à jour globale ===== */
setInterval(() => {
    updateAIAndDashboard();
}, 500);

console.log('✅ web.js chargé avec fond 3D + contrôle robot + sécurité automatique + save position');