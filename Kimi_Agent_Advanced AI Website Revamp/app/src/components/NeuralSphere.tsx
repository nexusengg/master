import { useEffect, useRef } from 'react';

type Vec3 = {
  x: number;
  y: number;
  z: number;
};

function rotatePoint(point: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const sinX = Math.sin(rx);
  const cosX = Math.cos(rx);
  const sinY = Math.sin(ry);
  const cosY = Math.cos(ry);
  const sinZ = Math.sin(rz);
  const cosZ = Math.cos(rz);

  let x = point.x;
  let y = point.y * cosX - point.z * sinX;
  let z = point.y * sinX + point.z * cosX;

  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;
  x = x1;
  z = z1;

  const x2 = x * cosZ - y * sinZ;
  const y2 = x * sinZ + y * cosZ;

  return { x: x2, y: y2, z };
}

function projectPoint(point: Vec3, cx: number, cy: number, focal: number) {
  const depth = focal / (focal - point.z);
  return {
    x: cx + point.x * depth,
    y: cy + point.y * depth,
    scale: depth,
  };
}

export default function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const prefersReducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const state = {
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      time: 0,
    };

    const particles = Array.from({ length: isMobile ? 16 : 28 }, (_, index) => ({
      theta: (index / 28) * Math.PI * 2,
      phi: ((index % 7) / 7) * Math.PI - Math.PI / 2,
      speed: 0.002 + (index % 5) * 0.00035,
      radius: 0.72 + (index % 4) * 0.04,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (event: MouseEvent) => {
      state.targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      state.targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      state.targetMouseX = (touch.clientX / window.innerWidth - 0.5) * 2;
      state.targetMouseY = (touch.clientY / window.innerHeight - 0.5) * 2;
    };

    const drawSphere = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const cx = width * (isMobile ? 0.52 : 0.56);
      const cy = height * 0.5;
      const radius = Math.min(width, height) * (isMobile ? 0.17 : 0.2);
      const focal = radius * 3.2;

      const rx = 0.45 + state.time * 0.18 + state.mouseY * 0.35;
      const ry = 0.7 + state.time * 0.22 + state.mouseX * 0.45;
      const rz = state.time * 0.12 + state.mouseX * 0.14;

      context.clearRect(0, 0, width, height);

      const outerGlow = context.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius * 2.8);
      outerGlow.addColorStop(0, 'rgba(120, 160, 255, 0.22)');
      outerGlow.addColorStop(0.35, 'rgba(72, 104, 191, 0.12)');
      outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context.fillStyle = outerGlow;
      context.beginPath();
      context.arc(cx, cy, radius * 2.6, 0, Math.PI * 2);
      context.fill();

      const core = context.createRadialGradient(
        cx - radius * 0.2,
        cy - radius * 0.2,
        radius * 0.12,
        cx,
        cy,
        radius * 1.4
      );
      core.addColorStop(0, 'rgba(255,255,255,0.95)');
      core.addColorStop(0.22, 'rgba(159, 186, 255, 0.38)');
      core.addColorStop(0.6, 'rgba(62, 86, 178, 0.18)');
      core.addColorStop(1, 'rgba(3, 7, 20, 0.05)');
      context.fillStyle = core;
      context.beginPath();
      context.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      context.fill();

      context.save();
      context.globalCompositeOperation = 'lighter';

      const drawPolyline = (points: Vec3[], stroke: string, lineWidth: number) => {
        context.beginPath();
        let started = false;

        points.forEach((point) => {
          const rotated = rotatePoint(point, rx, ry, rz);
          const projected = projectPoint(rotated, cx, cy, focal);
          if (!started) {
            context.moveTo(projected.x, projected.y);
            started = true;
          } else {
            context.lineTo(projected.x, projected.y);
          }
        });

        context.strokeStyle = stroke;
        context.lineWidth = lineWidth;
        context.stroke();
      };

      for (let latitude = -4; latitude <= 4; latitude += 1) {
        const phi = (latitude / 5) * (Math.PI / 2);
        const line: Vec3[] = [];
        for (let step = 0; step <= 56; step += 1) {
          const theta = (step / 56) * Math.PI * 2;
          line.push({
            x: radius * Math.cos(phi) * Math.cos(theta),
            y: radius * Math.sin(phi),
            z: radius * Math.cos(phi) * Math.sin(theta),
          });
        }
        drawPolyline(line, 'rgba(233, 240, 255, 0.09)', 1);
      }

      for (let longitude = 0; longitude < 12; longitude += 1) {
        const theta = (longitude / 12) * Math.PI * 2;
        const line: Vec3[] = [];
        for (let step = -24; step <= 24; step += 1) {
          const phi = (step / 24) * (Math.PI / 2);
          line.push({
            x: radius * Math.cos(phi) * Math.cos(theta),
            y: radius * Math.sin(phi),
            z: radius * Math.cos(phi) * Math.sin(theta),
          });
        }
        drawPolyline(line, 'rgba(156, 182, 255, 0.08)', 1);
      }

      particles.forEach((particle, index) => {
        const theta = particle.theta + state.time * particle.speed * 1.4;
        const phi = particle.phi + Math.sin(state.time * 0.35 + index) * 0.08;
        const point: Vec3 = {
          x: radius * particle.radius * Math.cos(phi) * Math.cos(theta),
          y: radius * particle.radius * Math.sin(phi),
          z: radius * particle.radius * Math.cos(phi) * Math.sin(theta),
        };

        const rotated = rotatePoint(point, rx, ry, rz);
        const projected = projectPoint(rotated, cx, cy, focal);
        const size = Math.max(1.1, 3 * projected.scale);
        context.fillStyle = 'rgba(255,255,255,0.85)';
        context.beginPath();
        context.arc(projected.x, projected.y, size, 0, Math.PI * 2);
        context.fill();
      });

      context.restore();
    };

    resize();
    drawSphere();

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      if (!prefersReducedMotion && !isMobile) {
        state.mouseX += (state.targetMouseX - state.mouseX) * 0.045;
        state.mouseY += (state.targetMouseY - state.mouseY) * 0.045;
      } else {
        state.mouseX = 0;
        state.mouseY = 0;
      }

      state.time += 0.016;
      drawSphere();
    };

    if (!prefersReducedMotion && !isMobile) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove, { passive: true });
    }
    window.addEventListener('resize', resize);

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
