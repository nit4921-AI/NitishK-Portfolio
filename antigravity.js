// Antigravity Particle Background Effect
// Simplified version without Three.js modules for easy integration

class AntigravityBackground {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            count: options.count || 200,
            magnetRadius: options.magnetRadius || 100,
            ringRadius: options.ringRadius || 80,
            waveSpeed: options.waveSpeed || 0.02,
            waveAmplitude: options.waveAmplitude || 10,
            particleSize: options.particleSize || 2,
            lerpSpeed: options.lerpSpeed || 0.08,
            color: options.color || '#5227FF',
            glowColor: options.glowColor || 'rgba(82, 39, 255, 0.6)',
            autoAnimate: options.autoAnimate !== false
        };

        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        this.mouse = { x: 0, y: 0 };
        this.virtualMouse = { x: 0, y: 0 };
        this.lastMouseTime = 0;
        this.particles = [];

        this.init();
        this.createParticles();
        this.addEventListeners();
        this.animate();
    }

    init() {
        this.resize();
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '0';
    }

    createParticles() {
        const { width, height } = this.canvas;
        
        for (let i = 0; i < this.options.count; i++) {
            this.particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: 0,
                vy: 0,
                originalX: Math.random() * width,
                originalY: Math.random() * height,
                size: this.options.particleSize * (0.5 + Math.random() * 0.5),
                phase: Math.random() * Math.PI * 2,
                speed: 0.5 + Math.random() * 0.5,
                angle: 0
            });
        }
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('resize', () => this.resize());
    }

    onMouseMove(event) {
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = event.clientX - rect.left;
        this.mouse.y = event.clientY - rect.top;
        this.lastMouseTime = Date.now();
    }

    resize() {
        const rect = this.container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const { width, height } = this.canvas;
        const { ctx } = this;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Auto-animate when mouse is idle
        let targetX = this.mouse.x;
        let targetY = this.mouse.y;

        if (this.options.autoAnimate && Date.now() - this.lastMouseTime > 2000) {
            const time = Date.now() * 0.001;
            targetX = width / 2 + Math.sin(time * 0.5) * (width / 4);
            targetY = height / 2 + Math.cos(time * 0.3) * (height / 4);
        }

        // Smooth mouse movement
        this.virtualMouse.x += (targetX - this.virtualMouse.x) * 0.1;
        this.virtualMouse.y += (targetY - this.virtualMouse.y) * 0.1;

        const mouseX = this.virtualMouse.x;
        const mouseY = this.virtualMouse.y;
        const time = Date.now() * 0.001;

        this.particles.forEach(particle => {
            const dx = particle.x - mouseX;
            const dy = particle.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            let targetX = particle.originalX;
            let targetY = particle.originalY;

            if (dist < this.options.magnetRadius) {
                // Calculate angle to mouse
                const angle = Math.atan2(dy, dx);
                particle.angle = angle;

                // Add wave effect
                const wave = Math.sin(time * this.options.waveSpeed * particle.speed + particle.phase) * 
                    this.options.waveAmplitude;

                // Position on ring around mouse
                const ringDist = this.options.ringRadius + wave;
                targetX = mouseX + Math.cos(angle) * ringDist;
                targetY = mouseY + Math.sin(angle) * ringDist;
            }

            // Lerp to target position
            particle.x += (targetX - particle.x) * this.options.lerpSpeed;
            particle.y += (targetY - particle.y) * this.options.lerpSpeed;

            // Calculate distance from ring for scaling
            const currentDist = Math.sqrt(
                Math.pow(particle.x - mouseX, 2) + 
                Math.pow(particle.y - mouseY, 2)
            );
            const distFromRing = Math.abs(currentDist - this.options.ringRadius);
            let scale = 1 - (distFromRing / 50);
            scale = Math.max(0.3, Math.min(1, scale));

            // Pulse effect
            const pulse = 0.8 + Math.sin(time * 3 + particle.phase) * 0.2;
            const finalSize = particle.size * scale * pulse;

            // Draw particle with glow
            const inRing = dist < this.options.magnetRadius;
            
            if (inRing) {
                // Glow effect
                ctx.shadowBlur = 15;
                ctx.shadowColor = this.options.glowColor;
            } else {
                ctx.shadowBlur = 5;
                ctx.shadowColor = this.options.color;
            }

            ctx.fillStyle = this.options.color;
            ctx.beginPath();
            
            // Draw capsule shape
            ctx.save();
            ctx.translate(particle.x, particle.y);
            if (inRing) {
                ctx.rotate(particle.angle + Math.PI / 2);
            }
            ctx.fillRect(-finalSize / 2, -finalSize * 2, finalSize, finalSize * 4);
            ctx.restore();
        });

        ctx.shadowBlur = 0;
    }

    destroy() {
        window.removeEventListener('mousemove', this.onMouseMove);
        window.removeEventListener('resize', this.resize);
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Make it globally available
window.AntigravityBackground = AntigravityBackground;

