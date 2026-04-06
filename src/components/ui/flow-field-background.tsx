import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface NeuralBackgroundProps {
  className?: string;
  /**
   * Color of the particles. 
   * Defaults to a cyan/indigo mix if not specified.
   */
  color?: string;
  /**
   * The opacity of the trails (0.0 to 1.0).
   * Lower = longer trails. Higher = shorter trails.
   * Default: 0.1
   */
  trailOpacity?: number;
  /**
   * Number of particles. Default: 800
   */
  particleCount?: number;
  /**
   * Speed multiplier. Default: 1
   */
  speed?: number;
}

export default function NeuralBackground({
  className,
  color = "#6366f1", // Default Indigo
  trailOpacity = 0.15,
  particleCount = 600,
  speed = 1,
}: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // --- CONFIGURATION ---
    let width = container.clientWidth;
    let height = container.clientHeight;
    let particles: Particle[] = [];
    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000 }; // Start off-screen

    // --- PARTICLE CLASS ---
    class Particle {
  x: number; y: number;
  prevX: number; prevY: number;  // ← add these
  vx: number; vy: number;
  age: number; life: number;

  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.prevX = this.x;           // ← init
    this.prevY = this.y;           // ← init
    this.vx = 0; this.vy = 0;
    this.age = 0;
    this.life = Math.random() * 200 + 100;
  }

  update() {
    this.prevX = this.x;           // ← save before moving
    this.prevY = this.y;

    const angle = (Math.cos(this.x * 0.005) + Math.sin(this.y * 0.005)) * Math.PI;
    this.vx += Math.cos(angle) * 0.2 * speed;
    this.vy += Math.sin(angle) * 0.2 * speed;

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const interactionRadius = 150;
    if (distance < interactionRadius) {
      const force = (interactionRadius - distance) / interactionRadius;
      this.vx -= dx * force * 0.05;
      this.vy -= dy * force * 0.05;
    }

    this.x += this.vx; this.y += this.vy;
    this.vx *= 0.95; this.vy *= 0.95;
    this.age++;
    if (this.age > this.life) this.reset();

    // 6. Wrap around screen
      if (this.x < 0) { this.x = width;  this.prevX = this.x; this.prevY = this.y; }
      if (this.x > width) { this.x = 0;  this.prevX = this.x; this.prevY = this.y; }
      if (this.y < 0) { this.y = height; this.prevX = this.x; this.prevY = this.y; }
      if (this.y > height) { this.y = 0; this.prevX = this.x; this.prevY = this.y; }
  }

  reset() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.prevX = this.x;           // ← reset these too
    this.prevY = this.y;
    this.vx = 0; this.vy = 0;
    this.age = 0;
    this.life = Math.random() * 200 + 100;
  }

  draw(context: CanvasRenderingContext2D) {
    const alpha = (1 - Math.abs((this.age / this.life) - 0.5) * 2) * 0.6;
    context.globalAlpha = alpha;
    context.strokeStyle = color;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(this.prevX, this.prevY); // ← draw line from prev to current
    context.lineTo(this.x, this.y);
    context.stroke();
  }
}

    // --- INITIALIZATION ---
    // In init(), clear the canvas after scaling:
      const init = () => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.clearRect(0, 0, width, height); // ← add this

        particles = [];
        for (let i = 0; i < particleCount; i++) {
          particles.push(new Particle());
        }
      };

    // --- ANIMATION LOOP ---
    const animate = () => {
      // "Fade" effect: Instead of clearing the canvas, we draw a semi-transparent rect
      // This creates the "Trails" look.
      // We use the background color of the parent or a dark overlay.
      // Assuming dark mode for this effect usually:
      ctx.fillStyle = `rgba(255, 255, 255, ${trailOpacity})`; 
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // --- EVENT LISTENERS ---
    const handleResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
        mouse.x = -1000;
        mouse.y = -1000;
    }

    // Start
    init();
    animate();

    window.addEventListener("resize", handleResize);
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, trailOpacity, particleCount, speed]);

  return (
    <div ref={containerRef} className={cn("relative w-full h-full bg-white overflow-hidden", className)}>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}