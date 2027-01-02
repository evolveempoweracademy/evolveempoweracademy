"use client";

/*
 * Cabin To Sky Film Hero — optimized for Evolve & Empower Academy.
 * Serves local GOP-2 fast-seek H.264 MP4s (zero B-frames, tune=fastdecode)
 * and animates all titles strictly with GPU-composited transform & opacity
 * (zero per-frame CSS blur filters, zero grain overlay, zero Web Audio).
 */

import { Fragment, useEffect, useRef, useState, type RefObject } from "react";
import { ArrowRight } from "lucide-react";

const VIDEO_SRC = "/video/film.mp4";
const FIRST_STILL = "/video/film-first.webp";
const FINAL_STILL = "/video/film-final.webp";
const MOBILE = {
  src: "/video/film-phone.mp4",
  poster: "/video/film-first-phone.webp",
  x0: 560 / 1920,
  query: "(max-aspect-ratio: 3/5)",
};

/* Shared rAF scheduler: reads all geometry before writing any styles. */
type Scene = {
  read?: () => void;
  write: (now: number, dt: number) => boolean;
};

const entries = new Set<{ scene: Scene; active: boolean }>();
let raf = 0;
let last = 0;
let listening = false;

function tick(now: number) {
  raf = 0;
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
  last = now;
  let again = false;
  for (const e of entries) if (e.active) e.scene.read?.();
  for (const e of entries) if (e.active && e.scene.write(now, dt)) again = true;
  if (again) raf = requestAnimationFrame(tick);
  else last = 0;
}

function wake() {
  if (raf) return;
  for (const e of entries) {
    if (e.active) {
      raf = requestAnimationFrame(tick);
      return;
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake, { passive: true });
}

function addScene(el: Element, scene: Scene, margin = "50% 0px"): () => void {
  listen();
  const entry = { scene, active: false };
  entries.add(entry);
  const io = new IntersectionObserver(
    ([e]) => {
      entry.active = !!e?.isIntersecting;
      if (entry.active) wake();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    entries.delete(entry);
  };
}

const cache = new WeakMap<HTMLElement | SVGElement, Record<string, string>>();
function put(el: HTMLElement | SVGElement, prop: string, value: string) {
  let c = cache.get(el);
  if (!c) cache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

function follow(current: number, target: number, dt: number, tau: number) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 0.00025 ? target : next;
}

/* Measured top edge of the aircraft fuselage so the pull-back headline rises from behind it. */
const SIL_X = [
  0.3, 0.325, 0.35, 0.375, 0.4, 0.425, 0.45, 0.475, 0.5, 0.525, 0.55, 0.575, 0.6, 0.625, 0.65,
  0.675, 0.7, 0.725, 0.75, 0.775, 0.8, 0.825, 0.85, 0.875, 0.9, 0.925, 0.95,
];
const SIL_T0 = 11.25;
const SIL_DT = 0.125;
const SIL_Y: number[][] = [
  [0.315,0.307,0.304,0.304,0.311,0.322,0.322,0.322,0.319,0.315,0.315,0.311,0.311,0.307,0.304,0.304,0.3,0.3,0.289,0.289,0.289,0.289,0.285,0.278,0.278,0.281,0.281],
  [0.33,0.322,0.322,0.322,0.337,0.337,0.337,0.333,0.33,0.33,0.326,0.322,0.322,0.319,0.315,0.311,0.311,0.304,0.304,0.304,0.296,0.296,0.296,0.296,0.296,0.293,0.293],
  [0.341,0.333,0.333,0.333,0.348,0.348,0.344,0.341,0.341,0.337,0.333,0.333,0.33,0.326,0.326,0.319,0.315,0.315,0.311,0.311,0.307,0.307,0.307,0.304,0.304,0.304,0.304],
  [0.352,0.344,0.344,0.344,0.356,0.356,0.356,0.352,0.348,0.348,0.344,0.341,0.337,0.333,0.326,0.33,0.326,0.326,0.322,0.319,0.319,0.319,0.315,0.315,0.319,0.322,0.333],
  [0.367,0.359,0.356,0.356,0.367,0.367,0.363,0.363,0.359,0.356,0.352,0.348,0.348,0.344,0.341,0.337,0.337,0.333,0.333,0.33,0.33,0.33,0.33,0.333,0.344,0.363,0.389],
  [0.378,0.367,0.367,0.367,0.378,0.378,0.374,0.37,0.367,0.363,0.363,0.359,0.348,0.348,0.348,0.344,0.341,0.341,0.341,0.337,0.337,0.341,0.348,0.363,0.389,0.426,0.441],
  [0.389,0.378,0.378,0.381,0.385,0.385,0.381,0.378,0.374,0.374,0.37,0.363,0.363,0.363,0.359,0.356,0.352,0.348,0.348,0.348,0.352,0.363,0.381,0.411,0.437,0.459,0.493],
  [0.4,0.389,0.385,0.385,0.393,0.393,0.389,0.385,0.385,0.381,0.378,0.374,0.367,0.367,0.363,0.363,0.359,0.359,0.359,0.363,0.37,0.396,0.426,0.448,0.481,0.663,0.685],
  [0.411,0.4,0.393,0.393,0.4,0.4,0.396,0.393,0.389,0.385,0.381,0.378,0.378,0.374,0.37,0.37,0.367,0.367,0.374,0.378,0.404,0.441,0.456,0.481,0.67,0.67,0.696],
  [0.419,0.411,0.404,0.404,0.411,0.411,0.407,0.404,0.4,0.396,0.385,0.381,0.385,0.381,0.381,0.378,0.378,0.378,0.389,0.415,0.444,0.47,0.507,0.681,0.681,0.681,0.681],
  [0.426,0.422,0.411,0.411,0.415,0.415,0.411,0.411,0.407,0.404,0.4,0.393,0.393,0.389,0.389,0.389,0.389,0.393,0.411,0.452,0.467,0.504,0.67,0.689,0.689,0.689,0.704],
  [0.43,0.43,0.419,0.419,0.422,0.422,0.419,0.415,0.411,0.407,0.407,0.404,0.396,0.396,0.393,0.393,0.396,0.407,0.437,0.463,0.5,0.674,0.693,0.693,0.7,0.7,0.7],
  [0.437,0.43,0.426,0.426,0.426,0.426,0.426,0.422,0.419,0.415,0.411,0.407,0.404,0.404,0.4,0.4,0.404,0.426,0.459,0.485,0.704,0.707,0.707,0.707,0.707,0.707,0.707],
  [0.441,0.437,0.433,0.43,0.43,0.43,0.43,0.426,0.422,0.419,0.415,0.407,0.407,0.407,0.407,0.407,0.419,0.448,0.474,0.504,0.711,0.715,0.711,0.711,0.711,0.711,0.715],
  [0.441,0.441,0.441,0.433,0.433,0.433,0.433,0.43,0.426,0.419,0.419,0.419,0.415,0.411,0.411,0.415,0.433,0.463,0.489,0.693,0.711,0.711,0.711,0.715,0.715,0.719,0.719],
  [0.444,0.444,0.444,0.437,0.437,0.437,0.437,0.433,0.43,0.419,0.419,0.419,0.419,0.415,0.415,0.422,0.448,0.478,0.507,0.696,0.711,0.722,0.722,0.722,0.722,0.722,0.722],
  [0.444,0.444,0.444,0.441,0.441,0.441,0.437,0.433,0.433,0.422,0.419,0.419,0.419,0.419,0.419,0.43,0.463,0.489,0.7,0.715,0.726,0.73,0.73,0.73,0.726,0.726,0.726],
  [0.448,0.448,0.448,0.441,0.441,0.441,0.441,0.437,0.433,0.426,0.426,0.426,0.422,0.422,0.422,0.444,0.474,0.704,0.719,0.719,0.73,0.73,0.733,0.711,0.73,0.73,0.73],
  [0.378,0.378,0.444,0.444,0.444,0.441,0.441,0.437,0.433,0.43,0.426,0.426,0.422,0.422,0.43,0.456,0.485,0.707,0.707,0.707,0.73,0.73,0.733,0.726,0.73,0.73,0.733],
  [0.363,0.363,0.448,0.448,0.448,0.444,0.444,0.441,0.437,0.433,0.43,0.426,0.426,0.426,0.433,0.467,0.496,0.719,0.719,0.719,0.715,0.726,0.726,0.726,0.73,0.73,0.733],
  [0.367,0.367,0.448,0.448,0.448,0.444,0.444,0.441,0.437,0.433,0.433,0.43,0.426,0.426,0.444,0.474,0.722,0.722,0.719,0.719,0.711,0.73,0.73,0.73,0.737,0.737,0.737],
  [0.367,0.367,0.452,0.452,0.448,0.444,0.444,0.441,0.437,0.437,0.433,0.43,0.43,0.43,0.452,0.481,0.722,0.722,0.719,0.719,0.711,0.733,0.733,0.733,0.737,0.737,0.737],
  [0.37,0.37,0.452,0.452,0.448,0.444,0.444,0.444,0.441,0.437,0.433,0.43,0.43,0.433,0.459,0.489,0.722,0.722,0.719,0.719,0.719,0.726,0.741,0.741,0.741,0.737,0.741],
  [0.37,0.37,0.452,0.452,0.452,0.448,0.448,0.444,0.441,0.437,0.433,0.433,0.433,0.437,0.467,0.715,0.722,0.722,0.715,0.715,0.715,0.726,0.737,0.737,0.726,0.726,0.737],
  [0.374,0.374,0.452,0.452,0.452,0.448,0.448,0.444,0.441,0.437,0.433,0.433,0.433,0.444,0.474,0.715,0.715,0.715,0.715,0.715,0.715,0.719,0.737,0.737,0.726,0.726,0.737],
  [0.374,0.374,0.456,0.456,0.452,0.448,0.448,0.444,0.441,0.437,0.437,0.433,0.433,0.452,0.485,0.707,0.726,0.726,0.715,0.715,0.73,0.73,0.722,0.722,0.722,0.726,0.741],
  [0.378,0.378,0.381,0.448,0.452,0.448,0.448,0.448,0.444,0.441,0.437,0.437,0.437,0.463,0.493,0.7,0.73,0.733,0.73,0.73,0.73,0.741,0.741,0.744,0.722,0.741,0.741],
  [0.378,0.378,0.452,0.452,0.452,0.452,0.452,0.448,0.444,0.441,0.437,0.437,0.441,0.467,0.696,0.707,0.715,0.73,0.715,0.73,0.73,0.741,0.741,0.722,0.719,0.719,0.737],
  [0.381,0.381,0.452,0.452,0.452,0.452,0.452,0.448,0.444,0.441,0.437,0.437,0.444,0.474,0.685,0.696,0.715,0.73,0.715,0.73,0.73,0.741,0.741,0.737,0.722,0.722,0.737],
];

function silhouetteAt(t: number, out: number[] = []): number[] {
  const f = Math.min(SIL_Y.length - 1, Math.max(0, (t - SIL_T0) / SIL_DT));
  const i = Math.min(SIL_Y.length - 2, Math.floor(f));
  const k = f - i;
  const a = SIL_Y[i];
  const b = SIL_Y[i + 1];
  for (let j = 0; j < SIL_X.length; j++) out[j] = a[j] + (b[j] - a[j]) * k;
  return out;
}

const FPS = 24;
const LAST_FRAME = 365;
const HOLD_TIME = (LAST_FRAME + 0.5) / FPS;
const TAU = 0.08;

const DRIVE: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.0],
  [0.05, 0.3],
  [0.18, 2.85],
  [0.275, 5.7],
  [0.335, 7.3],
  [0.375, 8.55],
  [0.44, 10.35],
  [0.5, 11.2],
  [0.64, 12.7],
  [0.78, 14.1],
  [0.88, 15.0],
  [0.94, 15.18],
  [1.0, HOLD_TIME],
];

type BeatId = "cold" | "inside" | "distance" | "final";
type Beat = {
  in: readonly [number, number];
  out?: readonly [number, number];
  rise?: boolean;
};

const BEATS: Record<BeatId, Beat> = {
  cold: { in: [-1, 0], out: [0.025, 0.06] },
  inside: { in: [0.14, 0.19], out: [0.23, 0.27] },
  distance: { in: [0.548, 0.635], rise: true, out: [0.73, 0.795] },
  final: { in: [0.83, 0.905] },
};

const WORD_STAGGER = 0.0055;
const RISE = { depth: 0.3, stagger: 0.011 };
const STAGGER = 0.0085;
const SETTLE_SCALE = 0.018;
const SETTLE_RANGE: readonly [number, number] = [0.8, 1.0];

const FOCUS_X: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.7],
  [1.5, 0.68],
  [3.0, 0.63],
  [4.5, 0.57],
  [5.75, 0.52],
  [7.3, 0.5],
  [9.0, 0.5],
  [10.4, 0.47],
  [11.5, 0.5],
  [13.25, 0.51],
  [15.3, 0.53],
];

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3);
const easeOutQuart = (u: number) => 1 - Math.pow(1 - u, 4);
const smooth = (u: number) => u * u * (3 - 2 * u);

function monotoneCurve(
  points: ReadonlyArray<readonly [number, number]>,
  endSlopeZero = false,
): (x: number) => number {
  const n = points.length;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m: number[] = new Array(n);
  m[0] = d[0];
  m[n - 1] = endSlopeZero ? 0 : d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

const driveTime = monotoneCurve(DRIVE, true);
const focusX = monotoneCurve(FOCUS_X);

type Word = { el: HTMLElement; k: number; n: number; t0: number; dur: number };
type Line = { el: HTMLElement; delay: number; rise: number; words: Word[] };

export interface CabinToSkyFilmHeroProps {
  onBookClick?: () => void;
}

function CharterFilm({ onBookClick }: CabinToSkyFilmHeroProps) {
  const runRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const cropped = useMedia(MOBILE.query);
  const geometry = useFilmVars(stageRef, wake);

  useEffect(() => {
    const run = runRef.current;
    const stage = stageRef.current;
    const v = videoRef.current;
    const outroEl = outroRef.current;
    if (cropped === null || !run || !stage || !v || !outroEl) return;

    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");

    const beats = [...stage.querySelectorAll<HTMLElement>("[data-beat]")].map((el) => {
      let rise = 0;
      let clock = 120;
      const lines: Line[] = [...el.querySelectorAll<HTMLElement>("[data-l]")].map((line, j) => {
        const spans = [...line.querySelectorAll<HTMLElement>("[data-w]")];
        const words = spans.map((w, k) => {
          const word = { el: w, k, n: spans.length, t0: clock, dur: 850 };
          clock += 110;
          return word;
        });
        clock += 150;
        return {
          el: line,
          delay: line.dataset.delay ? Number(line.dataset.delay) : j,
          rise: line.hasAttribute("data-rise") ? rise++ : -1,
          words,
        };
      });
      return { el, id: el.dataset.beat as BeatId, lines };
    });

    const distance = beats.find((b) => b.id === "distance")!;
    const sil: number[] = [];

    let disposed = false;
    let cur = 0;
    let outro = 0;
    let first = true;
    let requested = -1;
    const introStart = performance.now();
    let rect = run.getBoundingClientRect();
    let outroPx = 1;
    let distBox = { x: 0, y: 0, w: 0 };

    let woken = false;
    const wakeVideo = () => {
      if (woken) return;
      const attempt = v.play();
      if (!attempt) return;
      attempt
        .then(() => {
          v.pause();
          if (disposed) return;
          woken = true;
          requested = -1;
          wake();
        })
        .catch(() => v.pause());
    };
    const onPlaying = () => {
      if (woken) v.pause();
    };

    const read = () => {
      rect = run.getBoundingClientRect();
      outroPx = Math.max(1, outroEl.offsetHeight);
      const d = distance.el;
      distBox = { x: d.offsetLeft, y: d.offsetTop, w: d.offsetWidth };
    };

    const write = (now: number, dt: number) => {
      const g = geometry.current;
      const span = Math.max(1, rect.height - g.h - outroPx);
      const target = clamp(-rect.top / span);
      const outroTarget = clamp((-rect.top - span) / outroPx);
      if (first) {
        cur = target;
        outro = outroTarget;
        first = false;
      }
      cur = follow(cur, target, dt, TAU);
      outro = follow(outro, outroTarget, dt, 0.06);
      const p = cur;
      const t = driveTime(p);
      const o = smooth(outro);

      // Frame-accurate seeking on local GOP-2 zero-B-frame MP4
      if (woken && !v.paused) v.pause();
      const idx = Math.min(LAST_FRAME, Math.max(0, Math.floor(t * FPS)));
      if (v.readyState >= 1 && !v.seeking && idx !== requested) {
        v.currentTime = (idx + 0.5) / FPS;
        requested = idx;
      }

      const aspect = g.w / Math.max(1, g.h);
      const followCrop = clamp((1.3 - aspect) / 0.45);
      const room = (g.fw - g.w) / 2;
      const pan = followCrop * clamp((0.5 - focusX(t)) * g.fw, -room, room);
      const settle = smooth(clamp((p - SETTLE_RANGE[0]) / (SETTLE_RANGE[1] - SETTLE_RANGE[0])));
      const scale = (1 + SETTLE_SCALE * (1 - settle)) * (1 - 0.035 * o);
      const shift = cropped ? MOBILE.x0 * g.fw : 0;
      put(
        v,
        "transform",
        `translate3d(${(-g.fw / 2 + pan + shift).toFixed(1)}px, ${(-g.fh / 2).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
      );

      const narrow = g.w <= 640 || aspect < 0.8;
      const side = (narrow ? 14 : Math.min(52, Math.max(24, g.w * 0.032))) * o;
      const top = (narrow ? 92 : 98) * o;
      const bottom = g.h * (narrow ? 0.09 : 0.07) * o;
      put(
        stage,
        "clip-path",
        o < 0.001
          ? "none"
          : `inset(${top.toFixed(1)}px ${side.toFixed(1)}px ${bottom.toFixed(1)}px)`,
      );

      const since = now - introStart;
      let introLeft = false;
      for (const b of beats) {
        const beat = BEATS[b.id];
        let visible = 0;
        let rising = false;
        for (const line of b.lines) {
          if (line.rise >= 0 && beat.rise) {
            const [a, z] = beat.in;
            const u = clamp((p - a - line.rise * RISE.stagger) / (z - a - 2 * RISE.stagger));
            const e = easeOut(u);
            if (e < 1) rising = true;
            visible = Math.max(visible, e);
            put(line.el, "opacity", Math.min(1, e * 6).toFixed(3));
            put(
              line.el,
              "transform",
              `translate3d(0, ${((1 - e) * RISE.depth * g.fh).toFixed(1)}px, 0)`,
            );
            continue;
          }
          for (const w of line.words) {
            let e: number;
            if (b.id === "cold") {
              e = easeOutQuart(clamp((since - w.t0) / w.dur));
              if (e < 1) introLeft = true;
            } else {
              const [a, z] = beat.in;
              const lineStart = line.delay * STAGGER;
              e = easeOutQuart(clamp((p - a - lineStart - w.k * WORD_STAGGER) / (z - a)));
            }
            visible = Math.max(visible, e);
            const inv = 1 - e;
            put(w.el, "opacity", e.toFixed(3));
            put(
              w.el,
              "transform",
              inv < 0.002 ? "none" : `translate3d(0, ${(inv * 0.35).toFixed(3)}em, 0)`,
            );
          }
        }
        const x =
          b.id === "final"
            ? smooth(clamp(outro / 0.42))
            : beat.out
              ? smooth(clamp((p - beat.out[0]) / (beat.out[1] - beat.out[0])))
              : 0;
        const op = 1 - x;
        put(b.el, "opacity", op.toFixed(3));
        put(
          b.el,
          "transform",
          x < 0.002 ? "none" : `translate3d(0, ${(-x * 14).toFixed(1)}px, 0)`,
        );
        put(b.el, "visibility", op < 0.004 || visible < 0.004 ? "hidden" : "visible");
        if (beat.rise) {
          put(b.el, "clip-path", rising && visible > 0 ? behindAircraft(t, g, pan, scale) : "none");
        }
      }

      const waitingOnSeek = v.readyState >= 1 && idx !== requested && !v.seeking;
      return cur !== target || outro !== outroTarget || waitingOnSeek || introLeft;
    };

    const behindAircraft = (
      t: number,
      g: { w: number; h: number; fw: number; fh: number },
      pan: number,
      scale: number,
    ) => {
      silhouetteAt(t, sil);
      const pts: string[] = [];
      let yFirst = 0;
      let yLast = 0;
      for (let i = SIL_X.length - 1; i >= 0; i--) {
        const x = g.w / 2 + pan + (SIL_X[i] - 0.5) * g.fw * scale - distBox.x;
        const y = g.h / 2 + (sil[i] - 0.5) * g.fh * scale - distBox.y - 2;
        if (i === SIL_X.length - 1) yLast = y;
        if (i === 0) yFirst = y;
        pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
      }
      const far = 4000;
      return `polygon(${-far}px ${-far}px, ${distBox.w + far}px ${-far}px, ${distBox.w + far}px ${yLast.toFixed(1)}px, ${pts.join(", ")}, ${-far}px ${yFirst.toFixed(1)}px)`;
    };

    const removeScene = addScene(run, { read, write });
    const onSeeked = () => wake();
    const onMeta = () => {
      requested = -1;
      wake();
    };
    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("loadeddata", onMeta);
    window.addEventListener("touchend", wakeVideo, { passive: true });
    window.addEventListener("pointerup", wakeVideo, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    wakeVideo();

    return () => {
      disposed = true;
      removeScene();
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("loadeddata", onMeta);
      window.removeEventListener("touchend", wakeVideo);
      window.removeEventListener("pointerup", wakeVideo);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [geometry, cropped]);

  return (
    <section className="air-run" ref={runRef} aria-label="Evolve & Empower Academy">
      <div className="air-outro" ref={outroRef} aria-hidden="true" />
      <div className="air-stage" ref={stageRef}>
        <video
          ref={videoRef}
          className={`air-film${cropped ? " air-film--crop" : ""}`}
          src={cropped === null ? undefined : cropped ? MOBILE.src : VIDEO_SRC}
          poster={cropped === null ? undefined : cropped ? MOBILE.poster : FIRST_STILL}
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
        />

        <div className="air-copy">
          <div className="air-beat air-cold" data-beat="cold">
            <h1 className="air-head air-head--cold">
              <span data-l>
                <Split text="Your potential" />
              </span>
              <span data-l>
                <Split text="is limitless." />
              </span>
              <span data-l>
                <Split text="*Your* *future* *starts* *here.*" />
              </span>
            </h1>
          </div>

          <div className="air-beat air-inside" data-beat="inside">
            <p className="air-inside-lead" data-l data-delay="0">
              <span className="air-w" data-w>
                Your journey to confidence, excellence and career success starts here.
              </span>
            </p>
          </div>

          <div className="air-beat air-distance" data-beat="distance">
            <h2 className="air-head air-head--big">
              <span data-l data-rise>
                Careers
              </span>
              <span data-l data-rise>
                take flight
              </span>
              <span data-l data-rise>
                here.
              </span>
            </h2>
          </div>

          <div className="air-beat air-final" data-beat="final">
            <h2 className="air-head air-head--final">
              <span data-l data-delay="0">
                <Split text="Find the right course," />
              </span>
              <span data-l data-delay="1">
                <Split text="discover your strengths" />
              </span>
              <span data-l data-delay="2">
                <Split text="and take the next step" />
              </span>
              <span data-l data-delay="3">
                <Split text="*with* *EEA.*" />
              </span>
            </h2>
            <p className="air-note" data-l data-delay="4">
              <Split text="Evolve & Empower Academy · Pune" />
            </p>
            {onBookClick && (
              <div className="air-cta-wrap" data-l data-delay="5">
                <button type="button" onClick={onBookClick} className="air-cta-btn">
                  Book Consultation
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Split({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => {
        const accent = w.length > 2 && w.startsWith("*") && w.endsWith("*");
        return (
          <Fragment key={i}>
            <span className={`air-w${accent ? " accent" : ""}`} data-w>
              {accent ? w.slice(1, -1) : w}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}

function CharterStill({ onBookClick }: CabinToSkyFilmHeroProps) {
  const openRef = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLElement>(null);
  useFilmVars(openRef);
  useFilmVars(endRef);
  return (
    <>
      <section className="air-still" ref={openRef}>
        <img
          className="air-still-img air-still-img--cabin"
          src={FIRST_STILL}
          alt="Aircraft cabin overlooking clouds"
        />
        <div className="air-copy">
          <div className="air-beat air-cold">
            <h1 className="air-head air-head--cold">
              <span>Your potential</span>
              <span>is limitless.</span>
              <span className="accent">Your future starts here.</span>
            </h1>
          </div>
        </div>
      </section>
      <section className="air-still" ref={endRef}>
        <img
          className="air-still-img air-still-img--wide"
          src={FINAL_STILL}
          alt="Aircraft soaring above clouds in wide sky"
          loading="lazy"
        />
        <div className="air-copy">
          <div className="air-beat air-final">
            <h2 className="air-head air-head--final">
              <span>Find the right course,</span>
              <span>discover your strengths</span>
              <span>and take the next step</span>
              <span className="accent">with EEA.</span>
            </h2>
            <p className="air-note">Evolve &amp; Empower Academy · Pune</p>
            {onBookClick && (
              <div className="air-cta-wrap">
                <button type="button" onClick={onBookClick} className="air-cta-btn">
                  Book Consultation
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

type Geometry = { w: number; h: number; fw: number; fh: number };

function useFilmVars(ref: RefObject<HTMLElement | null>, onChange?: () => void) {
  const geometry = useRef<Geometry>({ w: 1, h: 1, fw: 1, fh: 1 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const write = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const fw = Math.max(w, (h * 16) / 9);
      const fh = Math.max(h, (w * 9) / 16);
      geometry.current = { w, h, fw, fh };
      el.style.setProperty("--fw", `${fw}px`);
      el.style.setProperty("--fh", `${fh}px`);
      el.style.setProperty("--fl", `${(w - fw) / 2}px`);
      el.style.setProperty("--ft", `${(h - fh) / 2}px`);
      onChange?.();
    };
    write();
    const ro = new ResizeObserver(write);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, onChange]);
  return geometry;
}

function useMedia(query: string) {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setOn(mq.matches);
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, [query]);
  return on;
}

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return still;
}

export function CabinToSkyFilmHero({ onBookClick }: CabinToSkyFilmHeroProps) {
  const still = useStill();
  return (
    <div className="ctsf">
      <style>{CSS}</style>
      {still ? (
        <CharterStill onBookClick={onBookClick} />
      ) : (
        <CharterFilm onBookClick={onBookClick} />
      )}
    </div>
  );
}

const CSS = `
.ctsf {
  --air-paper: #faf8f3;
  --air-cloud: #dde1e4;
  --air-ink: #123f32;
  --air-type: #ffffff;
  --air-type-soft: rgb(255 255 255 / 0.88);
  --air-lift: 0 2px 14px rgb(16 24 34 / 0.28);
  --air-shadow: 0 2px 10px rgb(10 18 26 / 0.62), 0 8px 30px rgb(10 18 26 / 0.55), 0 18px 64px rgb(10 18 26 / 0.42);

  --g: clamp(22px, 3.4vw, 56px);
  --nav-offset: 80px;
  --toolbar: calc(100lvh - 100svh);

  font-family: var(--font-hanken-grotesk), "Hanken Grotesk", system-ui, sans-serif;
  line-height: normal;
  color: var(--air-ink);
  background: var(--air-paper);
  -webkit-font-smoothing: antialiased;
}

.ctsf :where(img, video, svg) {
  display: inline;
  max-width: none;
  vertical-align: baseline;
}

.ctsf .air-run {
  --outro: 52svh;
  position: relative;
  height: calc(380svh + var(--outro));
}

.ctsf .air-outro {
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  height: var(--outro);
  visibility: hidden;
  pointer-events: none;
}

.ctsf .air-stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  overflow: hidden;
  background: var(--air-cloud);
  contain: layout paint;
  isolation: isolate;
}

.ctsf .air-film {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--fw, 100%);
  height: var(--fh, 100%);
  object-fit: cover;
  transform: translate(-50%, -50%);
  transform-origin: 50% 50%;
  will-change: transform;
  backface-visibility: hidden;
  pointer-events: none;
}

.ctsf .air-film--crop {
  width: calc(var(--fw, 100%) * 0.6);
  transform-origin: calc((0.5 - 560 / 1920) / 0.6 * 100%) 50%;
}

.ctsf .air-copy {
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: var(--air-type);
}

.ctsf .air-beat {
  position: absolute;
  margin: 0;
  opacity: 0;
  visibility: hidden;
  will-change: transform, opacity;
}

.ctsf .air-beat [data-l] {
  display: block;
}

.ctsf .air-beat [data-w] {
  display: inline-block;
  opacity: 0;
  will-change: transform, opacity;
}

.ctsf .air-beat [data-rise] {
  opacity: 0;
  will-change: transform, opacity;
}

.ctsf .air-head {
  margin: 0;
  font-weight: 500;
  line-height: 1.0;
  letter-spacing: -0.04em;
  white-space: nowrap;
  text-shadow: var(--air-lift);
}

.ctsf .air-head > span {
  display: block;
}

.ctsf .air-head--cold {
  font-size: min(calc(var(--fw) * 0.033), 5.6svh);
}

.ctsf .air-head--big {
  font-size: min(calc(var(--fw) * 0.044), 7.6svh);
}

.ctsf .air-head--final {
  max-width: min(24ch, calc(100vw - 44px));
  font-size: min(calc(var(--fw) * 0.032), 5.2svh);
  line-height: 1.06;
  letter-spacing: -0.035em;
  white-space: normal;
  text-shadow: var(--air-shadow);
}

.ctsf .air-note {
  margin: clamp(16px, 2svh, 24px) 0 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.45;
  color: var(--air-type-soft);
  text-shadow: var(--air-lift);
}

.ctsf .air-final .air-note {
  text-shadow: var(--air-shadow);
}

.ctsf .air-inside-lead {
  margin: 0;
  max-width: min(22ch, calc(100vw - 44px));
  font-size: clamp(30px, 3.6vw, 52px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--air-type);
  text-shadow: var(--air-shadow);
}

.ctsf .air-cta-wrap {
  margin-top: clamp(18px, 2.4svh, 26px);
  pointer-events: auto;
}

.ctsf .air-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: 999px;
  border: 0;
  background: #123f32;
  color: #faf8f3;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 12px 28px -10px rgb(14 51 40 / 0.55);
  transition: transform 180ms ease, background 180ms ease;
}

.ctsf .air-cta-btn:hover {
  background: #195242;
  transform: translateY(-1px);
}

.ctsf .air-mbr {
  display: none;
}

.ctsf .air-cold,
.ctsf .air-inside {
  left: max(var(--g), calc(var(--fl) + var(--fw) * 0.06));
  top: max(calc(var(--nav-offset) + 38px), calc(var(--ft) + var(--fh) * 0.16));
}

.ctsf .air-distance {
  left: calc(var(--fl) + var(--fw) * 0.565);
  top: max(calc(var(--nav-offset) + 34px), calc(var(--ft) + var(--fh) * 0.12));
}

.ctsf .air-final {
  left: max(var(--g), calc(var(--fl) + var(--fw) * 0.06));
  top: max(calc(var(--nav-offset) + 34px), calc(var(--ft) + var(--fh) * 0.13));
}

@media (max-width: 640px), (max-aspect-ratio: 4/5) {
  .ctsf {
    --g: 22px;
  }

  .ctsf .air-run {
    --outro: 40svh;
    height: calc(300svh + var(--outro));
  }

  .ctsf .air-head--cold {
    font-size: clamp(28px, 7.8vw, 40px);
  }

  .ctsf .air-head--big {
    font-size: clamp(34px, 9.8vw, 48px);
  }

  .ctsf .air-head--final {
    max-width: calc(100vw - 44px);
    font-size: clamp(24px, 6.8vw, 34px);
  }

  .ctsf .air-inside-lead {
    max-width: calc(100vw - 44px);
    font-size: clamp(26px, 7vw, 36px);
  }

  .ctsf .air-cold,
  .ctsf .air-inside {
    left: var(--g);
    top: auto;
    bottom: calc(var(--toolbar) + env(safe-area-inset-bottom, 0px) + 10svh);
  }

  .ctsf .air-distance,
  .ctsf .air-final {
    left: var(--g);
    top: calc(var(--nav-offset) + env(safe-area-inset-top, 0px) + 6svh);
  }

  .ctsf .air-mbr {
    display: inline;
  }
}

.ctsf .air-still {
  position: relative;
  height: 100svh;
  min-height: 540px;
  overflow: hidden;
  background: var(--air-cloud);
}

.ctsf .air-still-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ctsf .air-still .air-beat,
.ctsf .air-still .air-beat > *,
.ctsf .air-still .air-head > span {
  opacity: 1;
  visibility: visible;
}

@media (max-width: 640px), (max-aspect-ratio: 4/5) {
  .ctsf .air-still-img--cabin {
    object-position: 77% 50%;
  }
  .ctsf .air-still-img--wide {
    object-position: 48% 50%;
  }
}

.ctsf .accent {
  font-family: var(--font-instrument-serif), "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: 1.12em;
  line-height: 0.9;
  letter-spacing: -0.01em;
}
`;

export default CabinToSkyFilmHero;
