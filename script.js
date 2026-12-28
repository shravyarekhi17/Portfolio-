import * as THREE from 'three';

// ------------------------------------
// 1. SET UP THE 3D WORLD
// ------------------------------------

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x031827);
scene.fog = new THREE.FogExp2(0x031827, 0.018);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 1.7, 7);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.body.appendChild(renderer.domElement);


// ------------------------------------
// 2. LIGHTING
// ------------------------------------

const ambientLight = new THREE.AmbientLight(0x8acfe0, 1.2);
scene.add(ambientLight);

const mainLight = new THREE.PointLight(0x50d8ee, 65, 35);
mainLight.position.set(0, 6, 0);
scene.add(mainLight);

const blueLight = new THREE.PointLight(0x087cba, 45, 25);
blueLight.position.set(-10, 3, -4);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x6849b8, 35, 20);
purpleLight.position.set(10, 3, -5);
scene.add(purpleLight);


// ------------------------------------
// 3. MATERIALS
// ------------------------------------

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x102c3d,
    roughness: 0.3,
    metalness: 0.5
});

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a2638,
    roughness: 0.65,
    metalness: 0.2
});

const glowMaterial = new THREE.MeshStandardMaterial({
    color: 0x42d9ed,
    emissive: 0x147c9c,
    emissiveIntensity: 1.5
});


// ------------------------------------
// 4. BUILD THE MUSEUM
// ------------------------------------

// Floor
const floor = new THREE.Mesh(
    new THREE.BoxGeometry(30, 0.5, 22),
    floorMaterial
);

floor.position.set(0, -0.25, 0);
floor.receiveShadow = true;
scene.add(floor);


// Ceiling
const ceiling = new THREE.Mesh(
    new THREE.BoxGeometry(30, 0.5, 22),
    new THREE.MeshStandardMaterial({
        color: 0x061725,
        roughness: 0.8
    })
);

ceiling.position.set(0, 8, 0);
scene.add(ceiling);


// Back wall
const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(30, 8, 0.5),
    wallMaterial
);

backWall.position.set(0, 4, -11);
scene.add(backWall);


// Left wall
const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 8, 22),
    wallMaterial
);

leftWall.position.set(-15, 4, 0);
scene.add(leftWall);


// Right wall
const rightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 8, 22),
    wallMaterial
);

rightWall.position.set(15, 4, 0);
scene.add(rightWall);


// Decorative glowing floor lines
for (let x = -13; x <= 13; x += 4) {
    const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.025, 21),
        glowMaterial
    );

    line.position.set(x, 0.02, 0);
    scene.add(line);
}


// Glowing wall strips
for (let x = -12; x <= 12; x += 4) {
    const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 7.5, 0.08),
        glowMaterial
    );

    strip.position.set(x, 4, -10.7);
    scene.add(strip);
}


// ------------------------------------
// 5. MAKE PROJECT PICTURES
// ------------------------------------

const projects = [
    {
        name: "TradeLens",
        description:
            "A portfolio analytics platform featuring portfolio building, stock charts, watchlists and risk analytics.",
        tech: "React • TypeScript • Python • FastAPI • Pandas"
    },
    {
        name: "Klystric",
        description:
            "An AI-powered project combining a Go agent, a Python machine learning engine and a FastAPI backend.",
        tech: "Go • Python • Machine Learning • FastAPI"
    },
    {
        name: "LawEz",
        description:
            "An AI-powered legal assistance concept designed to help newcomers navigate legal information through routing and translation.",
        tech: "AI • Python • Hackathon Project"
    },
    {
        name: "ResuMatch",
        description:
            "A resume matching application that uses AI to compare resumes with job descriptions.",
        tech: "Python • JavaScript • Groq API"
    }
];

const clickableObjects = [];


// Create a picture texture with project information
function createProjectTexture(project, index) {

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    const gradients = [
        ["#073b52", "#087b91"],
        ["#151c45", "#554a9b"],
        ["#063c47", "#148b86"],
        ["#25204b", "#a45d9a"]
    ];

    const colors = gradients[index % gradients.length];

    const gradient = ctx.createLinearGradient(0, 0, 512, 512);

    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    // Decorative circles
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 2;

    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(390, 100, 35 + i * 35, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.fillStyle = "#a8f3fa";
    ctx.font = "22px Arial";
    ctx.fillText("PROJECT EXHIBIT", 45, 80);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 54px Arial";
    ctx.fillText(project.name, 45, 275);

    ctx.fillStyle = "#bcebf0";
    ctx.font = "19px Arial";
    ctx.fillText("EXPLORE THE PROJECT", 45, 330);

    const texture = new THREE.CanvasTexture(canvas);

    return texture;
}


// Create the frames on the back wall
projects.forEach((project, index) => {

    const group = new THREE.Group();

    const spacing = 6.5;
    const x = (index - 1.5) * spacing;

    // Frame backing
    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 4.5, 0.3),
        new THREE.MeshStandardMaterial({
            color: 0x0b1825,
            metalness: 0.8,
            roughness: 0.25
        })
    );

    group.add(frame);

    // Picture
    const picture = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 4.1),
        new THREE.MeshBasicMaterial({
            map: createProjectTexture(project, index)
        })
    );

    picture.position.z = 0.17;

    group.add(picture);

    // Glow border
    const border = new THREE.Mesh(
        new THREE.BoxGeometry(4.35, 4.65, 0.08),
        new THREE.MeshBasicMaterial({
            color: 0x50d9e9,
            wireframe: true
        })
    );

    border.position.z = 0.2;
    group.add(border);

    // Position the exhibit
    group.position.set(x, 4.2, -10.5);

    scene.add(group);

    clickableObjects.push({
        object: picture,
        project: project
    });
});


// ------------------------------------
// 6. SKILLS LOUNGE
// ------------------------------------

const skills = [
    "PYTHON",
    "JAVA",
    "C++",
    "SQL",
    "AWS",
    "JAVASCRIPT"
];

function createSkillTexture(skill) {

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0c3547";
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = "#53ddeb";
    ctx.lineWidth = 7;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 65px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(skill, 256, 128);

    return new THREE.CanvasTexture(canvas);
}


skills.forEach((skill, index) => {

    const x = -10 + (index % 3) * 4.5;
    const z = -3 + Math.floor(index / 3) * 5;

    // Display pedestal
    const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 1.1, 1.2, 32),
        new THREE.MeshStandardMaterial({
            color: 0x123e52,
            metalness: 0.7,
            roughness: 0.3
        })
    );

    pedestal.position.set(x, 0.6, z);
    scene.add(pedestal);

    // Floating skill display
    const display = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.3),
        new THREE.MeshBasicMaterial({
            map: createSkillTexture(skill),
            side: THREE.DoubleSide
        })
    );

    display.position.set(x, 2.3, z);
    scene.add(display);

    // Add a simple chair underneath
    const chairSeat = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.18, 1.1),
        new THREE.MeshStandardMaterial({
            color: 0x17647a,
            metalness: 0.5
        })
    );

    chairSeat.position.set(x, 1.35, z + 1.6);
    scene.add(chairSeat);

    const chairBack = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.15),
        new THREE.MeshStandardMaterial({
            color: 0x17647a,
            metalness: 0.5
        })
    );

    chairBack.position.set(x, 1.9, z + 2.05);
    scene.add(chairBack);

    // Chair legs
    for (const dx of [-0.4, 0.4]) {
        for (const dz of [-0.4, 0.4]) {

            const leg = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.8, 0.12),
                new THREE.MeshStandardMaterial({
                    color: 0x7ddce7
                })
            );

            leg.position.set(x + dx, 0.9, z + 1.6 + dz);
            scene.add(leg);
        }
    }
});


// ------------------------------------
// 7. SWIMMING FISH
// ------------------------------------

const fish = [];

function createFish(x, y, z, color, speed) {

    const group = new THREE.Group();

    const fishMaterial = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.3,
        metalness: 0.2
    });

    // Fish body
    const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 16, 12),
        fishMaterial
    );

    body.scale.set(1.5, 0.7, 0.65);
    group.add(body);

    // Tail
    const tail = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.5, 3),
        fishMaterial
    );

    tail.rotation.z = Math.PI / 2;
    tail.position.x = -0.55;
    group.add(tail);

    // Eye
    const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    eye.position.set(0.35, 0.12, 0.2);
    group.add(eye);

    group.position.set(x, y, z);

    scene.add(group);

    fish.push({
        group: group,
        speed: speed,
        startX: x,
        startZ: z
    });
}

createFish(-8, 5, -2, 0xffb56b, 0.8);
createFish(8, 6, 1, 0x71d8ff, 0.6);
createFish(-4, 3.5, 5, 0xd18bff, 0.9);
createFish(10, 4.5, -7, 0xff8cbd, 0.7);


// ------------------------------------
// 8. BUBBLES
// ------------------------------------

const bubbleMaterial = new THREE.MeshBasicMaterial({
    color: 0x8ceeff,
    transparent: true,
    opacity: 0.35,
    wireframe: true
});

const bubbles = [];

for (let i = 0; i < 100; i++) {

    const size = Math.random() * 0.12 + 0.035;

    const bubble = new THREE.Mesh(
        new THREE.SphereGeometry(size, 8, 8),
        bubbleMaterial
    );

    bubble.position.set(
        (Math.random() - 0.5) * 28,
        Math.random() * 8,
        (Math.random() - 0.5) * 20
    );

    scene.add(bubble);

    bubbles.push(bubble);
}


// ------------------------------------
// 9. PLAYER MOVEMENT
// ------------------------------------

const keys = {};

let yaw = 0;
let pitch = 0;
let isLocked = false;

const enterButton = document.getElementById("enter-button");

enterButton.addEventListener("click", () => {
    renderer.domElement.requestPointerLock();
});

document.addEventListener("pointerlockchange", () => {

    isLocked = document.pointerLockElement === renderer.domElement;

    if (isLocked) {
        document.getElementById("intro").style.display = "none";
    } else {
        // Show the intro again only if the player hasn't entered yet.
        // Escape releases the mouse but doesn't reset the museum.
    }
});

document.addEventListener("mousemove", (event) => {

    if (!isLocked) return;

    yaw -= event.movementX * 0.002;
    pitch -= event.movementY * 0.002;

    pitch = Math.max(-1.2, Math.min(1.2, pitch));
});

document.addEventListener("keydown", (event) => {
    keys[event.code] = true;
});

document.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function movePlayer() {

    if (!isLocked) return;

    const direction = new THREE.Vector3();

    const forward = new THREE.Vector3(
        -Math.sin(yaw),
        0,
        -Math.cos(yaw)
    );

    const right = new THREE.Vector3(
        Math.cos(yaw),
        0,
        -Math.sin(yaw)
    );

    if (keys["KeyW"] || keys["ArrowUp"]) {
        direction.add(forward);
    }

    if (keys["KeyS"] || keys["ArrowDown"]) {
        direction.sub(forward);
    }

    if (keys["KeyD"] || keys["ArrowRight"]) {
        direction.add(right);
    }

    if (keys["KeyA"] || keys["ArrowLeft"]) {
        direction.sub(right);
    }

    if (direction.length() > 0) {
        direction.normalize();
        camera.position.addScaledVector(direction, 0.12);
    }

    // Keep the player inside the museum
    camera.position.x = THREE.MathUtils.clamp(
        camera.position.x, -14, 14
    );

    camera.position.z = THREE.MathUtils.clamp(
        camera.position.z, -10, 10
    );

    camera.position.y = 1.7;

    camera.rotation.order = "YXZ";
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;
}


// ------------------------------------
// 10. CLICK ON PROJECT PICTURES
// ------------------------------------

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2(0, 0);

renderer.domElement.addEventListener("click", () => {

    if (!isLocked) return;

    raycaster.setFromCamera(mouse, camera);

    const objects = clickableObjects.map(item => item.object);

    const hits = raycaster.intersectObjects(objects);

    if (hits.length > 0) {

        const selected = clickableObjects.find(
            item => item.object === hits[0].object
        );

        if (selected) {

            document.exitPointerLock();

            document.getElementById("popup-title").textContent =
                selected.project.name;

            document.getElementById("popup-description").textContent =
                selected.project.description;

            document.getElementById("popup-tech").textContent =
                "TECHNOLOGIES: " + selected.project.tech;

            document.getElementById("project-popup").classList.add("open");
        }
    }
});

document.getElementById("close-popup").addEventListener("click", () => {

    document.getElementById("project-popup").classList.remove("open");

    renderer.domElement.requestPointerLock();
});


// ------------------------------------
// 11. ANIMATION
// ------------------------------------

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    movePlayer();

    // Move the fish
    fish.forEach((item, index) => {

        item.group.position.x =
            item.startX + Math.sin(time * item.speed + index) * 2;

        item.group.position.y =
            4.5 + Math.sin(time * 1.5 + index) * 0.7;

        item.group.rotation.y =
            Math.sin(time * 0.5 + index) * 0.4;
    });

    // Move the bubbles upwards
    bubbles.forEach((bubble, index) => {

        bubble.position.y += 0.012 + (index % 5) * 0.003;

        if (bubble.position.y > 8) {
            bubble.position.y = 0;
        }
    });

    // Gentle movement on the lights
    mainLight.intensity = 65 + Math.sin(time * 1.5) * 8;

    renderer.render(scene, camera);
}

animate();


// ------------------------------------
// 12. RESPONSIVE SCREEN
// ------------------------------------

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});