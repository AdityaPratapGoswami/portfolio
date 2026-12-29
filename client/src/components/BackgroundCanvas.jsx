import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

// instant: skip the loader and start as the settled grid (for pages without a loading screen)
const BackgroundCanvas = ({ onLoaded, className, instant = false }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dots = [];
        let mouse = { x: -1000, y: -1000 };
        let animationFrameId;

        // Animation State
        let phase = instant ? 'grid' : 'loading'; // loading, exploding, grid
        let explosionProgress = instant ? 1 : 0;

        // Configuration
        const spacing = 30;
        const dotSize = 1.5;
        const loaderDotSize = 4; // Prominent size for loader dots
        const influenceRadius = 100;
        const forceFactor = 0.5;
        const returnSpeed = 0.05;
        const explosionSpeed = 0.02;
        const loadingRadius = 60; // Slightly larger radius for 12 dots

        // Ripple: a soft wave that spreads through the grid from each click
        const rippleDuration = 1618;
        const rippleReach = 618; // px the wave travels before it has faded out
        const rippleBand = 90; // px either side of the wavefront that moves
        const ripplePush = 10; // px a dot is carried outwards at the crest
        let ripples = [];

        const createDots = () => {
            dots = [];
            const centerX = width / 2;
            const centerY = height / 2;

            // Create all grid dots
            for (let x = 0; x < width; x += spacing) {
                for (let y = 0; y < height; y += spacing) {
                    dots.push({
                        x: phase === 'grid' ? x : centerX, // Start at center for explosion effect, or at grid pos if already in grid phase
                        y: phase === 'grid' ? y : centerY,
                        originX: x,
                        originY: y,
                        vx: 0,
                        vy: 0,
                        isLoader: false, // Default to false
                        angle: 0,
                        orbitRadius: 0
                    });
                }
            }

            // Select 12 dots to be loader dots
            // We want them roughly distributed to cover the screen area when they explode
            // Let's pick dots closest to 12 specific points on the screen
            // We can use a grid of 3x4 or similar distribution
            const targets = [];
            // Create a 4x3 grid of targets (12 points)
            for (let i = 1; i <= 4; i++) {
                for (let j = 1; j <= 3; j++) {
                    targets.push({
                        x: (width * i) / 5,
                        y: (height * j) / 4
                    });
                }
            }

            targets.forEach((target, index) => {
                // Find closest dot to this target
                let closestDot = null;
                let minDist = Infinity;

                dots.forEach(dot => {
                    if (dot.isLoader) return; // Already selected
                    const dx = dot.originX - target.x;
                    const dy = dot.originY - target.y;
                    const dist = dx * dx + dy * dy;
                    if (dist < minDist) {
                        minDist = dist;
                        closestDot = dot;
                    }
                });

                if (closestDot) {
                    closestDot.isLoader = true;
                    // Assign angle for loading circle (0 to 2PI)
                    closestDot.angle = (index / targets.length) * Math.PI * 2;
                    closestDot.orbitRadius = loadingRadius;

                    // Set initial position to circle for loader dots ONLY if not in grid phase
                    if (phase !== 'grid') {
                        closestDot.x = centerX + Math.cos(closestDot.angle) * loadingRadius;
                        closestDot.y = centerY + Math.sin(closestDot.angle) * loadingRadius;
                    }
                }
            });
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            createDots();
        };

        const getThemeColor = (opacity = 1) => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            // Base alpha is 0.25 (dark) or 0.2 (light)
            const baseAlpha = isDark ? 0.25 : 0.2;
            const finalAlpha = baseAlpha * opacity;
            return isDark ? `rgba(255, 255, 255, ${finalAlpha})` : `rgba(0, 0, 0, ${finalAlpha})`;
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Check if mobile or touch device
            const isMobile = width < 768;
            const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const centerX = width / 2;
            const centerY = height / 2;

            if (phase === 'loading') {
                // No global rotation, each dot moves independently
                ctx.fillStyle = getThemeColor(1); // Full opacity for loader dots

                dots.forEach((dot) => {
                    if (dot.isLoader) {
                        // Gravity simulation:
                        // Top (3PI/2 or -PI/2): sin = -1 -> Fastest speed
                        // Bottom (PI/2): sin = 1 -> Slowest speed

                        const baseSpeed = 0.05;
                        const speedVariation = 0.02;

                        // Calculate speed based on current position
                        // We subtract because sin(PI/2) is 1 (bottom), where we want it slow
                        const currentSpeed = baseSpeed - Math.sin(dot.angle) * speedVariation;

                        // Update angle
                        dot.angle += currentSpeed;

                        // Keep angle normalized (optional but good practice)
                        if (dot.angle > Math.PI * 2) dot.angle -= Math.PI * 2;

                        // Fixed radius (perfect circle)
                        dot.x = centerX + Math.cos(dot.angle) * dot.orbitRadius;
                        dot.y = centerY + Math.sin(dot.angle) * dot.orbitRadius;

                        // Draw dot
                        ctx.beginPath();
                        ctx.arc(dot.x, dot.y, loaderDotSize, 0, Math.PI * 2);
                        ctx.fill();
                    }
                });

            } else if (phase === 'exploding') {
                explosionProgress += explosionSpeed;

                // Ease out cubic function for smooth explosion
                const ease = 1 - Math.pow(1 - explosionProgress, 3);

                if (explosionProgress >= 1) {
                    phase = 'grid';
                    explosionProgress = 1;
                }

                dots.forEach(dot => {
                    let startX, startY;
                    let currentSize = dotSize;

                    if (dot.isLoader) {
                        // Loader dots start from their current rotated position
                        // Note: dot.angle is now updated directly in the loop, so we use it as is
                        const currentAngle = dot.angle;
                        startX = centerX + Math.cos(currentAngle) * dot.orbitRadius;
                        startY = centerY + Math.sin(currentAngle) * dot.orbitRadius;
                        ctx.fillStyle = getThemeColor(1); // Full opacity

                        // Interpolate size from loaderDotSize to dotSize
                        currentSize = loaderDotSize + (dotSize - loaderDotSize) * ease;
                    } else {
                        // Other dots start from center
                        startX = centerX;
                        startY = centerY;
                        // Fade in: opacity goes from 0 to 1 based on progress
                        ctx.fillStyle = getThemeColor(explosionProgress);
                    }

                    dot.x = startX + (dot.originX - startX) * ease;
                    dot.y = startY + (dot.originY - startY) * ease;

                    // Draw dot
                    ctx.beginPath();
                    ctx.arc(dot.x, dot.y, currentSize, 0, Math.PI * 2);
                    ctx.fill();
                });

            } else if (phase === 'grid') {
                ctx.fillStyle = getThemeColor(1); // Full opacity

                const now = performance.now();
                ripples = ripples.filter((r) => now - r.start < rippleDuration);
                const waves = ripples.map((r) => {
                    const p = Math.max(0, now - r.start) / rippleDuration;
                    return { x: r.x, y: r.y, front: rippleReach * (1 - (1 - p) ** 2), fade: 1 - p };
                });

                dots.forEach(dot => {
                    // Calculate distance to mouse
                    const dx = mouse.x - dot.x;
                    const dy = mouse.y - dot.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    // Interaction - Only on desktop and non-touch
                    if (!isMobile && !isTouch && distance < influenceRadius) {
                        const angle = Math.atan2(dy, dx);
                        const force = (influenceRadius - distance) / influenceRadius;
                        const pushX = Math.cos(angle) * force * influenceRadius * forceFactor;
                        const pushY = Math.sin(angle) * force * influenceRadius * forceFactor;

                        dot.vx -= pushX * 0.1;
                        dot.vy -= pushY * 0.1;
                    }

                    // Return to origin (Spring force)
                    const dxOrigin = dot.originX - dot.x;
                    const dyOrigin = dot.originY - dot.y;

                    dot.vx += dxOrigin * returnSpeed;
                    dot.vy += dyOrigin * returnSpeed;

                    // Friction
                    dot.vx *= 0.8;
                    dot.vy *= 0.8;

                    // Update position
                    dot.x += dot.vx;
                    dot.y += dot.vy;

                    // The wave only shifts where a dot is drawn, never its physics
                    let drawX = dot.x;
                    let drawY = dot.y;
                    let size = dotSize;
                    waves.forEach((w) => {
                        const wx = dot.originX - w.x;
                        const wy = dot.originY - w.y;
                        const d = Math.hypot(wx, wy) || 1;
                        const off = Math.abs(d - w.front) / rippleBand;
                        if (off >= 1) return;
                        const crest = Math.cos(off * Math.PI / 2) ** 2 * w.fade;
                        drawX += (wx / d) * ripplePush * crest;
                        drawY += (wy / d) * ripplePush * crest;
                        size += dotSize * crest;
                    });

                    // Draw dot
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, size, 0, Math.PI * 2);
                    ctx.fill();
                });
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        const handleMouseMove = (e) => {
            // Optional: Also check here to avoid unnecessary updates
            const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            if (window.innerWidth < 768 || isTouch) return;

            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        // Covers the theme switch too, since that is a click
        const handleClick = (e) => {
            if (phase !== 'grid' || prefersReducedMotion()) return;
            let { clientX: x, clientY: y } = e;
            if (e.detail === 0) { // pressed from the keyboard: start at the control itself
                const r = e.target.getBoundingClientRect();
                x = r.left + r.width / 2;
                y = r.top + r.height / 2;
            }
            ripples = [...ripples.slice(-2), { x, y, start: performance.now() }];
        };

        const handleResize = () => {
            resize();
        };

        // Initialize
        resize();
        animate();

        // Start explosion after 2 seconds
        const explodeTimer = instant ? 0 : setTimeout(() => {
            phase = 'exploding';
            if (onLoaded) onLoaded();
        }, 2000);

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick);
            cancelAnimationFrame(animationFrameId);
            clearTimeout(explodeTimer);
        };
    }, [onLoaded, instant]);

    return <canvas id="background-canvas" ref={canvasRef} className={className}></canvas>;
};

export default BackgroundCanvas;
