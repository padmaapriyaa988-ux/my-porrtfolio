/**
 * PADMAPRIYA M — 3D INTERACTIVE PORTFOLIO
 * Three.js WebGL Scene: Particle Star-Field, Holographic Geometric Core,
 * Orbital Rings, Dynamic Neon Lighting & Mouse/Scroll Parallax
 */
(function () {
    'use strict';

    const canvas = document.getElementById('bg-three-canvas');
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth < 768;

    // Fallback 2D starfield if THREE or WebGL is unavailable
    function initCanvasFallback() {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        const count = isMobile() ? 55 : 130;
        const stars = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.8 + 0.5,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            alpha: Math.random() * 0.6 + 0.25
        }));

        function draw() {
            ctx.clearRect(0, 0, width, height);
            for (const s of stars) {
                s.x += s.vx;
                s.y += s.vy;
                if (s.x < 0) s.x = width;
                if (s.x > width) s.x = 0;
                if (s.y < 0) s.y = height;
                if (s.y > height) s.y = 0;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 229, 212, ${s.alpha})`;
                ctx.fill();
            }
            if (!prefersReducedMotion) requestAnimationFrame(draw);
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
        draw();
    }

    if (typeof THREE === 'undefined') {
        initCanvasFallback();
        return;
    }

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !isMobile(),
            alpha: true,
            powerPreference: 'high-performance'
        });
    } catch (err) {
        initCanvasFallback();
        return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050809, 0.045);

    const camera = new THREE.PerspectiveCamera(
        56,
        window.innerWidth / window.innerHeight,
        0.1,
        120
    );
    camera.position.set(0, 0, 12);

    function configureRendererSize() {
        const dprCap = isMobile() ? 1.25 : 2;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
    }
    configureRendererSize();

    // Soft circular glow texture for particles
    function createGlowTexture() {
        const size = 64;
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const ctx = off.getContext('2d');
        const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.28, 'rgba(101, 255, 240, 0.85)');
        grad.addColorStop(0.65, 'rgba(0, 229, 212, 0.25)');
        grad.addColorStop(1, 'rgba(0, 229, 212, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        return new THREE.CanvasTexture(off);
    }

    const particleTex = createGlowTexture();

    // 1. Primary 3D Particle Field
    const particleCount = isMobile() ? 420 : 1250;
    const posArray = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);
    const tealColor = new THREE.Color(0x00e5d4);
    const neonColor = new THREE.Color(0x65fff0);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        posArray[i3] = (Math.random() - 0.5) * 34;
        posArray[i3 + 1] = (Math.random() - 0.5) * 26;
        posArray[i3 + 2] = (Math.random() - 0.5) * 24 - 2;

        const pick = Math.random();
        const col = pick > 0.72 ? whiteColor : pick > 0.3 ? tealColor : neonColor;
        colorArray[i3] = col.r;
        colorArray[i3 + 1] = col.g;
        colorArray[i3 + 2] = col.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: isMobile() ? 0.14 : 0.16,
        map: particleTex,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlesMesh);

    // 2. Dynamic Lights for 3D Geometry Reflections
    const ambientLight = new THREE.AmbientLight(0x0d1416, 1.8);
    scene.add(ambientLight);

    const tealPointLight = new THREE.PointLight(0x00e5d4, 3.2, 26);
    tealPointLight.position.set(5, 4, 7);
    scene.add(tealPointLight);

    const neonPointLight = new THREE.PointLight(0x65fff0, 2.6, 24);
    neonPointLight.position.set(-5, -3, 6);
    scene.add(neonPointLight);

    // 3. Hero Holographic Geometric Core Sculpture
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    function updateHeroGroupPlacement() {
        if (window.innerWidth >= 992) {
            heroGroup.position.set(3.45, 0.15, -0.5);
            heroGroup.scale.setScalar(1);
        } else {
            heroGroup.position.set(0, -1.2, -2.8);
            heroGroup.scale.setScalar(0.74);
        }
    }
    updateHeroGroupPlacement();

    // Outer Wireframe Sphere Cage
    const outerSphere = new THREE.Mesh(
        new THREE.SphereGeometry(2.65, 22, 16),
        new THREE.MeshBasicMaterial({
            color: 0x00e5d4,
            wireframe: true,
            transparent: true,
            opacity: 0.12
        })
    );
    heroGroup.add(outerSphere);

    // Icosahedron Wireframe Shell
    const icoShell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.05, 1),
        new THREE.MeshBasicMaterial({
            color: 0x65fff0,
            wireframe: true,
            transparent: true,
            opacity: 0.24
        })
    );
    heroGroup.add(icoShell);

    // Inner Illuminated Crystal Core
    const innerCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.05, 0),
        new THREE.MeshStandardMaterial({
            color: 0x0d1416,
            emissive: 0x00e5d4,
            emissiveIntensity: 0.42,
            roughness: 0.18,
            metalness: 0.85,
            transparent: true,
            opacity: 0.72
        })
    );
    heroGroup.add(innerCore);

    // Tilted Orbital Torus Rings
    const ringOne = new THREE.Mesh(
        new THREE.TorusGeometry(2.45, 0.022, 16, 96),
        new THREE.MeshBasicMaterial({
            color: 0x00e5d4,
            transparent: true,
            opacity: 0.55
        })
    );
    ringOne.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    heroGroup.add(ringOne);

    const ringTwo = new THREE.Mesh(
        new THREE.TorusGeometry(2.92, 0.018, 16, 96),
        new THREE.MeshBasicMaterial({
            color: 0x65fff0,
            transparent: true,
            opacity: 0.35
        })
    );
    ringTwo.rotation.set(-Math.PI / 3.4, Math.PI / 4, 0);
    heroGroup.add(ringTwo);

    // Orbiting Tech Satellites
    const satellites = [];
    const satCount = isMobile() ? 3 : 6;
    const satGeos = [
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.BoxGeometry(0.18, 0.18, 0.18)
    ];
    const satMat = new THREE.MeshStandardMaterial({
        color: 0x65fff0,
        emissive: 0x00e5d4,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.9
    });

    for (let i = 0; i < satCount; i++) {
        const sat = new THREE.Mesh(satGeos[i % satGeos.length], satMat);
        sat.userData = {
            radius: 2.6 + (i % 2) * 0.55,
            speed: 0.45 + i * 0.12,
            angle: (i / satCount) * Math.PI * 2,
            tilt: (i % 2 === 0 ? 1 : -1) * (0.35 + i * 0.12)
        };
        heroGroup.add(sat);
        satellites.push(sat);
    }

    // 4. Ambient Floating Geometric Polyhedra across depth
    const ambientShapes = [];
    const ambientSpecs = isMobile()
        ? [{ x: -4.5, y: 3.4, z: -5, s: 0.55 }]
        : [
            { x: -6.2, y: 3.6, z: -4.5, s: 0.72 },
            { x: -5.4, y: -3.2, z: -3.2, s: 0.55 },
            { x: 6.4, y: -3.8, z: -5.5, s: 0.68 },
            { x: 0.2, y: 4.1, z: -6.5, s: 0.62 }
        ];

    ambientSpecs.forEach((spec, idx) => {
        const geo =
            idx % 2 === 0
                ? new THREE.OctahedronGeometry(spec.s, 0)
                : new THREE.TetrahedronGeometry(spec.s, 0);
        const mat = new THREE.MeshBasicMaterial({
            color: idx % 2 === 0 ? 0x00e5d4 : 0x65fff0,
            wireframe: true,
            transparent: true,
            opacity: 0.22
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(spec.x, spec.y, spec.z);
        mesh.userData = { baseY: spec.y, phase: idx * 1.4 };
        scene.add(mesh);
        ambientShapes.push(mesh);
    });

    // Mouse & Scroll State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    window.addEventListener(
        'pointermove',
        (e) => {
            pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
        },
        { passive: true }
    );

    window.addEventListener(
        'scroll',
        () => {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        },
        { passive: true }
    );

    window.addEventListener('resize', () => {
        configureRendererSize();
        updateHeroGroupPlacement();
    });

    // Animation Loop with Visibility Pause
    const clock = new THREE.Clock();
    let rafId = null;

    function renderFrame() {
        const elapsed = clock.getElapsedTime();

        // Smooth mouse interpolation
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        // Camera subtle parallax + scroll drift
        camera.position.x = pointer.x * 0.75;
        camera.position.y = pointer.y * 0.45 - scrollProgress * 1.4;
        camera.lookAt(0, -scrollProgress * 0.8, 0);

        // Particle field drift
        particlesMesh.rotation.y = elapsed * 0.028 + pointer.x * 0.14;
        particlesMesh.rotation.x = pointer.y * 0.08 + scrollProgress * 0.22;

        // Hero geometric core animations
        outerSphere.rotation.y = elapsed * 0.12;
        icoShell.rotation.y = -elapsed * 0.22 + pointer.x * 0.4;
        icoShell.rotation.x = elapsed * 0.14 + pointer.y * 0.3;
        innerCore.rotation.y = elapsed * 0.52;
        innerCore.rotation.z = elapsed * 0.34;
        const pulse = 1 + Math.sin(elapsed * 2.1) * 0.06;
        innerCore.scale.setScalar(pulse);

        ringOne.rotation.z = elapsed * 0.32;
        ringTwo.rotation.z = -elapsed * 0.26;

        // Hero scroll transition: smoothly recedes when scrolling past hero
        const heroFadeFactor = Math.max(0.28, 1 - scrollProgress * 1.85);
        const targetBaseScale = window.innerWidth >= 992 ? 1 : 0.74;
        heroGroup.scale.setScalar(targetBaseScale * heroFadeFactor);
        heroGroup.rotation.y = pointer.x * 0.35;
        heroGroup.rotation.x = -pointer.y * 0.25;

        // Orbit satellites
        for (const sat of satellites) {
            const d = sat.userData;
            const a = d.angle + elapsed * d.speed;
            sat.position.set(
                Math.cos(a) * d.radius,
                Math.sin(a * 1.2) * d.radius * d.tilt,
                Math.sin(a) * d.radius
            );
            sat.rotation.x += 0.02;
            sat.rotation.y += 0.025;
        }

        // Ambient floating shapes
        for (const shape of ambientShapes) {
            shape.rotation.x = elapsed * 0.24;
            shape.rotation.y = elapsed * 0.31;
            shape.position.y = shape.userData.baseY + Math.sin(elapsed * 0.8 + shape.userData.phase) * 0.35;
        }

        // Dynamic lights subtle motion
        tealPointLight.position.x = 5 + Math.sin(elapsed * 0.6) * 2;
        neonPointLight.position.y = -3 + Math.cos(elapsed * 0.5) * 2;

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
            rafId = requestAnimationFrame(renderFrame);
        }
    }

    function startLoop() {
        if (rafId === null) {
            clock.start();
            renderFrame();
        }
    }

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopLoop();
        } else if (!prefersReducedMotion) {
            startLoop();
        }
    });

    if (prefersReducedMotion) {
        renderFrame();
    } else {
        startLoop();
    }
})();
