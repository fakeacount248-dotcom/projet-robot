import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

export function initRobotBackground(containerId = 'robot-background', options = {}) {
    const settings = {
        interactive: false,
        transparent: true,
        showGrid: true,
        autoRotate: true,
        autoRotateSpeed: 0.5,
        cameraPosition: { x: 40, y: 30, z: 60 },
        target: { x: 0, y: 15, z: 0 },
        ...options
    };

    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`❌ Conteneur introuvable: #${containerId}`);
        return null;
    }

    container.innerHTML = '';

    const scene = new THREE.Scene();
    if (!settings.transparent) {
        scene.background = new THREE.Color(0x111111);
        scene.fog = new THREE.FogExp2(0x111111, 0.002);
    }

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );

    camera.position.set(
        settings.cameraPosition.x,
        settings.cameraPosition.y,
        settings.cameraPosition.z
    );
    camera.lookAt(settings.target.x, settings.target.y, settings.target.z);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: settings.transparent
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
    );
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    if (settings.transparent) {
        renderer.setClearColor(0x000000, 0);
    } else {
        renderer.setClearColor(0x111111, 1);
    }

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = settings.interactive ? 'auto' : 'none';

    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = settings.autoRotate;
    controls.autoRotateSpeed = settings.autoRotateSpeed;
    controls.enableZoom = settings.interactive;
    controls.enablePan = settings.interactive;
    controls.enableRotate = settings.interactive;
    controls.target.set(settings.target.x, settings.target.y, settings.target.z);

    scene.add(new THREE.AmbientLight(0x404040, 0.6));

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(30, 50, 20);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 100;
    mainLight.shadow.camera.left = -30;
    mainLight.shadow.camera.right = 30;
    mainLight.shadow.camera.top = 30;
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

    if (settings.showGrid) {
        const gridHelper = new THREE.GridHelper(120, 30, 0x88aaff, 0x335588);
        gridHelper.position.y = -0.5;
        scene.add(gridHelper);

        const axesHelper = new THREE.AxesHelper(25);
        axesHelper.material.transparent = true;
        axesHelper.material.opacity = 0.2;
        scene.add(axesHelper);
    }

    const loader = new STLLoader();
    const SCALE = 100;

    const files = [
        { name: "base_link", color: 0x8899aa },
        { name: "link_1", color: 0x7a8c9e },
        { name: "link_2", color: 0xffaa44 },
        { name: "link_3", color: 0x7a8c9e },
        { name: "link_4", color: 0xffaa44 },
        { name: "link_5", color: 0x6a7c8e },
        { name: "link_6", color: 0xffaa44 },
        { name: "servo", color: 0xcc8844 },
        { name: "r_grip", color: 0xaa8866 },
        { name: "l_grip", color: 0xaa8866 },
        { name: "grip_l1", color: 0x996633 },
        { name: "grip_l2", color: 0x996633 },
        { name: "r_EE", color: 0xdd9955 },
        { name: "l_EE", color: 0xdd9955 }
    ];

    function getColor(name) {
        const f = files.find(e => e.name === name);
        return f ? f.color : 0x888888;
    }

    const config = [
        { name: "base_link", parent: null,        pos: [0,       0,      0    ], axis: null,      limits: null        },
        { name: "link_1",    parent: "base_link", pos: [0.002,   0.03,   0.001], axis: [0, 1, 0], limits: [-150, 150] },
        { name: "link_2",    parent: "link_1",    pos: [0,       0.06,   0.02 ], axis: [-1,0, 0], limits: [-90,   90] },
        { name: "link_3",    parent: "link_2",    pos: [-0.02,   0.12,   0    ], axis: [1, 0, 0], limits: [-120,  90] },
        { name: "link_4",    parent: "link_3",    pos: [0.027,   0.044,  0.02 ], axis: [0, 0, 1], limits: [-150, 150] },
        { name: "link_5",    parent: "link_4",    pos: [-0.03,   0.004,  0.15 ], axis: [1, 0, 0], limits: [-90,   90] },
        { name: "link_6",    parent: "link_5",    pos: [0.03,   -0.004, -0.15 ], axis: [0, 0,-1], limits: [-150, 150] },
        { name: "servo",     parent: "link_6",    pos: [0.001,   0.048,  0.22 ], axis: [0,-1, 0], limits: [-45,   45] },
        { name: "r_grip",    parent: "servo",     pos: [0.013,  -0.04,  -0.01 ], axis: [0, 0, 1], limits: [0,     30] },
        { name: "l_grip",    parent: "servo",     pos: [-0.013, -0.04,  -0.01 ], axis: [0, 0,-1], limits: [-30,    0] },
        { name: "grip_l1",   parent: "servo",     pos: [0.0001, -0.04,   0.02 ], axis: [0, 1, 0], limits: [-20,   20] },
        { name: "grip_l2",   parent: "servo",     pos: [-0.0001,-0.04,   0.02 ], axis: [0, 1, 0], limits: [-20,   20] },
        { name: "r_EE",      parent: "r_grip",    pos: [0.012,   0,      0.02 ], axis: [0, 1, 0], limits: [-15,   15] },
        { name: "l_EE",      parent: "l_grip",    pos: [-0.012,  0,      0.02 ], axis: [0, 1, 0], limits: [-15,   15] }
    ];

    const parts = {};
    let loaded = 0;
    let destroyed = false;
    const currentAngles = {};

    config.forEach(c => {
        const path = `alve-xxx-robot-arm-urdf-main/meshes/${c.name}.STL`;

        loader.load(
            path,
            (geo) => {
                const mat = new THREE.MeshStandardMaterial({
                    color: getColor(c.name),
                    roughness: 0.4,
                    metalness: 0.6,
                    emissive: 0x000000
                });

                const mesh = new THREE.Mesh(geo, mat);
                mesh.castShadow = true;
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

                if (c.name === "r_EE" || c.name === "l_EE") {
                    mesh.rotation.x = 0.1;
                }

                const pivot = new THREE.Group();
                pivot.position.set(c.pos[0] * SCALE, c.pos[1] * SCALE, c.pos[2] * SCALE);
                mesh.scale.set(SCALE, SCALE, SCALE);
                pivot.add(mesh);

                parts[c.name] = {
                    group: pivot,
                    axis: c.axis,
                    limits: c.limits,
                    currentAngle: 0
                };
                currentAngles[c.name] = 0;

                loaded++;
                if (loaded === config.length) {
                    buildRobot();
                }
            },
            undefined,
            () => {
                const geo = new THREE.BoxGeometry(3, 3, 3);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0xff6666,
                    transparent: true,
                    opacity: 0.7
                });

                const mesh = new THREE.Mesh(geo, mat);
                mesh.castShadow = true;

                const pivot = new THREE.Group();
                pivot.position.set(c.pos[0] * SCALE, c.pos[1] * SCALE, c.pos[2] * SCALE);
                mesh.scale.set(SCALE * 0.3, SCALE * 0.3, SCALE * 0.3);
                pivot.add(mesh);

                parts[c.name] = {
                    group: pivot,
                    axis: c.axis,
                    limits: c.limits,
                    currentAngle: 0
                };
                currentAngles[c.name] = 0;

                loaded++;
                if (loaded === config.length) {
                    buildRobot();
                }
            }
        );
    });

    function buildRobot() {
        config.forEach(c => {
            if (c.parent && parts[c.parent]) {
                parts[c.parent].group.add(parts[c.name].group);
            } else if (!c.parent) {
                scene.add(parts[c.name].group);
            }
        });

        if (parts.base_link) {
            parts.base_link.group.position.set(0, -6, 0);
        }

        console.log("🤖 Robot construit avec succès");
    }

    function rotateJoint(name, angleDegrees) {
        const part = parts[name];
        if (!part || !part.axis) return;

        let angle = angleDegrees;
        if (part.limits) {
            angle = Math.max(part.limits[0], Math.min(part.limits[1], angleDegrees));
        }

        part.group.quaternion.setFromAxisAngle(
            new THREE.Vector3(...part.axis).normalize(),
            angle * Math.PI / 180
        );

        part.currentAngle = angle;
        currentAngles[name] = angle;
    }

    function resetAll() {
        config.forEach(c => {
            if (c.axis) rotateJoint(c.name, 0);
        });
    }

    let time = 0;
    function animate() {
        if (destroyed) return;

        requestAnimationFrame(animate);
        controls.update();
        time += 0.01;

        if (parts.base_link && settings.autoRotate) {
            parts.base_link.group.rotation.y = Math.sin(time * 0.4) * 0.25;
        }

        renderer.render(scene, camera);
    }

    animate();

    function onResize() {
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }

    window.addEventListener("resize", onResize);
    onResize();

    const api = {
        scene,
        camera,
        renderer,
        controls,
        setJointAngle: rotateJoint,
        resetAll,
        getAngles: () => ({ ...currentAngles }),
        resetView() {
            camera.position.set(
                settings.cameraPosition.x,
                settings.cameraPosition.y,
                settings.cameraPosition.z
            );
            controls.target.set(
                settings.target.x,
                settings.target.y,
                settings.target.z
            );
            controls.update();
        },
        destroy() {
            destroyed = true;
            window.removeEventListener("resize", onResize);
            controls.dispose();
            renderer.dispose();

            if (renderer.domElement && renderer.domElement.parentNode) {
                renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
        }
    };

    window.robot = api;

    return api;
}
