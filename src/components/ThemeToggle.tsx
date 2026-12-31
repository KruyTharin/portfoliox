import { useCallback, useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme";

type Motion = "blink" | "look" | "stretch" | "fly";

function drawOwl(pen: CanvasRenderingContext2D, motion: Motion, progress: number) {
  const arc = Math.sin(progress * Math.PI);
  const flying = motion === "fly";
  const lift = flying ? 10 * arc ** 1.5 : 0;
  const flap = flying
    ? arc * (1.2 + 0.85 * Math.sin(progress * 4 * Math.PI))
    : motion === "stretch" ? arc * 0.9 : 0;
  const glance = motion === "look" ? Math.sin(progress * 2 * Math.PI) * arc : 0;
  const blink = motion === "blink" ? arc : 0;

  function line(path: string) {
    pen.stroke(new Path2D(path));
  }

  function circle(x: number, y: number, radius: number) {
    pen.beginPath();
    pen.arc(x, y, radius, 0, Math.PI * 2);
    pen.stroke();
  }

  pen.clearRect(0, 0, 100, 80);
  pen.save();
  pen.lineCap = "round";
  pen.lineJoin = "round";
  pen.lineWidth = 1.25;
  pen.strokeStyle = "#888";
  line("M20 71 Q49 66 80 70 M66 69 L73 63 M31 69 L25 64");

  pen.translate(50 + lift * Math.sin(progress * 2 * Math.PI), 44 - lift);
  if (flying) pen.rotate(0.12 * Math.sin(progress * 2 * Math.PI));
  line("M-12 5 Q-12 21 0 21 Q12 21 12 5");
  line("M-8 10 Q-5 14 -2 10 M2 10 Q5 14 8 10 M-3 16 Q0 20 3 16");
  for (const side of [-1, 1]) {
    pen.save();
    pen.scale(side, 1);
    line("M5 20 Q4 23 5 25 M8 19 Q7 22 8 25 M10 19 Q11 22 11 25");
    pen.translate(13, 3);
    pen.rotate(-flap);
    line("M0 0 Q13 3 8 20 L5 16 L3 18 Q-3 11 0 0");
    line("M3 5 Q7 9 6 14 M2 9 L3 13");
    pen.restore();
  }

  pen.rotate(glance * 0.27);
  line("M-22 -20 L-23 -32 L-11 -27 Q0 -31 11 -27 L23 -32 L22 -20 Q30 5 0 7 Q-30 5 -22 -20Z");
  for (const x of [-10, 10]) {
    circle(x, -11, 9);
    pen.beginPath();
    pen.ellipse(x + glance * 3, -11, 4, 4 * (1 - blink), 0, 0, Math.PI * 2);
    pen.stroke();
    if (blink < 0.5) circle(x + glance * 3, -11, 1.5);
  }
  line("M-3 -4 L0 -6 L3 -4 L0 1Z");
  pen.restore();
}

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const animateOwl = useCallback((motion: Motion) => {
    const pen = canvas.current?.getContext("2d");
    if (!pen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (motion !== "fly" && frame.current) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const duration = { blink: 220, look: 1900, stretch: 850, fly: 950 }[motion];
    const animate = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      drawOwl(pen, motion, progress);
      frame.current = progress < 1 ? requestAnimationFrame(animate) : 0;
    };
    frame.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const pen = canvas.current?.getContext("2d");
    if (!pen) return;
    pen.setTransform(3, 0, 0, 3, 0, 0);
    drawOwl(pen, "blink", 0);

    const idleMotions: Motion[] = ["look", "blink", "stretch", "blink"];
    let next = 0;
    let timer = 0;
    function idle() {
      if (!document.hidden) {
        animateOwl(idleMotions[next]);
        next = (next + 1) % idleMotions.length;
      }
      timer = window.setTimeout(idle, 2500 + Math.random() * 2000);
    }

    timer = window.setTimeout(idle, 650);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [animateOwl]);

  return (
    <button
      className="theme-owl"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") animateOwl("stretch");
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) animateOwl("stretch");
      }}
      onClick={() => {
        toggleTheme();
        animateOwl("fly");
      }}
    >
      <span className="owl-hint" aria-hidden="true">
        Switch to {isDark ? "light" : "dark"} mode
      </span>
      <canvas ref={canvas} width={300} height={240} aria-hidden="true" />
    </button>
  );
}
