import { useEffect, useRef } from "react";

// A quiet riverfront sketch, anchored to the bottom of the viewport.
export function Skyline() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const pen = context;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastDraw = 0;

    function resize() {
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      pen.scale(scale, scale);
      draw(motion.matches ? 0 : performance.now() / 1000);
    }

    function draw(time: number) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      pen.clearRect(0, 0, width, height);
      pen.strokeStyle = "#888";
      pen.lineWidth = 1.25;
      const shore = height * 0.75;
      const center = width * 0.84;
      const unit = height / 260;
      pen.beginPath();
      pen.arc(center, shore - 76 * unit, 42 * unit, 0, Math.PI * 2);
      pen.stroke();

      function line(...points: number[]) {
        pen.beginPath();
        pen.moveTo(points[0], points[1]);
        for (let i = 2; i < points.length; i += 2) {
          pen.lineTo(points[i], points[i + 1]);
        }
        pen.stroke();
      }

      pen.save();
      pen.translate(center, shore);
      pen.scale(unit, unit);
      for (const x of [-94, 0, 94]) {
        const top = x === 0 ? -92 : -54;
        line(x, top - 46, x, top);
        line(x - 12, top, x, top - 32, x + 12, top);
        for (let level = 0; level < 3; level++) {
          const y = top + level * 15;
          const span = 22 + level * 9;
          line(x - span, y + 12, x, y - 8, x + span, y + 12, x - span, y + 12);
        }
        for (const offset of [-24, -12, 12, 24]) {
          line(x + offset, top + 43, x + offset, 0);
        }
      }
      pen.restore();
      line(0, shore, width, shore);
      for (let i = 0; i < width; i += 13) {
        const y = shore + 6 + (i * 17 % (height - shore - 6));
        const drift = 6 * Math.sin(time * 0.8 + i * 0.03);
        const length = 12 + (i * 7 % 53) + 4 * Math.sin(time + y);
        line(i + drift, y, i + drift + length, y);
      }
      for (const [x, y] of [[-155, -122], [-190, -98], [-128, -145]]) {
        const left = center + (x + 32 * Math.sin(time * 0.25)) * unit;
        const top = shore + (y + 6 * Math.sin(time * 0.6 + x)) * unit;
        const wing = 4 + 3 * Math.sin(time * 3 + x);
        line(left, top, left + 8, top + wing, left + 15, top - 2);
      }
    }

    function animate(now: number) {
      if (now - lastDraw >= 1000 / 24) {
        draw(now / 1000);
        lastDraw = now;
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      if (motion.matches) draw(0);
      else frame = requestAnimationFrame(animate);
    }

    resize();
    updateMotion();
    motion.addEventListener("change", updateMotion);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="skyline" aria-hidden="true" />;
}
