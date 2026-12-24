/**
 * SREE OS Visual Effects Engine (vfx.js)
 * Ported from high-end React components to Vanilla JS
 */

// Global GSAP and Three.js instances (ensure scripts are loaded in HTML)
const GSAP = window.gsap;
const THREE = window.THREE;

/**
 * 1. ClickSpark - Global interaction effect
 */
class ClickSpark {
    constructor(options = {}) {
        this.sparkColor = options.sparkColor || "#ffffff";
        this.sparkSize = options.sparkSize || 10;
        this.sparkRadius = options.sparkRadius || 15;
        this.sparkCount = options.sparkCount || 8;
        this.duration = options.duration || 400;
        this.init();
    }

    init() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '9999';
        document.body.appendChild(this.canvas);
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousedown', (e) => this.burst(e.clientX, e.clientY));
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    burst(x, y) {
        const sparks = [];
        for (let i = 0; i < this.sparkCount; i++) {
            const angle = (i / this.sparkCount) * Math.PI * 2;
            sparks.push({
                x, y,
                vx: Math.cos(angle) * this.sparkRadius,
                vy: Math.sin(angle) * this.sparkRadius,
                alpha: 1
            });
        }

        const animate = () => {
            let active = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            sparks.forEach(s => {
                s.x += s.vx;
                s.y += s.vy;
                s.alpha *= 0.9;
                if (s.alpha > 0.01) {
                    this.ctx.globalAlpha = s.alpha;
                    this.ctx.fillStyle = this.sparkColor;
                    this.ctx.beginPath();
                    this.ctx.arc(s.x, s.y, this.sparkSize / 2, 0, Math.PI * 2);
                    this.ctx.fill();
                    active = true;
                }
            });
            if (active) requestAnimationFrame(animate);
        };
        animate();
    }
}

/**
 * 2. ShuffleText - GSAP based text scrambling
 */
class ShuffleText {
    constructor(element, options = {}) {
        if (!element || !GSAP) return;
        this.el = element;
        this.text = element.textContent;
        this.duration = options.duration || 0.8;
        this.stagger = options.stagger || 0.02;
        this.chars = "!<>-_\\/[]{}—=+*^?#________";
        this.init();
    }

    init() {
        this.originalContent = this.el.innerHTML;
        this.el.style.visibility = 'visible';
        this.el.addEventListener('mouseenter', () => this.play());
        this.play(); // Auto-start
    }

    play() {
        if (this.playing) return;
        this.playing = true;

        const chars = this.text.split('');
        this.el.textContent = '';

        chars.forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.display = 'inline-block';
            this.el.appendChild(span);

            GSAP.fromTo(span, { opacity: 0 }, {
                opacity: 1,
                duration: 0.1,
                delay: i * this.stagger,
                onStart: () => {
                    const timer = setInterval(() => {
                        span.textContent = this.chars[Math.floor(Math.random() * this.chars.length)];
                    }, 50);
                    setTimeout(() => {
                        clearInterval(timer);
                        span.textContent = char;
                        if (i === chars.length - 1) this.playing = false;
                    }, this.duration * 1000);
                }
            });
        });
    }
}

/**
 * 3. GalaxyBackground - Three.js Starfield
 */
class GalaxyBackground {
    constructor(containerId) {
        if (!THREE) return;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.init();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.container.appendChild(this.renderer.domElement);

        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        for (let i = 0; i < 5000; i++) {
            vertices.push(
                THREE.MathUtils.randFloatSpread(2000),
                THREE.MathUtils.randFloatSpread(2000),
                THREE.MathUtils.randFloatSpread(2000)
            );
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        const material = new THREE.PointsMaterial({ color: 0x6366F1, size: 2, transparent: true, opacity: 0.8 });
        this.points = new THREE.Points(geometry, material);
        this.scene.add(this.points);

        this.camera.position.z = 500;
        this.animate();
        window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.points.rotation.y += 0.001;
        this.points.rotation.x += 0.0005;
        this.renderer.render(this.scene, this.camera);
    }
}

/**
 * 4. LaserFlow - Canvas based wisps/flow
 */
class LaserFlow {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);
        this.particles = [];
        this.init();
    }

    init() {
        this.resize();
        for (let i = 0; i < 50; i++) this.particles.push(this.createParticle());
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 1,
            speedX: Math.random() * 2 - 1,
            speedY: Math.random() * 2 - 1,
            life: Math.random() * 100
        };
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > this.canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.speedY *= -1;

            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = "#6366F1";
            this.ctx.fillStyle = "#6366F1";
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
}

/**
 * 5. Antigravity - Particle system with magnet/wave physics
 */
class AntigravityParticles {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        this.count = options.count || 200;
        this.color = options.color || "#FF9FFC";
        this.magnetRadius = options.magnetRadius || 150;
        this.waveSpeed = options.waveSpeed || 0.4;
        this.waveAmplitude = options.waveAmplitude || 1;
        this.fieldStrength = options.fieldStrength || 10;

        this.particles = [];
        this.mouse = { x: -1000, y: -1000 };
        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        for (let i = 0; i < this.count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                baseX: Math.random() * this.canvas.width,
                baseY: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                vx: 0,
                vy: 0,
                angle: Math.random() * Math.PI * 2
            });
        }
        this.animate();
    }

    resize() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const time = Date.now() * 0.001 * this.waveSpeed;

        this.particles.forEach(p => {
            // Wave motion
            p.x = p.baseX + Math.sin(time + p.angle) * 10 * this.waveAmplitude;
            p.y = p.baseY + Math.cos(time + p.angle) * 10 * this.waveAmplitude;

            // Magnet effect
            const dx = p.x - this.mouse.x;
            const dy = p.y - this.mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < this.magnetRadius) {
                const force = (this.magnetRadius - dist) / this.magnetRadius;
                p.x += dx * force * 0.2 * this.fieldStrength;
                p.y += dy * force * 0.2 * this.fieldStrength;
            }

            this.ctx.fillStyle = this.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
}

/**
 * 6. ElectricBorder - Canvas noise border with CSS glow
 */
class ElectricBorder {
    constructor(container, options = {}) {
        this.container = container;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.classList.add('electric-border-container');

        // Wrap children in a content div if not already
        if (!this.container.querySelector('.eb-content')) {
            const content = document.createElement('div');
            content.className = 'eb-content';
            while (this.container.firstChild) content.appendChild(this.container.firstChild);
            this.container.appendChild(content);
        }

        this.canvas.className = 'eb-canvas';
        const canvasWrapper = document.createElement('div');
        canvasWrapper.className = 'eb-canvas-container';
        canvasWrapper.appendChild(this.canvas);
        this.container.insertBefore(canvasWrapper, this.container.firstChild);

        // Glow layers
        const layers = document.createElement('div');
        layers.className = 'eb-layers';
        layers.innerHTML = '<div class="eb-glow-1"></div><div class="eb-glow-2"></div><div class="eb-background-glow"></div>';
        this.container.insertBefore(layers, this.container.firstChild);

        this.color = options.color || "#6366F1";
        this.speed = options.speed || 1;
        this.chaos = options.chaos || 0.12;
        this.borderRadius = options.borderRadius || 24;

        this.time = 0;
        this.lastFrameTime = 0;
        this.init();
    }

    random(x) {
        return (Math.sin(x * 12.9898) * 43758.5453) % 1;
    }

    noise2D(x, y) {
        const i = Math.floor(x);
        const j = Math.floor(y);
        const fx = x - i;
        const fy = y - j;
        const a = this.random(i + j * 57);
        const b = this.random(i + 1 + j * 57);
        const c = this.random(i + (j + 1) * 57);
        const d = this.random(i + 1 + (j + 1) * 57);
        const ux = fx * fx * (3.0 - 2.0 * fx);
        const uy = fy * fy * (3.0 - 2.0 * fy);
        return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
    }

    octavedNoise(x, octaves, lacunarity, gain, amplitude, frequency, time, seed, flatness) {
        let y = 0;
        let amp = amplitude;
        let freq = frequency;
        for (let i = 0; i < octaves; i++) {
            let oAmp = (i === 0) ? amp * flatness : amp;
            y += oAmp * this.noise2D(freq * x + seed * 100, time * freq * 0.3);
            freq *= lacunarity;
            amp *= gain;
        }
        return y;
    }

    getRoundedRectPoint(t, left, top, width, height, radius) {
        const sw = width - 2 * radius;
        const sh = height - 2 * radius;
        const arc = (Math.PI * radius) / 2;
        const perimeter = 2 * sw + 2 * sh + 4 * arc;
        const dist = t * perimeter;
        let acc = 0;

        if (dist <= acc + sw) return { x: left + radius + (dist - acc), y: top };
        acc += sw;
        if (dist <= acc + arc) return this.getCornerPoint(left + width - radius, top + radius, radius, -Math.PI / 2, Math.PI / 2, (dist - acc) / arc);
        acc += arc;
        if (dist <= acc + sh) return { x: left + width, y: top + radius + (dist - acc) };
        acc += sh;
        if (dist <= acc + arc) return this.getCornerPoint(left + width - radius, top + height - radius, radius, 0, Math.PI / 2, (dist - acc) / arc);
        acc += arc;
        if (dist <= acc + sw) return { x: left + width - radius - (dist - acc), y: top + height };
        acc += sw;
        if (dist <= acc + arc) return this.getCornerPoint(left + radius, top + height - radius, radius, Math.PI / 2, Math.PI / 2, (dist - acc) / arc);
        acc += arc;
        if (dist <= acc + sh) return { x: left, y: top + height - radius - (dist - acc) };
        acc += sh;
        return this.getCornerPoint(left + radius, top + radius, radius, Math.PI, Math.PI / 2, (dist - acc) / arc);
    }

    getCornerPoint(cx, cy, r, start, length, progress) {
        const angle = start + progress * length;
        return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    }

    init() {
        this.updateSize();
        window.addEventListener('resize', () => this.updateSize());
        this.animate(performance.now());
    }

    updateSize() {
        const rect = this.container.getBoundingClientRect();
        const offset = 60;
        this.width = rect.width + offset * 2;
        this.height = rect.height + offset * 2;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = this.width * dpr;
        this.canvas.height = this.height * dpr;
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;
        this.ctx.scale(dpr, dpr);
    }

    animate(currentTime) {
        if (!this.canvas) return;
        requestAnimationFrame((t) => this.animate(t));

        const deltaTime = (currentTime - this.lastFrameTime) / 1000;
        this.time += deltaTime * this.speed;
        this.lastFrameTime = currentTime;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.scale(dpr, dpr);

        this.ctx.strokeStyle = this.color;
        this.ctx.lineWidth = 1;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        const offset = 60;
        const bw = this.width - 2 * offset;
        const bh = this.height - 2 * offset;
        const r = Math.min(this.borderRadius, Math.min(bw, bh) / 2);
        const sampleCount = Math.floor((2 * (bw + bh) + 2 * Math.PI * r) / 2);

        this.ctx.beginPath();
        for (let i = 0; i <= sampleCount; i++) {
            const progress = i / sampleCount;
            const point = this.getRoundedRectPoint(progress, offset, offset, bw, bh, r);
            const xN = this.octavedNoise(progress * 8, 10, 1.6, 0.7, this.chaos, 10, this.time, 0, 0);
            const yN = this.octavedNoise(progress * 8, 10, 1.6, 0.7, this.chaos, 10, this.time, 1, 0);
            const dx = point.x + xN * 60;
            const dy = point.y + yN * 60;
            if (i === 0) this.ctx.moveTo(dx, dy);
            else this.ctx.lineTo(dx, dy);
        }
        this.ctx.closePath();
        this.ctx.stroke();
    }
}

/**
 * 7. TargetCursor - Premium GSAP cursor with snapping
 */
class TargetCursor {
    constructor(options = {}) {
        if (!GSAP) return;
        this.targetSelector = options.targetSelector || '.cursor-target';
        this.spinDuration = options.spinDuration || 2;
        this.hideDefaultCursor = options.hideDefaultCursor !== false;
        this.hoverDuration = options.hoverDuration || 0.2;
        this.parallaxOn = options.parallaxOn !== false;

        this.activeStrength = { current: 0 };
        this.targetCornerPositions = null;
        this.activeTarget = null;

        this.init();
    }

    init() {
        if (window.matchMedia("(pointer: coarse)").matches) return; // Skip on mobile

        this.wrapper = document.createElement('div');
        this.wrapper.className = 'target-cursor-wrapper';
        this.wrapper.innerHTML = `
            <div class="target-cursor-dot"></div>
            <div class="target-cursor-corner corner-tl"></div>
            <div class="target-cursor-corner corner-tr"></div>
            <div class="target-cursor-corner corner-br"></div>
            <div class="target-cursor-corner corner-bl"></div>
        `;
        document.body.appendChild(this.wrapper);
        this.wrapper.style.display = 'block';

        if (this.hideDefaultCursor) document.body.style.cursor = 'none';

        this.corners = this.wrapper.querySelectorAll('.target-cursor-corner');
        this.dot = this.wrapper.querySelector('.target-cursor-dot');

        GSAP.set(this.wrapper, {
            xPercent: -50,
            yPercent: -50,
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        });

        this.createSpinTimeline();

        window.addEventListener('mousemove', (e) => this.moveCursor(e.clientX, e.clientY));
        window.addEventListener('mouseover', (e) => this.handleOver(e));
        window.addEventListener('mousedown', () => this.handleDown());
        window.addEventListener('mouseup', () => this.handleUp());
    }

    createSpinTimeline() {
        if (this.spinTl) this.spinTl.kill();
        this.spinTl = GSAP.timeline({ repeat: -1 })
            .to(this.wrapper, { rotation: '+=360', duration: this.spinDuration, ease: 'none' });
    }

    moveCursor(x, y) {
        GSAP.to(this.wrapper, {
            x, y,
            duration: 0.1,
            ease: 'power3.out'
        });
    }

    handleOver(e) {
        const target = e.target.closest(this.targetSelector);
        if (!target || this.activeTarget === target) return;

        this.activeTarget = target;
        this.spinTl.pause();
        GSAP.set(this.wrapper, { rotation: 0 });

        const rect = target.getBoundingClientRect();
        const bw = 2; // borderWidth
        const cs = 12; // cornerSize

        this.targetCornerPositions = [
            { x: rect.left - bw, y: rect.top - bw },
            { x: rect.right + bw - cs, y: rect.top - bw },
            { x: rect.right + bw - cs, y: rect.bottom + bw - cs },
            { x: rect.left - bw, y: rect.bottom + bw - cs }
        ];

        GSAP.ticker.add(this.ticker = () => this.updateCorners());

        GSAP.to(this.activeStrength, {
            current: 1,
            duration: this.hoverDuration,
            ease: 'power2.out'
        });

        target.addEventListener('mouseleave', () => this.handleLeave(), { once: true });
    }

    handleLeave() {
        GSAP.ticker.remove(this.ticker);
        this.activeTarget = null;
        this.targetCornerPositions = null;
        this.activeStrength.current = 0;

        const positions = [
            { x: -18, y: -18 },
            { x: 6, y: -18 },
            { x: 6, y: 6 },
            { x: -18, y: 6 }
        ];

        this.corners.forEach((corner, i) => {
            GSAP.to(corner, {
                x: positions[i].x,
                y: positions[i].y,
                duration: 0.3,
                ease: 'power3.out'
            });
        });

        this.spinTl.resume();
    }

    updateCorners() {
        if (!this.targetCornerPositions) return;
        const strength = this.activeStrength.current;
        const curX = GSAP.getProperty(this.wrapper, 'x');
        const curY = GSAP.getProperty(this.wrapper, 'y');

        this.corners.forEach((corner, i) => {
            const tx = this.targetCornerPositions[i].x - curX;
            const ty = this.targetCornerPositions[i].y - curY;
            const cx = GSAP.getProperty(corner, 'x');
            const cy = GSAP.getProperty(corner, 'y');

            GSAP.to(corner, {
                x: cx + (tx - cx) * strength,
                y: cy + (ty - cy) * strength,
                duration: (strength >= 0.99 && this.parallaxOn) ? 0.2 : 0,
                ease: 'power1.out',
                overwrite: 'auto'
            });
        });
    }

    handleDown() {
        GSAP.to(this.dot, { scale: 0.7, duration: 0.3 });
        GSAP.to(this.wrapper, { scale: 0.9, duration: 0.2 });
    }

    handleUp() {
        GSAP.to(this.dot, { scale: 1, duration: 0.3 });
        GSAP.to(this.wrapper, { scale: 1, duration: 0.2 });
    }
}

/**
 * 8. GridScan - Three.js shader plane
 */
/**
 * 8. Advanced GridScan - Infinite Tunnel Background
 */
class GridScan {
    constructor(containerId, options = {}) {
        if (!THREE) return;
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            sensitivity: options.sensitivity || 0.55,
            lineThickness: options.lineThickness || 1.2,
            linesColor: options.linesColor || '#392e4e',
            gridScale: options.gridScale || 0.2,
            scanColor: options.scanColor || '#FF9FFC',
            scanOpacity: options.scanOpacity || 0.6,
            noiseIntensity: options.noiseIntensity || 0.005,
            speed: options.speed || 1.0,
            ...options
        };

        this.lookTarget = new THREE.Vector2(0, 0);
        this.lookCurrent = new THREE.Vector2(0, 0);
        this.lookVel = new THREE.Vector2(0, 0);

        this.init();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        const vert = `
            varying vec2 vUv;
            void main(){
                vUv = uv;
                gl_Position = vec4(position.xy, 0.0, 1.0);
            }
        `;

        const frag = `
            precision highp float;
            uniform vec3 iResolution;
            uniform float iTime;
            uniform vec2 uLook;
            uniform float uLineThickness;
            uniform vec3 uLinesColor;
            uniform vec3 uScanColor;
            uniform float uGridScale;
            uniform float uScanOpacity;
            uniform float uNoise;
            uniform float uSpeed;
            varying vec2 vUv;

            void main() {
                vec2 p = (2.0 * (vUv * iResolution.xy) - iResolution.xy) / iResolution.y;
                
                // Vanishing point shifted by mouse
                vec2 vp = uLook * 0.5;
                vec2 q = p - vp;
                
                float angle = atan(q.y, q.x);
                float radius = length(q);
                
                // 4-plane tunnel logic
                float z = 1.0 / max(0.01, radius);
                float u = angle / 3.14159 * 2.0; // Map angle to [-1, 1] or similar
                
                // Quantize angle to 4 sharp planes
                float plane = floor(u + 0.5);
                float planeU = u - plane;
                
                // Infinite movement
                float timeZ = iTime * uSpeed;
                
                // Grid calculation
                vec2 gridUV = vec2(u * 2.0, z + timeZ);
                vec2 g = fract(gridUV / uGridScale);
                vec2 gl = smoothstep(0.0, uLineThickness * 0.1 * z, g);
                vec2 gr = smoothstep(1.0, 1.0 - uLineThickness * 0.1 * z, g);
                float line = 1.0 - min(gl.x, min(gl.y, min(gr.x, gr.y)));

                // Depth fade
                float fade = smoothstep(0.0, 0.8, radius) * exp(-radius * 0.2);
                
                // Scanning Pulse
                float scan = smoothstep(0.4, 0.5, fract(z * 0.1 - timeZ * 0.5)) * smoothstep(0.6, 0.5, fract(z * 0.1 - timeZ * 0.5));
                
                vec3 color = uLinesColor * line * fade;
                color += uScanColor * scan * uScanOpacity * fade;
                
                // Noise
                float n = fract(sin(dot(vUv + vec2(iTime), vec2(12.9898,78.233))) * 43758.5453);
                color += (n - 0.5) * uNoise;

                gl_FragColor = vec4(color, 1.0);
            }
        `;

        this.material = new THREE.ShaderMaterial({
            uniforms: {
                iResolution: { value: new THREE.Vector3(this.container.clientWidth, this.container.clientHeight, 1) },
                iTime: { value: 0 },
                uLook: { value: new THREE.Vector2(0, 0) },
                uLineThickness: { value: this.options.lineThickness },
                uLinesColor: { value: new THREE.Color(this.options.linesColor) },
                uScanColor: { value: new THREE.Color(this.options.scanColor) },
                uGridScale: { value: this.options.gridScale },
                uScanOpacity: { value: this.options.scanOpacity },
                uNoise: { value: this.options.noiseIntensity },
                uSpeed: { value: this.options.speed }
            },
            vertexShader: vert,
            fragmentShader: frag,
            transparent: true
        });

        const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
        this.scene.add(quad);

        this.addInteractivity();
        this.animate();
        window.addEventListener('resize', () => this.onResize());
    }

    addInteractivity() {
        window.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            this.lookTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.lookTarget.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        });
    }

    onResize() {
        const w = this.container.clientWidth;
        const h = this.container.clientHeight;
        this.renderer.setSize(w, h);
        this.material.uniforms.iResolution.value.set(w, h, 1);
    }

    smoothDamp(current, target, velRef, smoothTime, dt) {
        const omega = 2 / smoothTime;
        const x = omega * dt;
        const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
        const change = current - target;
        const temp = (velRef.v + omega * change) * dt;
        velRef.v = (velRef.v - omega * temp) * exp;
        return target + (change + temp) * exp;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const dt = 0.016;
        const now = performance.now() / 1000;

        const vX = { v: this.lookVel.x };
        const vY = { v: this.lookVel.y };
        this.lookCurrent.x = this.smoothDamp(this.lookCurrent.x, this.lookTarget.x, vX, 0.4, dt);
        this.lookCurrent.y = this.smoothDamp(this.lookCurrent.y, this.lookTarget.y, vY, 0.4, dt);
        this.lookVel.x = vX.v;
        this.lookVel.y = vY.v;

        this.material.uniforms.uLook.value.set(this.lookCurrent.x, this.lookCurrent.y);
        this.material.uniforms.iTime.value = now;

        this.renderer.render(this.scene, this.camera);
    }
}

/**
 * 9. Hyperspeed - Three.js light trails
 */
class Hyperspeed {
    constructor(containerId, options = {}) {
        if (!THREE) return;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.options = {
            fov: 90,
            distortion: 'turbulentDistortion',
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            ...options
        };
        this.init();
    }

    init() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.offsetWidth, this.container.offsetHeight);
        this.container.appendChild(this.renderer.domElement);

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(this.options.fov, this.container.offsetWidth / this.container.offsetHeight, 0.1, 10000);
        this.camera.position.z = 5;
        this.camera.position.y = 1;

        this.clock = new THREE.Clock();

        // Light Trails
        const count = 100;
        const geometry = new THREE.BoxGeometry(0.1, 0.1, 10);
        const material = new THREE.MeshBasicMaterial({ color: 0x6366F1, transparent: true, opacity: 0.6 });
        this.trails = new THREE.InstancedMesh(geometry, material, count);

        const dummy = new THREE.Object3D();
        for (let i = 0; i < count; i++) {
            dummy.position.set(
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 50,
                -Math.random() * 500
            );
            dummy.updateMatrix();
            this.trails.setMatrixAt(i, dummy.matrix);
        }
        this.scene.add(this.trails);

        this.animate();
        window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
        this.renderer.setSize(this.container.offsetWidth, this.container.offsetHeight);
        this.camera.aspect = this.container.offsetWidth / this.container.offsetHeight;
        this.camera.updateProjectionMatrix();
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const time = this.clock.getElapsedTime();

        const dummy = new THREE.Object3D();
        const matrix = new THREE.Matrix4();
        for (let i = 0; i < 100; i++) {
            this.trails.getMatrixAt(i, matrix);
            matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
            dummy.position.z += 5; // Move towards camera
            if (dummy.position.z > 10) dummy.position.z = -500;
            dummy.updateMatrix();
            this.trails.setMatrixAt(i, dummy.matrix);
        }
        this.trails.instanceMatrix.needsUpdate = true;

        this.renderer.render(this.scene, this.camera);
    }
}

/**
 * Initialize components based on page data attributes
 */
document.addEventListener('DOMContentLoaded', () => {
    // Inject vfx.css if not present
    if (!document.querySelector('link[href="vfx.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'vfx.css';
        document.head.appendChild(link);
    }

    // 1. ClickSpark (Global)
    new ClickSpark({ sparkColor: "#6366F1" });

    // 2. ShuffleText (Any element with [data-vfx="shuffle"])
    document.querySelectorAll('[data-vfx="shuffle"]').forEach(el => {
        new ShuffleText(el);
    });

    // 3. Galaxy (Any element with id="vfx-galaxy")
    if (document.getElementById('vfx-galaxy')) {
        new GalaxyBackground('vfx-galaxy');
    }

    // 4. LaserFlow (Any element with id="vfx-laserflow")
    if (document.getElementById('vfx-laserflow')) {
        new LaserFlow('vfx-laserflow');
    }

    // 5. Antigravity (Any element with id="vfx-antigravity")
    if (document.getElementById('vfx-antigravity')) {
        new AntigravityParticles('vfx-antigravity');
    }

    // 6. ElectricBorder (Any element with [data-vfx="electric"])
    document.querySelectorAll('[data-vfx="electric"]').forEach(el => {
        new ElectricBorder(el);
    });

    // 7. TargetCursor (Global)
    new TargetCursor({ targetSelector: '.cursor-target, a, button' });

    // 8. GridScan (Any element with id="vfx-gridscan" or id="hero-bg-grid")
    if (document.getElementById('vfx-gridscan')) {
        new GridScan('vfx-gridscan');
    }
    if (document.getElementById('hero-bg-grid')) {
        new GridScan('hero-bg-grid', {
            gridScale: 0.2,
            lineThickness: 1.2,
            scanColor: '#FF9FFC',
            scanOpacity: 0.4
        });
    }

    // 9. Hyperspeed (Any element with id="vfx-hyperspeed")
    if (document.getElementById('vfx-hyperspeed')) {
        new Hyperspeed('vfx-hyperspeed');
    }

    // 10. CinematicLine (Any element with id="vfx-cinematic-line")
    if (document.getElementById('vfx-cinematic-line')) {
        new CinematicLine('vfx-cinematic-line');
    }
});

/**
 * 10. CinematicLine - Vertical energy line with moving pulses
 */
class CinematicLine {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        this.pulses = [];
        this.sparkles = [];
        this.lastTime = 0;

        this.onResize();
        this.init();
        window.addEventListener('resize', () => this.onResize());
        requestAnimationFrame((t) => this.animate(t));
    }

    init() {
        // Initial pulses
        for (let i = 0; i < 3; i++) {
            this.addPulse();
        }
    }

    onResize() {
        this.width = this.container.clientWidth;
        this.height = this.container.clientHeight;
        this.canvas.width = this.width * window.devicePixelRatio;
        this.canvas.height = this.height * window.devicePixelRatio;
        this.canvas.style.width = this.width + 'px';
        this.canvas.style.height = this.height + 'px';
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    addPulse() {
        this.pulses.push({
            y: this.height + Math.random() * 200,
            speed: 2 + Math.random() * 3,
            length: 100 + Math.random() * 200,
            opacity: 0.3 + Math.random() * 0.7,
            width: 2 + Math.random() * 4
        });
    }

    animate(time) {
        const deltaTime = time - this.lastTime;
        this.lastTime = time;

        this.ctx.clearRect(0, 0, this.width, this.height);

        const centerX = this.width / 2;

        // Base Line Glow
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, 'rgba(124, 58, 237, 0)');
        gradient.addColorStop(0.2, 'rgba(124, 58, 237, 0.5)');
        gradient.addColorStop(0.5, 'rgba(56, 189, 248, 0.8)');
        gradient.addColorStop(0.8, 'rgba(124, 58, 237, 0.5)');
        gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');

        this.ctx.beginPath();
        this.ctx.strokeStyle = gradient;
        this.ctx.lineWidth = 1;
        this.ctx.moveTo(centerX, 0);
        this.ctx.lineTo(centerX, this.height);
        this.ctx.stroke();

        // Moving Pulses (Bottom to Top)
        this.pulses.forEach((pulse, index) => {
            pulse.y -= pulse.speed;

            if (pulse.y < -pulse.length) {
                this.pulses.splice(index, 1);
                this.addPulse();
                return;
            }

            const pGradient = this.ctx.createLinearGradient(0, pulse.y, 0, pulse.y + pulse.length);
            pGradient.addColorStop(0, 'rgba(56, 189, 248, 0)');
            pGradient.addColorStop(0.5, `rgba(167, 139, 250, ${pulse.opacity})`);
            pGradient.addColorStop(1, 'rgba(56, 189, 248, 0)');

            this.ctx.beginPath();
            this.ctx.strokeStyle = pGradient;
            this.ctx.lineWidth = pulse.width;
            this.ctx.lineCap = 'round';
            this.ctx.moveTo(centerX, pulse.y);
            this.ctx.lineTo(centerX, pulse.y + pulse.length);
            this.ctx.stroke();

            // Glow effect for some pulses
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = 'rgba(167, 139, 250, 0.5)';
            this.ctx.stroke();
            this.ctx.shadowBlur = 0;
        });

        // Occasional sparkles/particles
        if (Math.random() > 0.9) {
            this.sparkles.push({
                x: centerX + (Math.random() - 0.5) * 4,
                y: this.height,
                vy: -Math.random() * 2 - 1,
                vx: (Math.random() - 0.5) * 0.5,
                life: 1.0,
                size: Math.random() * 2
            });
        }

        this.sparkles.forEach((s, i) => {
            s.x += s.vx;
            s.y += s.vy;
            s.life -= 0.01;
            if (s.life <= 0) {
                this.sparkles.splice(i, 1);
                return;
            }
            this.ctx.fillStyle = `rgba(167, 139, 250, ${s.life})`;
            this.ctx.beginPath();
            this.ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        requestAnimationFrame((t) => this.animate(t));
    }
}
