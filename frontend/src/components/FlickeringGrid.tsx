"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

interface FlickeringGridProps {
  className?: string;
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  /** Hex or rgb()/rgba() string. */
  color?: string;
  maxOpacity?: number;
  text?: string;
  fontSize?: number;
  fontWeight?: number | string;
}

function hexToRgb(hex: string): string {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

/** Normalizes hex/rgb/rgba input down to an "r, g, b" triplet so the draw
 * loop can cheaply interpolate opacity without re-parsing every frame. */
function toRgbTriplet(color: string): string {
  if (color.startsWith("#")) return hexToRgb(color);
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (match) {
    const parts = match[1].split(",").map((p) => p.trim());
    return parts.slice(0, 3).join(", ");
  }
  return color;
}

/** Animated grid of squares that flicker in and out, with an optional
 * words traced by boosting the opacity of squares that fall inside the
 * text's rendered glyph shapes — same technique as the reference
 * flickering-footer component, ported off its color-bits/clsx deps. */
export default function FlickeringGrid({
  className = "",
  squareSize = 3,
  gridGap = 3,
  flickerChance = 0.2,
  color = "#B4B4B4",
  maxOpacity = 0.15,
  text = "",
  fontSize = 140,
  fontWeight = 600,
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(false);

  const rgb = useMemo(() => toRgbTriplet(color), [color]);

  const drawGrid = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      cols: number,
      rows: number,
      squares: Float32Array,
      dpr: number
    ) => {
      ctx.clearRect(0, 0, width, height);

      let maskCtx: CanvasRenderingContext2D | null = null;
      if (text) {
        const maskCanvas = document.createElement("canvas");
        maskCanvas.width = width;
        maskCanvas.height = height;
        maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
        if (maskCtx) {
          maskCtx.save();
          maskCtx.scale(dpr, dpr);
          maskCtx.fillStyle = "#fff";
          // Canvas can't resolve var(--font-display) inside a font
          // shorthand, so read the resolved font stack from the DOM first
          // (next/font registers the real generated family name on
          // :root) and hand canvas a literal string instead.
          const displayFont =
            getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() ||
            "system-ui, -apple-system, sans-serif";

          // Shrink to fit: fontSize is a ceiling for large/desktop
          // containers, not a fixed value — on a narrow mobile footer the
          // full string at that size runs wider than the canvas and gets
          // clipped at both edges. Step down until it fits with a little
          // breathing room, floor at 16px so it never disappears.
          const maxTextWidth = width / dpr - 32;
          let fitted = fontSize;
          maskCtx.font = `${fontWeight} ${fitted}px ${displayFont}`;
          while (fitted > 16 && maskCtx.measureText(text).width > maxTextWidth) {
            fitted -= 2;
            maskCtx.font = `${fontWeight} ${fitted}px ${displayFont}`;
          }

          maskCtx.textAlign = "center";
          maskCtx.textBaseline = "middle";
          maskCtx.fillText(text, width / (2 * dpr), height / (2 * dpr));
          maskCtx.restore();
        }
      }

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * (squareSize + gridGap) * dpr;
          const y = j * (squareSize + gridGap) * dpr;
          const w = squareSize * dpr;
          const h = squareSize * dpr;

          let hasText = false;
          if (maskCtx) {
            const data = maskCtx.getImageData(x, y, w, h).data;
            for (let k = 3; k < data.length; k += 4) {
              if (data[k] > 0) {
                hasText = true;
                break;
              }
            }
          }

          const opacity = squares[i * rows + j];
          const finalOpacity = hasText ? Math.min(1, opacity * 3 + 0.4) : opacity;

          ctx.fillStyle = `rgba(${rgb}, ${finalOpacity})`;
          ctx.fillRect(x, y, w, h);
        }
      }
    },
    [rgb, squareSize, gridGap, text, fontSize, fontWeight]
  );

  const setupCanvas = useCallback(
    (canvas: HTMLCanvasElement, width: number, height: number) => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const cols = Math.ceil(width / (squareSize + gridGap));
      const rows = Math.ceil(height / (squareSize + gridGap));

      const squares = new Float32Array(cols * rows);
      for (let i = 0; i < squares.length; i++) {
        squares[i] = Math.random() * maxOpacity;
      }

      return { cols, rows, squares, dpr };
    },
    [squareSize, gridGap, maxOpacity]
  );

  const updateSquares = useCallback(
    (squares: Float32Array, deltaTime: number) => {
      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < flickerChance * deltaTime) {
          squares[i] = Math.random() * maxOpacity;
        }
      }
    },
    [flickerChance, maxOpacity]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let gridParams: ReturnType<typeof setupCanvas>;

    const updateCanvasSize = () => {
      const { width, height } = container.getBoundingClientRect();
      gridParams = setupCanvas(canvas, Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
    };

    updateCanvasSize();

    const redraw = () =>
      drawGrid(ctx, canvas.width, canvas.height, gridParams.cols, gridParams.rows, gridParams.squares, gridParams.dpr);

    let lastTime = 0;
    const animate = (time: number) => {
      if (!isInViewRef.current) {
        raf = requestAnimationFrame(animate);
        return;
      }
      const deltaTime = lastTime ? (time - lastTime) / 1000 : 0;
      lastTime = time;
      updateSquares(gridParams.squares, deltaTime);
      redraw();
      raf = requestAnimationFrame(animate);
    };

    const ro = new ResizeObserver(() => {
      updateCanvasSize();
      redraw();
    });
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      isInViewRef.current = entry.isIntersecting;
    }, { threshold: 0 });
    io.observe(canvas);

    if (prefersReducedMotion) {
      redraw();
    } else {
      raf = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setupCanvas, updateSquares, drawGrid]);

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
