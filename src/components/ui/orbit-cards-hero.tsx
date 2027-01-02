"use client";

import React, { useLayoutEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Star } from "lucide-react";

export interface OrbitCardPanel {
  angle: number;
  arc: number;
  y: number;
  height: number;
  kind: "card" | "tile" | "glass" | "accent";
  title?: string;
  caption?: string;
  accentClass?: string;
  image?: string;
  iconSvg?: string;
}

export interface OrbitFloatingCard {
  title: string;
  subtitle: string;
  variant: "wave" | "avatars";
  avatars?: string[];
}

export interface OrbitHeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  /** Separate lines with "\n". */
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  onPrimaryClick?: () => void;
  centerImage?: string;
  centerAlt?: string;
  centerName?: string;
  centerRole?: string;
  badgeText?: string;
  leftCard?: OrbitFloatingCard;
  rightCard?: OrbitFloatingCard;
  trustedText?: string;
  trustedAvatars?: string[];
  cornerTagline?: string;
  panels?: OrbitCardPanel[];
  /** Seconds for one full rotation of the curved card ring. */
  ringSeconds?: number;
  className?: string;
}

const DEFAULT_PANELS: OrbitCardPanel[] = [
  {
    angle: -20,
    arc: 31,
    y: 12,
    height: 80,
    kind: "card",
    title: "Cabin Crew",
    caption: "Airline ready",
    accentClass: "ic-navy",
    image: "/images/orbit-aviation.jpg",
  },
  {
    angle: 14,
    arc: 25,
    y: 112,
    height: 82,
    kind: "tile",
    image: "/images/orbit-aviation.jpg",
  },
  {
    angle: 48,
    arc: 31,
    y: 44,
    height: 78,
    kind: "card",
    title: "Confidence",
    caption: "Poise & presence",
    accentClass: "ic-sage",
  },
  {
    angle: -54,
    arc: 25,
    y: 92,
    height: 84,
    kind: "tile",
    image: "/images/orbit-grooming.jpg",
  },
  {
    angle: 80,
    arc: 25,
    y: 124,
    height: 82,
    kind: "tile",
    image: "/images/orbit-speaking.jpg",
  },
  {
    angle: -88,
    arc: 29,
    y: 18,
    height: 80,
    kind: "card",
    title: "Interviews",
    caption: "Mock mastery",
    accentClass: "ic-navy",
  },
  {
    angle: 112,
    arc: 26,
    y: 18,
    height: 84,
    kind: "tile",
    image: "/images/interview-prep.jpg",
  },
  {
    angle: -120,
    arc: 25,
    y: 100,
    height: 80,
    kind: "tile",
    image: "/images/spoken-english.jpg",
  },
  {
    angle: 146,
    arc: 29,
    y: 40,
    height: 78,
    kind: "card",
    title: "Grooming",
    caption: "Executive polish",
    accentClass: "ic-gold",
  },
  {
    angle: 178,
    arc: 25,
    y: 110,
    height: 82,
    kind: "tile",
    image: "/images/orbit-yoga.jpg",
  },
  {
    angle: -152,
    arc: 30,
    y: 26,
    height: 80,
    kind: "card",
    title: "Garbh Sanskar",
    caption: "Prenatal yoga",
    accentClass: "ic-sage",
  },
  {
    angle: -178,
    arc: 24,
    y: 126,
    height: 78,
    kind: "tile",
    image: "/images/garbh-sanskar.jpg",
  },
];

const SPARK_ICON =
  '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5C8.8 5.2 10.8 7.2 14.5 8C10.8 8.8 8.8 10.8 8 14.5C7.2 10.8 5.2 8.8 1.5 8C5.2 7.2 7.2 5.2 8 1.5Z" fill="#fff"/></svg>';

const CSS = `
:where(.oh *){box-sizing:border-box}
.oh{position:relative;width:100%;background:#faf8f3;overflow:hidden}
.oh-desktop{position:relative;width:100%;height:calc(940px * var(--oh-s,1));overflow:hidden;background:#faf8f3}
.oh-stage{position:absolute;left:0;top:0;width:1440px;height:940px;transform:scale(var(--oh-s,1));transform-origin:0 0;color:#162a36;-webkit-font-smoothing:antialiased}
.oh .abs{position:absolute}

/* Subtle warm architectural halo behind the headline & portrait */
.oh-halo{position:absolute;left:50%;top:510px;width:980px;height:660px;transform:translate(-50%,-50%);background:radial-gradient(ellipse at center,rgba(201,164,105,0.16) 0%,rgba(120,155,148,0.09) 38%,rgba(250,248,243,0) 70%);pointer-events:none}

/* Headline */
.oh .h1{left:0;right:0;top:148px;text-align:center;font-family:var(--font-serif);color:#162a36}
.oh .h1 .l1{display:block;font-weight:600;font-size:96px;line-height:.92;letter-spacing:-.035em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:88px;line-height:.98;letter-spacing:-.03em;color:#9a743b}
.oh .sub{left:0;right:0;top:330px;text-align:center;font-size:16.5px;line-height:1.45;color:#5a6c76;letter-spacing:0}

/* CTAs */
.oh .oh-ctas{left:0;right:0;top:384px;display:flex;align-items:center;justify-content:center;gap:14px}
.oh .oh-btn{height:50px;padding:0 28px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-size:13px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;cursor:pointer;transition:all .25s ease}
.oh .oh-btn-primary{background:#162a36;color:#faf8f3;box-shadow:0 14px 28px -14px rgba(15,31,40,.6)}
.oh .oh-btn-primary:hover{background:#1e3746;transform:translateY(-1px)}
.oh .oh-btn-secondary{background:#fff;color:#162a36;box-shadow:inset 0 0 0 1px #e2dacb,0 10px 24px -16px rgba(22,42,54,.25)}
.oh .oh-btn-secondary:hover{box-shadow:inset 0 0 0 1px #b68d4f;background:#fdfcf9}
.oh .oh-play{width:22px;height:22px;border-radius:50%;background:#162a36;color:#f6eedf;display:grid;place-items:center}

/* 3D Orbit Scene */
.oh .scene{left:0;top:0;width:1440px;height:940px;perspective:2100px;perspective-origin:760px 720px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .oh-center-wrap{position:absolute;left:50%;top:470px;width:348px;height:470px;transform:translateX(-50%) translateZ(0);border-radius:180px 180px 0 0;overflow:hidden;border:6px solid #fff;box-shadow:0 36px 70px -28px rgba(15,31,40,.35),0 0 0 1px #e6dfd2;background:#162a36}
.oh .oh-center-wrap img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;display:block}
.oh .oh-center-caption{position:absolute;inset:auto 0 0 0;padding:34px 20px 22px;background:linear-gradient(to top,rgba(15,31,40,.88),rgba(15,31,40,.25) 60%,transparent);text-align:center;color:#faf8f3}
.oh .oh-center-caption b{display:block;font-family:var(--font-serif);font-size:24px;font-weight:600;line-height:1.1}
.oh .oh-center-caption small{display:block;margin-top:4px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#ead9bc}

.oh .ringwrap{position:absolute;left:720px;top:748px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(14.5deg) rotateZ(-2.2deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(22,42,54,.14);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(105deg,rgba(255,255,255,.95),rgba(249,246,240,.96) 50%,rgba(238,233,222,.92));box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),inset 0 -12px 20px rgba(22,42,54,.04)}
.oh .pn.tile{background:#d7d0c3 center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.88)}
.oh .pn.accent{background:linear-gradient(100deg,#162a36,#2d4e60 60%,#b68d4f)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn.tile{filter:saturate(.35) brightness(1.08);opacity:.38;box-shadow:none}
.oh .bk .pn.glass,.oh .bk .pn.accent{opacity:.28;box-shadow:none}
.oh .pn i{position:absolute;left:16px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:50px;right:14px;font-family:var(--font-serif);font-size:18px;font-weight:600;letter-spacing:-.015em;color:#162a36;line-height:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.oh .pn small{position:absolute;left:50px;right:14px;font-size:10px;color:#5a6c76;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.oh .ic-navy{background:linear-gradient(150deg,#2b4a5b,#162a36)}
.oh .ic-gold{background:linear-gradient(150deg,#d8b67b,#9a743b)}
.oh .ic-sage{background:linear-gradient(150deg,#8eb0a9,#466962)}

/* Connector Lines */
.oh .lines{left:0;top:0;width:1440px;height:940px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#d6cfc1;stroke-width:1.15}
.oh .lines .pulse{stroke:#b68d4f;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4s}

/* Floating Cards */
.oh .card{position:absolute;border-radius:24px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px #e6dfd2,0 24px 48px -26px rgba(22,42,54,.28)}
.oh .cardL{left:98px;top:276px;width:216px;height:204px;transform:rotate(-5.5deg)}
.oh .cardR{left:1132px;top:368px;width:206px;height:194px;transform:rotate(6.5deg)}
.oh .cardL .wave{position:absolute;left:26px;top:26px;width:36px;height:36px;border-radius:50%;background:#f2ede3;display:flex;align-items:center;justify-content:center;gap:2.5px}
.oh .wave b{width:2.2px;border-radius:2px;background:#162a36;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}
.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}
.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}
.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}
.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;left:26px;right:22px;top:78px;font-family:var(--font-serif);font-size:22px;line-height:1.1;font-weight:600;color:#162a36}
.oh .card p{position:absolute;left:26px;right:22px;top:132px;font-size:12.5px;line-height:1.45;color:#5a6c76}
.oh .stack{position:absolute;left:26px;top:26px;display:flex}
.oh .stack i{width:32px;height:32px;border-radius:50%;background:#d8d0c3 center/cover;box-shadow:0 0 0 2px #fff;margin-right:-9px}
.oh .stack i.plus{background:#162a36;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:500;color:#c9a469;box-shadow:0 0 0 2px #fff}

/* Rotating Circular Badge */
.oh .badge{left:1252px;top:164px;width:96px;height:96px}
.oh .badge .badge-orb{width:96px;height:96px;animation:oh-spin 24s linear infinite}
.oh .badge text{font-family:var(--font-sans);font-size:8.4px;font-weight:700;letter-spacing:.2em;fill:#162a36}
.oh .badge .badge-star{position:absolute;left:34px;top:34px;width:28px;height:28px;animation:oh-twinkle 4.2s ease-in-out infinite}

/* Corner Notes */
.oh .tl-line{left:84px;top:724px;width:30px;height:2px;background:#b68d4f;border-radius:1px}
.oh .trusted{left:84px;top:740px;font-size:14.5px;line-height:1.4;color:#4a5d68}
.oh .avs{left:84px;top:798px;display:flex}
.oh .avs i{width:34px;height:34px;border-radius:50%;background:#d6cfc1 center/cover;box-shadow:0 0 0 2.5px #faf8f3;margin-right:-9px}
.oh .avs i.plus{background:#162a36;display:grid;place-items:center;font-style:normal;font-size:16px;font-weight:500;color:#c9a469;box-shadow:0 0 0 2.5px #faf8f3}
.oh .br-star{left:1258px;top:742px;width:22px;height:24px;animation:oh-twinkle 4.2s ease-in-out .6s infinite}
.oh .br-line{left:1214px;top:786px;width:28px;height:2px;background:#b68d4f;border-radius:1px}
.oh .calm{left:1256px;top:780px;font-family:var(--font-serif);font-style:italic;font-size:21px;line-height:1.2;color:#162a36}

/* Motion */
@keyframes oh-rise{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}
@keyframes oh-head{from{opacity:0;transform:translateX(-50%) translateY(44px) scale(.97)}to{opacity:1;transform:translateX(-50%) translateZ(0)}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-14deg) translate(-24px,16px) scale(.9)}to{opacity:1;transform:rotate(-5.5deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(14deg) translate(24px,16px) scale(.9)}to{opacity:1;transform:rotate(6.5deg)}}
@keyframes oh-floatA{0%,100%{transform:rotate(-5.5deg) translateY(0)}50%{transform:rotate(-4.5deg) translateY(-8px)}}
@keyframes oh-floatB{0%,100%{transform:rotate(6.5deg) translateY(0)}50%{transform:rotate(7.8deg) translateY(-7px)}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .h1 .l1{animation:oh-rise .85s cubic-bezier(.2,.8,.2,1) .15s both}
.oh .h1 .l2{animation:oh-rise .85s cubic-bezier(.2,.8,.2,1) .28s both}
.oh .sub{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .oh-ctas{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .52s both}
.oh .oh-center-wrap{animation:oh-head 1.1s cubic-bezier(.2,.8,.2,1) .3s both}
.oh .st,.oh .path{animation:oh-facein .9s ease .55s both}
.oh .cardL{animation:oh-popL .9s cubic-bezier(.2,1.2,.35,1) .7s both,oh-floatA 6s ease-in-out 1.7s infinite}
.oh .cardR{animation:oh-popR .9s cubic-bezier(.2,1.2,.35,1) .82s both,oh-floatB 6.8s ease-in-out 1.9s infinite}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.1s cubic-bezier(.5,0,.2,1) .95s both}

@media (prefers-reduced-motion: reduce){
  .oh *, .oh *::before{animation:none!important}
  .oh .lines .pulse{display:none}
}
`;

function renderPanelInner(panel: OrbitCardPanel, widthPx: string, heightPx: number) {
  if (panel.kind === "card") {
    const bgStyle = panel.image
      ? `background:linear-gradient(90deg,rgba(255,255,255,.97) 40%,rgba(255,255,255,.35)),url(${panel.image}) center/cover;`
      : "";
    const accent = panel.accentClass ?? "ic-navy";
    const icon = panel.iconSvg ?? SPARK_ICON;
    return `<div class="pn glass" style="width:${widthPx}px;height:${heightPx}px;${bgStyle}"><div class="ct"><i class="${accent}">${icon}</i><b style="top:${heightPx / 2 - 19}px">${panel.title ?? ""}</b><small style="top:${heightPx / 2 + 4}px">${panel.caption ?? ""}</small></div></div>`;
  }
  if (panel.kind === "tile" && panel.image) {
    return `<div class="pn tile" style="width:${widthPx}px;height:${heightPx}px;background-image:url(${panel.image});background-position:50% 25%"></div>`;
  }
  return `<div class="pn ${panel.kind === "accent" ? "accent" : "glass"}" style="width:${widthPx}px;height:${heightPx}px"></div>`;
}

export function OrbitHero({
  titleLine1 = "Confidence.",
  titleLine2 = "Built for real careers.",
  subtitle = "Personality, aviation & communication training in Pune.",
  primaryCta = "Book Free Consultation",
  secondaryCta = "45-Day Program",
  secondaryHref = "#flagship",
  onPrimaryClick,
  centerImage = "/images/founder-portrait.png",
  centerAlt = "Dr. Nabanita Dey, Founder of Evolve & Empower Academy",
  centerName = "Dr. Nabanita Dey",
  centerRole = "Founder · PhD Yoga & Meditation",
  badgeText = "CONFIDENCE • NOT JUST A COURSE • ",
  leftCard = {
    title: "45-Day\nProgram",
    subtitle: "₹25,000 all-inclusive\nwith mock interviews.",
    variant: "wave",
  },
  rightCard = {
    title: "5.0★ Rated\non Google",
    subtitle: "Real learners across\nViman Nagar & Hadapsar.",
    variant: "avatars",
    avatars: [
      "/images/eea-cohort-session.jpg",
      "/images/personality-cohort.jpg",
      "/images/group-discussion.jpg",
    ],
  },
  trustedText = "Viman Nagar & Hadapsar\nPune, Maharashtra",
  trustedAvatars = [
    "/images/eea-cohort-session.jpg",
    "/images/personality-cohort.jpg",
    "/images/grooming-workshop.jpg",
    "/images/group-discussion.jpg",
  ],
  cornerTagline = "Less hesitation.\nMore confidence.",
  panels = DEFAULT_PANELS,
  ringSeconds = 48,
  className,
}: OrbitHeroProps) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale fixed 1440px stage to match container width cleanly
  useLayoutEffect(() => {
    const el = desktopRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const scale = Math.min(entry.contentRect.width / 1440, 1.15);
      el.style.setProperty("--oh-s", String(scale));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build curved 3D glass panels arranged on a cylinder around the central portrait
  useLayoutEffect(() => {
    const spin = spinRef.current;
    if (!spin) return;
    const R = 398;
    const MAX_STEP = 3.2;
    const SPEED = 360 / ringSeconds;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-50px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const created = panels.map((p) => {
      const n = Math.ceil(p.arc / MAX_STEP);
      const d = p.arc / n;
      const rad = Math.PI / 180;
      const W = R * p.arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = p.angle - p.arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${p.height}px;left:${(-chord / 2).toFixed(2)}px;top:${p.y - p.height / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${renderPanelInner(p, W.toFixed(1), p.height)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi: p.angle, back: null as boolean | null };
    });

    const place = (deg: number) => {
      spin.style.transform = `rotateY(${deg.toFixed(2)}deg)`;
      for (const item of created) {
        const isBack = Math.cos(((item.phi + deg) * Math.PI) / 180) < 0.02;
        if (isBack !== item.back) {
          item.back = isBack;
          item.el.classList.toggle("bk", isBack);
        }
      }
    };

    place(0);
    if (prefersReduced) {
      return () => path.remove();
    }

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [panels, ringSeconds]);

  const subLines = subtitle.split("\n");
  const leftLines = leftCard.title.split("\n");
  const leftSubLines = leftCard.subtitle.split("\n");
  const rightLines = rightCard.title.split("\n");
  const rightSubLines = rightCard.subtitle.split("\n");
  const trustLines = trustedText.split("\n");
  const cornerLines = cornerTagline.split("\n");

  return (
    <section className={`oh ${className ?? ""}`}>
      <style>{CSS}</style>

      {/* Desktop / Tablet Scaled 3D Orbit Stage */}
      <div ref={desktopRef} className="oh-desktop hidden md:block">
        <div className="oh-stage">
          <div className="oh-halo" />

          {/* Serif Display Headline */}
          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>

          {/* Subtitle */}
          <p className="abs sub">
            {subLines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>

          {/* CTAs */}
          <div className="abs oh-ctas">
            <button type="button" onClick={onPrimaryClick} className="oh-btn oh-btn-primary">
              <span>{primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href={secondaryHref} className="oh-btn oh-btn-secondary">
              <span className="oh-play">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
              <span>{secondaryCta}</span>
            </Link>
          </div>

          {/* Connector Curves */}
          <svg className="abs lines" viewBox="0 0 1440 940" aria-hidden="true">
            <path
              className="base"
              style={{ "--len": "240" } as CSSProperties}
              d="M220 468C220 538 268 602 418 616"
            />
            <path
              className="base"
              style={{ "--len": "230" } as CSSProperties}
              d="M1222 554C1218 606 1178 648 1020 662"
            />
            <path className="pulse" d="M220 468C220 538 268 602 418 616" />
            <path className="pulse r" d="M1222 554C1218 606 1178 648 1020 662" />
          </svg>

          {/* 3D Scene: Central Portrait + Curved Orbiting Glass Cards */}
          <div className="abs scene">
            <div className="world">
              <div className="oh-center-wrap">
                <img src={centerImage} alt={centerAlt} />
                <div className="oh-center-caption">
                  <b>{centerName}</b>
                  <small>{centerRole}</small>
                </div>
              </div>

              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Left Card */}
          <div className="card cardL">
            <span className="wave">
              <b />
              <b />
              <b />
              <b />
              <b />
            </span>
            <h4>
              {leftLines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </h4>
            <p>
              {leftSubLines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </p>
          </div>

          {/* Floating Right Card */}
          <div className="card cardR">
            <span className="stack">
              {(rightCard.avatars ?? []).map((src) => (
                <i key={src} style={{ backgroundImage: `url(${src})` }} />
              ))}
              <i className="plus">+</i>
            </span>
            <h4>
              {rightLines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </h4>
            <p>
              {rightSubLines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </p>
          </div>

          {/* Rotating Circular Badge */}
          <div className="abs badge" aria-hidden="true">
            <svg className="badge-orb" viewBox="0 0 96 96">
              <defs>
                <path
                  id="oh-badge-circle"
                  d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"
                />
              </defs>
              <text>
                <textPath href="#oh-badge-circle" startOffset="0" textLength="232">
                  {badgeText}
                </textPath>
              </text>
            </svg>
            <svg className="badge-star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#b68d4f"
              />
            </svg>
          </div>

          {/* Bottom-left Trust Note */}
          <span className="abs tl-line" />
          <p className="abs trusted">
            {trustLines.map((l, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {l}
              </span>
            ))}
          </p>
          <div className="abs avs">
            {trustedAvatars.map((src) => (
              <i key={src} style={{ backgroundImage: `url(${src})` }} />
            ))}
            <i className="plus">+</i>
          </div>

          {/* Bottom-right Tagline */}
          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#b68d4f"
            />
          </svg>
          <span className="abs br-line" />
          <p className="abs calm">
            {cornerLines.map((l, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {l}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Native Responsive Mobile Hero */}
      <div className="md:hidden px-5 pt-28 pb-12 text-center bg-ivory-100">
        <h1 className="font-display text-4xl font-semibold leading-[1.04] text-navy-900 sm:text-5xl">
          {titleLine1}
          <br />
          <span className="italic font-normal text-gold-600">{titleLine2}</span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
          {subtitle.replace("\n", " ")}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onPrimaryClick}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory-50 shadow-md"
          >
            {primaryCta}
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-navy-900"
          >
            <Play className="h-3.5 w-3.5 fill-current text-gold-600" />
            {secondaryCta}
          </Link>
        </div>

        {/* Arched Portrait + Orbiting Program Pills */}
        <div className="relative mx-auto mt-9 max-w-[280px]">
          <div className="relative aspect-[4/4.8] overflow-hidden rounded-t-full rounded-b-3xl border-4 border-white bg-navy-900 shadow-2xl">
            <Image
              src={centerImage}
              alt={centerAlt}
              fill
              priority
              sizes="280px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent px-4 pb-4 pt-10 text-ivory-50">
              <p className="font-display text-xl font-semibold">{centerName}</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold-200">{centerRole}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {["Cabin Crew", "Personality Dev", "Spoken English", "Interviews", "Grooming", "Garbh Sanskar"].map(
            (tag) => (
              <span
                key={tag}
                className="rounded-full border border-ivory-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy-900 shadow-xs"
              >
                {tag}
              </span>
            )
          )}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-xs text-ink-secondary">
          <span className="flex items-center text-gold-500">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          <span className="font-semibold text-navy-900">5.0</span> Google Rated · Pune
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
