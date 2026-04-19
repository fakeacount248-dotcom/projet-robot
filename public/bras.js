// ============================================
// SCENE
window.guiData = { link_1: 0, link_2: 0, link_3: 0, link_4: 0 };
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);
scene.fog = new THREE.FogExp2(0x111111, 0.002);

// ============================================
// CAMERA
// ============================================
const container = document.getElementById("container");
const width = container.clientWidth || window.innerWidth;
const height = container.clientHeight || window.innerHeight;

const camera = new THREE.PerspectiveCamera(
    45,
    width / height,
    0.1,
    1000
);
camera.position.set(40, 30, 60);
camera.lookAt(0, 15, 0);

// ============================================
// RENDERER
// ============================================
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// ============================================
// CONTROLS
// ============================================
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate    = false;
controls.enableZoom    = false;
controls.zoomSpeed     = 1.2;
controls.rotateSpeed   = 1.0;
controls.target.set(0, 15, 0);

// ============================================
// LIGHTS
// ============================================
scene.add(new THREE.AmbientLight(0x404040, 0.6));

const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
mainLight.position.set(30, 50, 20);
mainLight.castShadow = true;
mainLight.shadow.mapSize.width  = 1024;
mainLight.shadow.mapSize.height = 1024;
mainLight.shadow.camera.near   = 0.5;
mainLight.shadow.camera.far    = 100;
mainLight.shadow.camera.left   = -30;
mainLight.shadow.camera.right  =  30;
mainLight.shadow.camera.top    =  30;
mainLight.shadow.camera.bottom = -30;
scene.add(mainLight);

const fillLight = new THREE.PointLight(0x4466cc, 0.3);
fillLight.position.set(0, -10, 0);
scene.add(fillLight);

const rimLight = new THREE.PointLight(0xffaa66, 0.5);
rimLight.position.set(-20, 30, -30);
scene.add(rimLight);

const helperLight = new THREE.PointLight(0x88aaff, 0.4);
helperLight.position.set(10, 20, 15);
scene.add(helperLight);

// ============================================
// GRID & HELPERS
// ============================================
const gridHelper = new THREE.GridHelper(120, 30, 0x88aaff, 0x335588);
gridHelper.position.y = -0.5;
scene.add(gridHelper);

const axesHelper = new THREE.AxesHelper(25);
axesHelper.material.transparent = true;
axesHelper.material.opacity     = 0.2;
scene.add(axesHelper);

// ============================================
// LOADER & SCALE
// ============================================
const loader = new THREE.STLLoader();
const SCALE  = 100;

// ============================================
// COLORS
// ============================================
const files = [
    { name: "base_link", color: 0x8899aa },
    { name: "link_1",    color: 0x7a8c9e },
    { name: "link_2",    color: 0xffaa44 },
    { name: "link_3",    color: 0x7a8c9e },
    { name: "link_4",    color: 0xffaa44 },
    { name: "link_5",    color: 0x6a7c8e },
    { name: "link_6",    color: 0xffaa44 },
    { name: "servo",     color: 0xcc8844 },
    { name: "r_grip",    color: 0xaa8866 },
    { name: "l_grip",    color: 0xaa8866 },
    { name: "grip_l1",   color: 0x996633 },
    { name: "grip_l2",   color: 0x996633 },
    { name: "r_EE",      color: 0xdd9955 },
    { name: "l_EE",      color: 0xdd9955 }
];

function getColor(name) {
    const f = files.find(e => e.name === name);
    return f ? f.color : 0x888888;
}

// ============================================
// CONFIG
// ============================================
const config = [
    { name: "base_link", parent: null,       pos: [0,      0,      0    ], axis: null,     jointName: null,                limits: null        },
    { name: "link_1",    parent: "base_link", pos: [0.002,  0.03,   0.001], axis: [0,1,0],  jointName: "Joint 1 (Base)",    limits: [-150, 150] },
    { name: "link_2",    parent: "link_1",    pos: [0,      0.06,   0.02 ], axis: [-1,0,0], jointName: "Joint 2 (Shoulder)",limits: [-90,  90]  },
    { name: "link_3",    parent: "link_2",    pos: [-0.02,  0.12,   0    ], axis: [1,0,0],  jointName: "Joint 3 (Elbow)",   limits: [-120, 90]  },
    { name: "link_4",    parent: "link_3",    pos: [0.027,  0.044,  0.02 ], axis: [0,0,1],  jointName: "Joint 4 (Wrist 1)", limits: [-150, 150] },
    { name: "link_5",    parent: "link_4",    pos: [-0.03,  0.004,  0.15 ], axis: [1,0,0],  jointName: "Joint 5 (Wrist 2)", limits: [-90,  90]  },
    { name: "link_6",    parent: "link_5",    pos: [0.03,  -0.004, -0.15 ], axis: [0,0,-1], jointName: "Joint 6 (Wrist 3)", limits: [-150, 150] },
    { name: "servo",     parent: "link_6",    pos: [0.001,  0.048,  0.22 ], axis: [0,-1,0], jointName: "Servo Rotation",    limits: [-45,  45]  },
    { name: "r_grip",    parent: "servo",     pos: [0.013, -0.04,  -0.01 ], axis: [0,0,1],  jointName: "Right Grip",        limits: [0,    30]  },
    { name: "l_grip",    parent: "servo",     pos: [-0.013,-0.04,  -0.01 ], axis: [0,0,-1], jointName: "Left Grip",         limits: [-30,  0]   },
    { name: "grip_l1",   parent: "servo",     pos: [0.0001,-0.04,   0.02 ], axis: [0,1,0],  jointName: "Grip Link 1",       limits: [-20,  20]  },
    { name: "grip_l2",   parent: "servo",     pos: [-0.0001,-0.04,  0.02 ], axis: [0,1,0],  jointName: "Grip Link 2",       limits: [-20,  20]  },
    { name: "r_EE",      parent: "r_grip",    pos: [0.012,  0,      0.02 ], axis: [0,1,0],  jointName: "Right End Effector",limits: [-15,  15]  },
    { name: "l_EE",      parent: "l_grip",    pos: [-0.012, 0,      0.02 ], axis: [0,1,0],  jointName: "Left End Effector", limits: [-15,  15]  }
];

// ============================================
// STORAGE
// ============================================
const parts = {};
let loaded = 0;
let currentAngles = {};
let currentGizmo = null;
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// ============================================
// CLEAR ALL GIZMOS
// ============================================
function clearAllGizmos() {

    scene.traverse((obj) => {

        if (
            obj.type === "ArrowHelper" ||
            obj.type === "Line" ||
            obj.name === "rotation_gizmo"
        ) {
            if (obj.parent) {
                obj.parent.remove(obj);
            }
        }

    });

    currentGizmo = null;
}

// ============================================
// LOAD STL
// ============================================
config.forEach(c => {
    const path = `/alve-xxx-robot-arm-urdf-main/meshes/${c.name}.STL`;

    loader.load(
        path,
        (geo) => {
            const mat  = new THREE.MeshStandardMaterial({
                color: getColor(c.name), roughness: 0.4, metalness: 0.6, emissive: 0x000000
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.castShadow    = true;
            mesh.receiveShadow = true;

            if (c.name === "base_link") mesh.rotation.x = -Math.PI / 2;
            if (c.name === "servo") {
                mesh.rotation.y = Math.PI / 2;
                mesh.rotation.z = -Math.PI / 2;
                mesh.rotation.x = -Math.PI / 2;
            }
            if (c.name === "r_grip" || c.name === "l_grip") {
                mesh.rotation.x = 0.2;
                mesh.rotation.z = 0.1;
            }
            if (c.name === "r_EE" || c.name === "l_EE") mesh.rotation.x = 0.1;

            const pivot = new THREE.Group();
            pivot.position.set(c.pos[0]*SCALE, c.pos[1]*SCALE, c.pos[2]*SCALE);
            mesh.scale.set(SCALE, SCALE, SCALE);
            pivot.add(mesh);

            parts[c.name] = { group: pivot, axis: c.axis, jointName: c.jointName, limits: c.limits, currentAngle: 0 };
            currentAngles[c.name] = 0;
            loaded++;
            console.log(`✅ Chargé: ${c.name}`);
            if (loaded === config.length) buildRobot();
        },
        undefined,
        (error) => {
            console.warn(`❌ STL manquant: ${c.name} - ${path}`);
            const geo  = new THREE.BoxGeometry(3, 3, 3);
            const mat  = new THREE.MeshStandardMaterial({ color: 0xff6666, transparent: true, opacity: 0.7 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.castShadow = true;

            const pivot = new THREE.Group();
            pivot.position.set(c.pos[0]*SCALE, c.pos[1]*SCALE, c.pos[2]*SCALE);
            mesh.scale.set(SCALE*0.3, SCALE*0.3, SCALE*0.3);
            pivot.add(mesh);

            parts[c.name] = { group: pivot, axis: c.axis, jointName: c.jointName, limits: c.limits, currentAngle: 0 };
            currentAngles[c.name] = 0;
            loaded++;
            if (loaded === config.length) buildRobot();
        }
    );
});

// ============================================
// HELPER : icônes macOS
// ============================================
function createWinButtons(onClose, onMin, onZoom) {
    const wrap = document.createElement("div");
    Object.assign(wrap.style, {
        display:    "flex",
        gap:        "6px",
        alignItems: "center"
    });

    const defs = [
        { color: "#ff5f57", border: "#e0443e", hover: "✕", textColor: "#800000", cb: onClose },
        { color: "#febc2e", border: "#d4a017", hover: "−", textColor: "#805500", cb: onMin   },
        { color: "#28c840", border: "#1aab2f", hover: "+", textColor: "#005500", cb: onZoom  }
    ];

    defs.forEach(d => {
        const dot = document.createElement("span");
        Object.assign(dot.style, {
            width:          "12px",
            height:         "12px",
            borderRadius:   "50%",
            background:     d.color,
            border:         `1px solid ${d.border}`,
            cursor:         "pointer",
            display:        "inline-flex",
            alignItems:     "center",
            justifyContent: "center",
            fontSize:       "8px",
            color:          d.textColor,
            fontWeight:     "bold",
            userSelect:     "none"
        });
        dot.onmouseenter = () => { dot.innerText = d.hover; };
        dot.onmouseleave = () => { dot.innerText = "";      };
        dot.onclick = d.cb;
        wrap.appendChild(dot);
    });

    return wrap;
}

// ============================================
// HELPER : bouton réouverture
// ============================================
function createReopenBtn(label, targetEl, position) {
    const btn = document.createElement("div");
    btn.innerText = label;
    Object.assign(btn.style, {
        position:     "absolute",
        background:   "rgba(20,20,30,0.92)",
        color:        "#ffaa44",
        border:       "1px solid #ffaa44",
        borderRadius: "8px",
        padding:      "6px 12px",
        fontFamily:   "monospace",
        fontSize:     "11px",
        cursor:       "pointer",
        zIndex:       "3000",
        display:      "none",
        userSelect:   "none",
        transition:   "background 0.2s"
    });

    Object.assign(btn.style, position);

    btn.onmouseenter = () => { btn.style.background = "rgba(255,170,68,0.3)"; };
    btn.onmouseleave = () => { btn.style.background = "rgba(20,20,30,0.92)";  };

    btn.onclick = () => {
        targetEl.style.display = "block";
        btn.style.display      = "none";
    };

    document.getElementById("simulationWrapper").appendChild(btn);
    return btn;
}

// ============================================
// GIZMO CREATOR
// ============================================
function createRotationGizmo(axis) {
    const group = new THREE.Group();
    group.name = "rotation_gizmo";

    const offset = 18; // ⬅️ Hna t't7akkem fil bo3d (nba3douh 18 units mel ajnab)
    const radius = 6;  // Kober el daira el khadhra [cite: 195]

    // --- JDID: Nba3dou el gizmo 3al pièce mel ajnab ---
    if (Math.abs(axis[1]) === 1) { 
        // Rotation Y (vertical): nba3douh horizontalement 3al X
        group.position.set(offset, 0, 0); 
    } else {
        // Rotation X wala Z: nba3douh l'fou9 3al Y
        group.position.set(0, offset, 0);
    }

    // --- Sahm el a7mar (Axis) ---
    const axisDir = new THREE.Vector3(...axis).normalize(); 
    const arrow = new THREE.ArrowHelper(axisDir, new THREE.Vector3(0,0,0), 7, 0xff0000, 1.8, 0.9);
    group.add(arrow);

    // --- Arc el akhdar ---
    const segments = 40; 
    const points = [];
    for (let i = 0; i <= segments; i++) {
        const theta = (-Math.PI / 2) + (i / segments) * Math.PI; 
        if (Math.abs(axis[0]) === 1) points.push(new THREE.Vector3(0, Math.cos(theta)*radius, Math.sin(theta)*radius)); 
        else if (Math.abs(axis[1]) === 1) points.push(new THREE.Vector3(Math.cos(theta)*radius, 0, Math.sin(theta)*radius)); 
        else points.push(new THREE.Vector3(Math.cos(theta)*radius, Math.sin(theta)*radius, 0)); 
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points); 
    const arc = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x00ff00, linewidth: 2 })); 
    group.add(arc);

    // --- Sahm sghir fil Arc ---
    const lastPoint = points[points.length - 1]; 
    const prevPoint = points[points.length - 2]; 
    const dir = new THREE.Vector3().subVectors(lastPoint, prevPoint).normalize(); 
    const arcArrow = new THREE.ArrowHelper(dir, lastPoint, 2.5, 0x00ff00, 1.2, 0.6); 
    group.add(arcArrow);

    return group;
}

// ============================================
// BUILD ROBOT
// ============================================
function buildRobot() {
    config.forEach(c => {
        if (c.parent && parts[c.parent]) parts[c.parent].group.add(parts[c.name].group);
        else if (!c.parent) scene.add(parts[c.name].group);
    });

    createUI();
    console.log("🤖 Robot built successfully!");

    let activeJoint      = null;
    let mouseStartX      = 0;
    let mouseStartY      = 0;
    let isDraggingActive = false;

    // ============================================
    // SELECT PANEL
    // ============================================
    const selectPanel = document.createElement("div");
    Object.assign(selectPanel.style, {
        position:     "absolute",
        top:          "20px",
        right:        "20px",
        background:   "rgba(20,20,30,0.92)",
        color:        "#eee",
        padding:      "12px 16px",
        borderRadius: "10px",
        fontFamily:   "monospace",
        fontSize:     "12px",
        border:       "1px solid #ffaa44",
        zIndex:       "2000",
        minWidth:     "180px"
    });

    const spHeader = document.createElement("div");
    Object.assign(spHeader.style, {
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        marginBottom:   "8px",
        borderBottom:   "1px solid #ffaa44",
        paddingBottom:  "4px"
    });

    const spTitle = document.createElement("span");
    spTitle.innerText        = "🎮 SÉLECTIONNER JOINT";
    spTitle.style.color      = "#ffaa44";
    spTitle.style.fontWeight = "bold";
    spTitle.style.fontSize   = "13px";

    const spContent = document.createElement("div");
    spContent.id = "sp-content";

    document.getElementById("simulationWrapper").appendChild(selectPanel);

    const reopenSelect = createReopenBtn(
        "🎮 JOINT SELECT",
        selectPanel,
        { top: "20px", right: "20px" }
    );

    const spWinBtns = createWinButtons(
        () => {
            selectPanel.style.display  = "none";
            reopenSelect.style.display = "block";
        },
        () => {
            spContent.style.display = spContent.style.display === "none" ? "block" : "none";
        },
        () => {
            selectPanel.style.minWidth = selectPanel.style.minWidth === "280px" ? "180px" : "280px";
        }
    );

    spHeader.appendChild(spWinBtns);
    spHeader.appendChild(spTitle);
    selectPanel.appendChild(spHeader);
    selectPanel.appendChild(spContent);

    spContent.innerHTML = `
        <div id="joint-buttons"></div>
        <button id="deselect-btn" style="
            display:block;width:100%;margin-top:8px;margin-bottom:4px;
            padding:5px 8px;background:rgba(255,60,60,0.2);color:#ff6666;
            border:1px solid rgba(255,60,60,0.4);border-radius:5px;
            cursor:pointer;font-family:monospace;font-size:11px;text-align:center;">
            ❌ DÉSÉLECTIONNER JOINT
        </button>
        <div style="margin-top:6px;font-size:10px;opacity:0.6">
            1. Cliquer un bouton<br>
            2. Glisser la souris sur le canvas
        </div>
        <div id="active-joint-display"
             style="margin-top:8px;color:#ffaa44;font-weight:bold;min-height:16px;white-space:pre">
        </div>
    `;

    const btnContainer  = spContent.querySelector("#joint-buttons");
    const activeDisplay = spContent.querySelector("#active-joint-display");

    // ============================================
    // DESELECT JOINT — VERSION FINALE CORRIGÉE
    // ============================================
    function deselectJoint() {
    if (activeJoint && parts[activeJoint]) {
        parts[activeJoint].group.traverse(child => {
            if (child.isMesh) {
                child.material.emissive.set(0x000000); 
                child.material.emissiveIntensity = 0; 
            }
        });
    }

    if (currentGizmo) {
        // Na77iw el gizmo mel blassa win houwa mawjoud (Scene wala Group)
        if (currentGizmo.parent) currentGizmo.parent.remove(currentGizmo); 
        currentGizmo = null; 
    }

    activeJoint = null; 
    renderer.domElement.style.cursor = "default"; 
}
    function selectJointLogic(jointName) {
    const c = config.find(item => item.name === jointName);
    if (!c || !c.axis) return;

    activeJoint = jointName;

    // 1. Gizmo Creation
    const gizmo = createRotationGizmo(c.axis);
    scene.add(gizmo);
    
    // N7ottou el Gizmo fil blassa mta3 el 9it3a
    const worldPos = parts[jointName].group.getWorldPosition(new THREE.Vector3());
    gizmo.position.add(worldPos);
    currentGizmo = gizmo;

    // 2. Emissive (Tcha3el el 9it3a)
    parts[jointName].group.traverse(child => {
        if (child.isMesh) {
            child.material.emissive.set(0xffaa00);
            child.material.emissiveIntensity = 0.5;
        }
    });

    // 3. Sync mel Bouton UI
    const btn = document.getElementById(`btn_joint_${jointName}`);
    if (btn) {
        btn.style.background = "rgba(255,170,68,0.5)";
        btn.style.border = "1px solid #ffaa44";
    }
}
    spContent.querySelector("#deselect-btn").onclick = () => deselectJoint();

    config.forEach(c => {
        if (!c.axis || c.name === "r_grip" || c.name === "l_grip") return;

        const btn = document.createElement("button");
        btn.id        = `btn_joint_${c.name}`;
        btn.innerText = c.jointName || c.name;

        Object.assign(btn.style, {
            display:      "block",
            width:        "100%",
            marginBottom: "4px",
            padding:      "5px 8px",
            background:   "rgba(255,170,68,0.15)",
            color:        "#eee",
            border:       "1px solid rgba(255,170,68,0.3)",
            borderRadius: "5px",
            cursor:       "pointer",
            fontFamily:   "monospace",
            fontSize:     "11px",
            textAlign:    "left"
        });

        btn.onclick = () => {
    if (activeJoint === c.name) { 
        deselectJoint(); 
        return; 
    }

    deselectJoint(); // Nna7iw ay selection okhra
    activeJoint = c.name;

    // Na3mlou el Gizmo wil Emissive kima m'sta3nsin
    const gizmo = createRotationGizmo(c.axis);
    // Nzidu el gizmo fi west el group mta3 el joint bech ydour m3ah
    parts[c.name].group.add(gizmo); 
    gizmo.position.set(0, 0, 0); // Khallih fi centre el pivot
    currentGizmo = gizmo;
    scene.add(gizmo);
    gizmo.position.copy(parts[c.name].group.getWorldPosition(new THREE.Vector3()));
    currentGizmo = gizmo;

    parts[c.name].group.traverse(child => {
        if (child.isMesh) {
            child.material.emissive.set(0xffaa00);
            child.material.emissiveIntensity = 0.5;
        }
    });

    btn.style.background = "rgba(255,170,68,0.5)";
    btn.style.border = "1px solid #ffaa44";
    activeDisplay.innerText = `✅ ${c.jointName || c.name}: Selected`;
    renderer.domElement.style.cursor = "grab";
};

        btnContainer.appendChild(btn);
    });

renderer.domElement.addEventListener("pointerdown", (e) => {
    if (e.target !== renderer.domElement) return;

    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const meshMap = getMeshMap();
    const intersects = raycaster.intersectObjects(Array.from(meshMap.keys()), false);

    if (intersects.length > 0) {
        const hitName = meshMap.get(intersects[0].object);
        if (activeJoint !== hitName) {
            deselectJoint();
            selectJointLogic(hitName); // Nasta3mlou el fonction ejjdida
        }
        isDraggingActive = true;
        mouseStartX = e.clientX;
        mouseStartY = e.clientY;
        controls.enabled = false;
        renderer.domElement.style.cursor = "grabbing";
    }
}, { capture: true, passive: false });

    window.addEventListener("pointermove", (e) => {
    if (!isDraggingActive || !activeJoint) return;

    const dx = e.clientX - mouseStartX;
    const dy = e.clientY - mouseStartY;
    mouseStartX = e.clientX;
    mouseStartY = e.clientY;

    const part = parts[activeJoint];
    if (!part || !part.axis) return; // Ken ma 3and'hach axis (kima base_link) ma tat-7arrekch

    // --- EL SOLUTION EL UNIVERSAL ---
    // Nasta3mlou dx (mouse horizontal) bech n'uploadiw el angle
    let sensitivity = 0.4;
    let newAngle = (part.currentAngle || 0) + dx * sensitivity;

    // N'appliquiw el rotation 7asb el axis mta3 el 9it3a (X, Y, wala Z)
    rotateJoint(activeJoint, newAngle);

    // Update el display mta3 el angle
    if (activeDisplay) {
        activeDisplay.innerText = `✅ ${part.jointName || activeJoint}: ${Math.round(newAngle+90)}°`;
    }
});
    window.addEventListener("pointerup", () => {
        if (!isDraggingActive) return;
        isDraggingActive    = false;
        controls.enabled    = true;
        controls.enablePan  = true;
        controls.enableZoom = true;
        renderer.domElement.style.cursor = activeJoint ? "grab" : "default";
        console.log("🖱 DRAG END");
    });

    // ---- TOOLTIP HOVER ----
    const hoverTooltip = document.createElement("div");
    Object.assign(hoverTooltip.style, {
        position:     "absolute",
        background:   "rgba(20,20,30,0.92)",
        color:        "#ffaa44",
        border:       "1px solid #ffaa44",
        borderRadius: "6px",
        padding:      "4px 10px",
        fontFamily:   "monospace",
        fontSize:     "11px",
        pointerEvents:"none",
        zIndex:       "5000",
        display:      "none",
        userSelect:   "none"
    });
    document.getElementById("simulationWrapper").appendChild(hoverTooltip);

    function getMeshMap() {
        const map = new Map();
        config.forEach(c => {
            if (!parts[c.name]) return;
            parts[c.name].group.traverse(child => {
                if (child.isMesh) map.set(child, c.name);
            });
        });
        return map;
    }

    const raycaster = new THREE.Raycaster();
    const mouse     = new THREE.Vector2();

    renderer.domElement.addEventListener("mousemove", (e) => {
        if (isDraggingActive) {
            hoverTooltip.style.display = "none";
            return;
        }

        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);

        const meshMap    = getMeshMap();
        const intersects = raycaster.intersectObjects(Array.from(meshMap.keys()), false);

        if (intersects.length > 0) {
            const hitName = meshMap.get(intersects[0].object);
            const part    = parts[hitName];
            const label   = part?.jointName || hitName;

            hoverTooltip.innerText     = `🦾 ${label}`;
            hoverTooltip.style.display = "block";
            hoverTooltip.style.left    = (e.clientX + 15) + "px";
            hoverTooltip.style.top     = (e.clientY - 10) + "px";
        } else {
            hoverTooltip.style.display = "none";
        }
    });

    renderer.domElement.addEventListener("mouseleave", () => {
        hoverTooltip.style.display = "none";
    });

} // fin buildRobot

// ============================================
// ROTATE JOINT
// ============================================
function rotateJoint(name, angleDegrees) {
    const part = parts[name];
    if (!part || !part.axis) return; // [cite: 259]

    let angle = angleDegrees;
    // Thabbet fil limits [cite: 259]
    if (part.limits) {
        angle = Math.max(part.limits[0], Math.min(part.limits[1], angleDegrees));
    }

    // EL ROTATION EL S7I7A:
    part.group.quaternion.setFromAxisAngle(
        new THREE.Vector3(...part.axis).normalize(),
        angle * Math.PI / 180
    );
    
    part.currentAngle = angle; // [cite: 261]
    

    // Gripper Linkage Logic (Parallel constraint)
    if (name === "r_grip") {
        if (parts["r_EE"] && parts["r_EE"].axis) parts["r_EE"].group.quaternion.setFromAxisAngle(new THREE.Vector3(...parts["r_EE"].axis).normalize(), -angle * Math.PI / 180);
        if (parts["grip_l1"] && parts["grip_l1"].axis) parts["grip_l1"].group.quaternion.setFromAxisAngle(new THREE.Vector3(...parts["grip_l1"].axis).normalize(), angle * Math.PI / 180);
    } else if (name === "l_grip") {
        if (parts["l_EE"] && parts["l_EE"].axis) parts["l_EE"].group.quaternion.setFromAxisAngle(new THREE.Vector3(...parts["l_EE"].axis).normalize(), -angle * Math.PI / 180);
        if (parts["grip_l2"] && parts["grip_l2"].axis) parts["grip_l2"].group.quaternion.setFromAxisAngle(new THREE.Vector3(...parts["grip_l2"].axis).normalize(), angle * Math.PI / 180);
    }

    // Sync m3a el Sliders
    const s = document.getElementById(`slider_${name}`);
    if (s) s.value = angle;
    const d = document.getElementById(`angle_${name}`);
    if (d) d.textContent = `${Math.round(angle+90)}°`;
    
    if (!window.guiData) window.guiData = { link_1: 0, link_2: 0, link_3: 0, link_4: 0 };
    if (name.startsWith('link_') && parseInt(name.split('_')[1]) <= 4) {
        window.guiData[name] = angle;
    }

    sendAngles();
}
// ============================================
// RESET ALL JOINTS
// ============================================
function resetAllJoints() {
    config.forEach(c => { if (c.axis) rotateJoint(c.name, 0); });
}

function setJointAngle(name, angle) { rotateJoint(name, angle); }

// ============================================
// CREATE UI PANEL
// ============================================
function createUI() {
    const panel = document.createElement("div");
    Object.assign(panel.style, {
        position:       "absolute",
        bottom:         "20px",
        left:           "20px",
        background:     "rgba(30,30,40,0.92)",
        backdropFilter: "blur(8px)",
        padding:        "12px 16px",
        color:          "#eee",
        fontFamily:     "monospace",
        fontSize:       "12px",
        borderRadius:   "12px",
        border:         "1px solid rgba(255,255,255,0.2)",
        boxShadow:      "0 4px 15px rgba(0,0,0,0.3)",
        maxHeight:      "420px",
        overflowY:      "auto",
        minWidth:       "220px",
        zIndex:         "1000"
    });

    const header = document.createElement("div");
    Object.assign(header.style, {
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        marginBottom:   "10px",
        borderBottom:   "1px solid #ffaa44",
        paddingBottom:  "6px"
    });

    const titleText = document.createElement("span");
    titleText.innerText        = "🤖 ROBOT JOINT CONTROL";
    titleText.style.color      = "#ffaa44";
    titleText.style.fontWeight = "bold";
    titleText.style.fontSize   = "13px";

    const panelContent = document.createElement("div");
    panelContent.id = "panel-content";

    document.getElementById("simulationWrapper").appendChild(panel);

    const reopenPanel = createReopenBtn(
        "🤖 JOINT CONTROL",
        panel,
        { bottom: "20px", left: "20px" }
    );

    const winBtns = createWinButtons(
        () => {
            panel.style.display       = "none";
            reopenPanel.style.display = "block";
        },
        () => {
            panelContent.style.display = panelContent.style.display === "none" ? "block" : "none";
        },
        () => {
            panel.style.maxHeight = panel.style.maxHeight === "none" ? "420px" : "none";
        }
    );

    header.appendChild(winBtns);
    header.appendChild(titleText);
    panel.appendChild(header);
    panel.appendChild(panelContent);

    config.forEach(c => {
        if (!c.axis || c.name === "r_grip" || c.name === "l_grip") return;

        const jointDiv = document.createElement("div");
        Object.assign(jointDiv.style, {
            marginBottom: "10px",
            padding:      "5px",
            borderRadius: "6px",
            background:   "rgba(0,0,0,0.3)"
        });

        const labelRow = document.createElement("div");
        Object.assign(labelRow.style, {
            display:        "flex",
            justifyContent: "space-between",
            marginBottom:   "4px"
        });

        const label = document.createElement("span");
        label.innerText        = c.jointName || c.name;
        label.style.fontWeight = "500";

        const angleValue = document.createElement("span");
        angleValue.id           = `angle_${c.name}`;
        angleValue.innerText    = "90°";
        angleValue.style.color      = "#ffaa44";
        angleValue.style.fontWeight = "bold";

        labelRow.appendChild(label);
        labelRow.appendChild(angleValue);
        jointDiv.appendChild(labelRow);

        const slider = document.createElement("input");
        slider.id    = `slider_${c.name}`;
        slider.type  = "range";
        slider.min   = c.limits ? c.limits[0] : -90;
        slider.max   = c.limits ? c.limits[1] :  90;
        slider.step  = 1;
        slider.value = 0;
        Object.assign(slider.style, {
            width:        "100%",
            cursor:       "pointer",
            background:   "#444",
            borderRadius: "3px"
        });
        slider.oninput = (e) => rotateJoint(c.name, parseFloat(e.target.value));

        jointDiv.appendChild(slider);
        panelContent.appendChild(jointDiv);
    });

    const resetBtn = document.createElement("button");
    resetBtn.innerText = "⟳ RESET ALL JOINTS";
    Object.assign(resetBtn.style, {
        width:        "100%",
        padding:      "8px",
        marginTop:    "8px",
        background:   "#ffaa44",
        color:        "#222",
        border:       "none",
        borderRadius: "6px",
        fontWeight:   "bold",
        cursor:       "pointer",
        fontFamily:   "monospace"
    });
    resetBtn.onclick = resetAllJoints;
    panelContent.appendChild(resetBtn);

    const info = document.createElement("div");
    info.innerText       = "💡 Drag to rotate view | Sliders to control joints";
    info.style.fontSize  = "10px";
    info.style.marginTop = "8px";
    info.style.textAlign = "center";
    info.style.opacity   = "0.6";
    panelContent.appendChild(info);
}

// ============================================
// EXTERNAL CONTROL
// ============================================
window.robot = {
    setJointAngle: setJointAngle,
    resetAll:      resetAllJoints,
    getAngles:     () => currentAngles
};

// ============================================
// ANIMATION LOOP
// ============================================
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    time += 0.01;
    renderer.render(scene, camera);
}
animate();

// ============================================
// RESIZE
// ============================================
window.addEventListener("resize", onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

console.log("🚀 Robot control system ready!");
console.log("📂 Path: alve-xxx-robot-arm-urdf-main/meshes/");
console.log("💡 Pass mouse over parts to see tooltip with joint name");



function sendAngles() {

    const orderedJoints = [
        "link_1",
        "link_2",
        "link_3",
        "link_4",
        "link_5",
        "link_6"
    ];

    const angles = orderedJoints.map(name => {
        let a = parts[name]?.currentAngle || 0;

        // convert [-90,90] → [0,180]
        a = a + 90;

        // clamp
        a = Math.max(0, Math.min(180, a));

        return Math.round(a);
    });

    // 🔥 إرسال لـ Flask
    fetch("http://localhost:5000/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ angles })
    })
    .then(() => console.log("📤 Sent:", angles))
    .catch(err => console.error("❌ Error:", err));
}
// ============================================
// RESIZE LISTENER
// ============================================
window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
});

// ============================================
// UI CONTROLS (ZOOM, PAN, RESET)
// ============================================
window.zoomRobot = function(direction) {
    const zoomSpeed = 0.2;
    if (camera.isPerspectiveCamera) {
        const fov = camera.fov;
        camera.fov = Math.max(10, Math.min(100, fov - direction * zoomSpeed * 50));
        camera.updateProjectionMatrix();
    }
};

window.panRobot = function(dx, dy) {
    const panSpeed = 5;
    camera.position.x += dx * panSpeed;
    camera.position.y += dy * panSpeed;
    controls.target.x += dx * panSpeed;
    controls.target.y += dy * panSpeed;
    controls.update();
};

window.resetCamera = function() {
    camera.position.set(40, 30, 60);
    camera.lookAt(0, 15, 0);
    camera.fov = 45;
    camera.updateProjectionMatrix();
    controls.target.set(0, 15, 0);
    controls.update();
};
