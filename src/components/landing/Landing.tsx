import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import clsx from "clsx";
import {
  type CSSProperties,
  type ReactNode,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  EMAIL,
  GITHUB,
  JUMP_EVENT,
  SECTION_KEYS,
  SOCIAL_LINKS,
} from "@site/src/data/site";

import posts from "@posts-data";
import challengesThumb from "../../pages/img/project-thumbnails/design-challenges-thumb.gif";
import patternsThumb from "../../pages/img/project-thumbnails/design-patterns-thumb.png";
import deckThumb from "../../pages/img/project-thumbnails/flutter-deck-thumb.png";

import { HILLS, SKY, TUFTS, WORLD } from "./art";
import { type Snapper, createSnapper } from "./snap";

import "./landing.css";

const S = [1, 3, 5, 7, 9];
const FLY = [0.9, 0.9, 0.85, 0.75, 0.6];
const U = 11.2;
const REST = [0, 1.1, 2.5, 4.5, 6.5, 8.5, U];
const STEP = 0.5;
const METERS = [0, 120, 200, 250, 271, 280];
const LIES = [
  "next to the rubber duck",
  "under the 404 sign",
  "next to a known bug",
  "inside the circle",
];
const DISCS = [
  { face: "#C6F432", edge: "#8DB51A", ink: "#0B0B12" },
  { face: "#FF6B4A", edge: "#C2412A", ink: "#0B0B12" },
  { face: "#8B7CFF", edge: "#5A49E0", ink: "#FFFFFF" },
  { face: "#FF9F1C", edge: "#C47400", ink: "#0B0B12" },
  { face: "#F2F2F5", edge: "#B9BACB", ink: "#0B0B12" },
];
const SHOTS = [0.3, S[0] + 1.4, S[1] + 1.4, S[2] + 1.4, S[3] + 1.4, U - 0.1];
const SHOT_NAMES = [
  "Tee pad",
  "Throw 1 · Driver · About",
  "Throw 2 · Fairway · Talks",
  "Throw 3 · Midrange · Writing",
  "Throw 4 · Approach · Open source",
  "Throw 5 · Putter · Say hi",
];

const TALKS = [
  {
    title: "From fear to air: embracing over-the-air app updates",
    dek: "Code push, feature flags, server-driven UI.",
    to: "/ota-app-updates/",
  },
  {
    title: "Cat-like Development: Flutter for Efficiency",
    dek: "Maximum outcome, minimum effort.",
    to: "/ldd/",
  },
  {
    title: "Make smarter decisions faster with Firebase Remote Config",
    dek: "Change app behaviour without an update.",
    to: "/f3-firebase-remote-config/",
  },
];

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const ARTICLE_COUNT = String(posts.length);

const POSTS = posts.slice(0, 3).map((p) => ({
  title: p.title,
  meta: [monthYear.format(new Date(p.date)), p.readingTime ? `${Math.max(1, Math.ceil(p.readingTime))} min` : ""]
    .filter(Boolean)
    .join(" · "),
  img: p.image,
  to: p.permalink,
}));

const PROJECTS = [
  {
    name: "flutter_deck",
    dek: "Slide decks, written in Flutter.",
    img: deckThumb,
    href: "https://flutterdeck.dev",
  },
  {
    name: "flutter_design_patterns",
    dek: "All 23 OOP patterns in Dart.",
    img: patternsThumb,
    href: "https://flutterdesignpatterns.com/",
  },
  {
    name: "flutter_design_challenges",
    dek: "UI experiments with motion.",
    img: challengesThumb,
    href: "https://github.com/mkobuolys/flutter-design-challenges",
  },
];

type Mode = "scroll" | "static";

const trackHeight = (H: number) => Math.round(U * H * STEP + H);
const snapTop = (u: number, H: number) => Math.round((u / U) * (trackHeight(H) - H));

const cl = (x: number) => Math.max(0, Math.min(1, x));
const ez = (t: number) => t * t * (3 - 2 * t);

type Pt = [number, number];
const bez = (P: Pt[], t: number): Pt => {
  const v = 1 - t;
  return [0, 1].map(
    (k) =>
      v * v * v * P[0][k] +
      3 * v * v * t * P[1][k] +
      3 * v * t * t * P[2][k] +
      t * t * t * P[3][k],
  ) as Pt;
};

function frame(u: number, W: number, H: number, isStatic: boolean, heroH: number) {
  const R = (a: number, b: number) => ez(cl((u - a) / (b - a)));
  const io = (a: number, b: number, c: number, d: number) =>
    R(a, b) * (1 - R(c, d));
  const wide = W >= 1100;
  const stripTop = wide ? H * 0.53 : H * 0.6;
  const stripH = H - stripTop;
  const g = wide ? 44 : 34;
  const gY = stripH - g;
  const Wu = wide ? W : Math.max(W, 620);
  const Wc = 3.45 * Wu;
  const X = [0.17, 1.05, 1.85, 2.5, 2.95].map((v) => v * Wu);
  const bkX = 3.2 * Wu;
  const bkW = wide ? 130 : 96;
  const chainH = 130 * (bkW / 130);
  const trayH = 65 * (bkW / 130);
  const rel = wide ? 110 : 80;
  const launch = [9, 8, 6, 4, 1.5];
  const dw = wide ? 64 : 46;
  const dh = (dw * 52) / 120;

  const paths: Pt[][] = [0, 1, 2, 3, 4].map((k) => {
    const A = X[k];
    const B = k < 4 ? X[k + 1] : bkX;
    const d = B - A;
    const tn = Math.tan((launch[k] * Math.PI) / 180);
    const hB = k < 4 ? dh * 0.3 : chainH;
    const P1: Pt = [A + 0.35 * d, rel + 0.35 * d * tn];
    const P2: Pt =
      k < 4
        ? [A + 0.74 * d, P1[1] + 0.04 * d * tn]
        : [A + 0.7 * d, (rel + chainH) / 2 + 2];
    return [[A, rel], P1, P2, [B, hB]];
  });

  const yOf = (h: number) => gY - h;
  const discs: { style: CSSProperties; shadow: CSSProperties; spin: string }[] =
    [];
  const tags: { x: number; a: string; b: string; ta: number }[] = [];
  let camX = X[0];
  let travelled = 0;
  let trD = "M0 0";
  let trS: CSSProperties = { opacity: 0 };
  const so = [1, 1, 1, 1, 1];

  for (let k = 0; k < 5; k++) {
    const c = DISCS[k];
    const l = u - S[k];
    const P = paths[k];
    let x = P[0][0];
    let h = rel;
    let ang = 0;
    let spin = 0;
    let op = 0;
    let scale = 1;
    const tRaw = cl((l - 0.1) / (FLY[k] - 0.1));
    const tf = 1 - (1 - tRaw) * (1 - tRaw);
    if (k === 0 && l < 0) {
      op = R(0.55, 0.95);
      scale = 0.6 + 0.4 * op;
      if (u > 0.55) so[0] = 0;
    } else if (l < 0) {
      op = 0;
    } else if (l < 0.1) {
      op = 1;
      scale = k > 0 ? 0.6 + 4 * l : 1;
    } else if (tRaw < 1) {
      const a = bez(P, tf);
      const b = bez(P, Math.min(1, tf + 0.01));
      x = a[0];
      h = a[1];
      op = 1;
      ang = -Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.2958;
      spin = tf * (k === 4 ? 900 : 2600);
    } else {
      x = P[3][0];
      op = 1;
      if (k < 4) h = P[3][1];
      else {
        const dd = ez(cl((l - FLY[k]) / 0.15));
        h = chainH - (chainH - trayH) * dd;
      }
    }
    if (k > 0 && l >= 0) so[k] = 0;
    if (l >= 0 || k === 0) {
      camX = x;
      travelled =
        METERS[k] + (METERS[k + 1] - METERS[k]) * (l >= 0.1 ? tf : 0);
    }
    if (l >= 0.1 && l < FLY[k] + 0.2) {
      let L = 0;
      let pv = bez(P, 0);
      for (let i = 1; i <= 30; i++) {
        const q = bez(P, i / 30);
        L += Math.hypot(q[0] - pv[0], q[1] - pv[1]);
        pv = q;
      }
      trD = `M${P[0][0]} ${yOf(P[0][1])} C${P[1][0]} ${yOf(P[1][1])}, ${P[2][0]} ${yOf(P[2][1])}, ${P[3][0]} ${yOf(P[3][1])}`;
      trS = {
        strokeDasharray: L,
        strokeDashoffset: L * (1 - tf),
        opacity: 1 - ez(cl((l - FLY[k]) / 0.2)),
      };
    }
    const sz = dw * scale;
    discs.push({
      spin: `scale(1 0.24) rotate(${spin})`,
      style: {
        ["--dg" as string]: c.face,
        left: x - sz / 2,
        top: yOf(h) - (sz * 52) / 240,
        width: sz,
        height: (sz * 52) / 120,
        transform: `rotate(${ang}deg)`,
        opacity: op,
      },
      shadow: {
        left: x - dw * 0.4,
        top: gY - 3,
        width: dw * 0.8,
        background: `rgba(0,0,0,${0.22 * op * Math.max(0.2, 1 - h / 220)})`,
      },
    });
    if (k < 4) {
      const shown = l >= FLY[k] && u < S[k + 1] + 0.2;
      tags.push({
        x: P[3][0],
        a: `Lie ${k + 1} · ${k === 3 ? `${280 - METERS[4]} m to go` : `${METERS[k + 1]} m`}`,
        b: LIES[k],
        ta: shown ? ez(cl((l - FLY[k]) / 0.15)) : 0,
      });
    }
  }

  const holed = S[4] + FLY[4];
  const cam = Math.max(
    0,
    Math.min(Wc - W, u >= holed ? Wc - W : camX - W * (wide ? 0.35 : 0.3)),
  );
  const contactIn = R(holed + 0.3, holed + 0.6);
  const half = wide ? 150 : 138;
  const heroOut = R(0.45, 0.8);
  const heroTop = wide ? Math.max(104, H * 0.13) : 84;
  const drop = Math.max(0, heroTop + heroH + 16 - (H - g - 180)) * (1 - heroOut);
  const cardTop = Math.max(104, H * 0.13);
  const tagTop = gY - (wide ? 150 : 156);
  const hudRoom = wide || H >= 740;
  const hudTop = wide ? stripTop + 12 : stripTop + tagTop - 46;

  const panel = (k: number) => {
    const l = u - S[k];
    const inT = ez(cl((l - FLY[k]) / 0.3));
    const o = inT * (1 - ez(cl((l - 1.8) / 0.2)));
    const style: CSSProperties = wide
      ? {
          left: "50%",
          top: 92,
          width: Math.min(1060, W - 48),
          transform: `translate(-50%, ${(1 - inT) * 24}px)`,
        }
      : {
          left: 12,
          right: 12,
          top: 84,
          maxHeight: stripTop + tagTop - 96 - (hudRoom ? 46 : 0),
          overflowY: "auto",
          transform: `translateY(${(1 - inT) * 20}px)`,
        };
    return { ...style, opacity: o, pointerEvents: o > 0.5 ? "auto" : "none" } as CSSProperties;
  };

  return {
    wide,
    toPin: Math.max(0, Math.round(280 - travelled)),
    vars: {
      "--g": `${g}px`,
      "--bagW": `${wide ? 112 : 78}px`,
      "--bkW": `${bkW}px`,
      "--so0": so[0],
      "--so1": so[1],
      "--so2": so[2],
      "--so3": so[3],
      "--so4": so[4],
    } as CSSProperties,
    discs,
    tags: tags.map((t) => ({
      ...t,
      style: {
        left: Math.max(cam + half, Math.min(cam + W - half, t.x)),
        top: tagTop,
        transform: `translate(-50%, ${(1 - t.ta) * 10}px)`,
        opacity: t.ta,
      } as CSSProperties,
    })),
    trD,
    trS,
    stripH,
    Wc,
    hit: u >= holed && u < holed + 0.4,
    wrap: { height: H } as CSSProperties,
    strip: {
      top: stripTop,
      height: stripH,
      transform: drop > 0 ? `translateY(${drop}px)` : undefined,
    } as CSSProperties,
    sky: { width: W * 1.6, transform: `translateX(${-cam * 0.15}px)` } as CSSProperties,
    hills: {
      bottom: g - 2,
      width: W + Wc * 0.4,
      height: stripH * 0.5,
      transform: `translateX(${-cam * 0.4}px)`,
    } as CSSProperties,
    grass: { height: g } as CSSProperties,
    world: { width: Wc, height: stripH, transform: `translateX(${-cam}px)` } as CSSProperties,
    tufts: { bottom: g - 12, width: Wc } as CSSProperties,
    hero: {
      ...(wide
        ? { left: "6%", top: heroTop, width: "48%" }
        : { left: 20, right: 20, top: heroTop }),
      transform: `translateY(${-30 * heroOut}px)`,
      opacity: 1 - heroOut,
    } as CSSProperties,
    card: (wide
      ? {
          right: "8%",
          top: cardTop,
          transformOrigin: "100% 0",
          transform: `scale(${Math.min(0.72, (H - g - 190 - cardTop) / 480)}) translateY(${-30 * heroOut}px) rotate(3deg)`,
          opacity: 1 - heroOut,
        }
      : { display: "none" }) as CSSProperties,
    hint: { opacity: isStatic ? 0 : 1 - R(0.05, 0.3) } as CSSProperties,
    capTee: {
      top: wide ? 130 : 100,
      width: Math.min(760, W - 40),
      transform: `translate(-50%, ${(1 - R(0.55, 0.8)) * 20}px)`,
      opacity: io(0.55, 0.8, 1.55, 1.8),
    } as CSSProperties,
    panels: [0, 1, 2, 3].map(panel),
    capChains: {
      top: stripTop * 0.32,
      transform: `translateX(-50%) scale(${0.9 + 0.1 * R(holed - 0.05, holed + 0.1)})`,
      opacity: io(holed - 0.05, holed + 0.1, holed + 0.25, holed + 0.35),
    } as CSSProperties,
    contact: {
      ...(wide
        ? {
            left: "50%",
            top: 96,
            width: Math.min(820, W - 48),
            transform: `translate(-50%, ${(1 - contactIn) * 24}px)`,
          }
        : { left: 20, right: 20, top: 92, transform: `translateY(${(1 - contactIn) * 20}px)` }),
      opacity: contactIn,
      pointerEvents: contactIn > 0.5 ? "auto" : "none",
    } as CSSProperties,
    hud: {
      left: wide ? 24 : 12,
      top: hudTop,
      opacity: hudRoom ? R(0.9, 1.1) * (1 - contactIn) : 0,
    } as CSSProperties,
    bar: { width: `${(u / U) * 100}%`, opacity: isStatic ? 0 : 1 } as CSSProperties,
  };
}

type Frame = ReturnType<typeof frame>;

function Course({ f }: { f: Frame }) {
  return (
    <div aria-hidden="true" className="kzl-strip" style={f.strip}>
      <div className="kzl-sky" style={f.sky} dangerouslySetInnerHTML={{ __html: SKY }} />
      <svg
        className="kzl-hills"
        viewBox="0 0 2000 200"
        preserveAspectRatio="none"
        style={f.hills}
        dangerouslySetInnerHTML={{ __html: HILLS }}
      />
      <div className="kzl-grass" style={f.grass} />
      <div className={clsx("kzl-world", f.hit && "kzl-hit")} style={f.world}>
        <div dangerouslySetInnerHTML={{ __html: WORLD }} />
        <svg
          className="kzl-tufts"
          width="100%"
          height="30"
          style={f.tufts}
          dangerouslySetInnerHTML={{ __html: TUFTS }}
        />
        <svg
          className="kzl-tracer"
          viewBox={`0 0 ${f.Wc} ${f.stripH}`}
          style={{ width: f.Wc, height: f.stripH }}
        >
          <path d={f.trD} style={f.trS} />
        </svg>
        {f.discs.map((d, i) => (
          <div key={i}>
            <div className="kzl-disc-shadow" style={d.shadow} />
            <div className="kzl-disc fdisc" style={d.style}>
              <svg viewBox="-60 -26 120 52">
                <path
                  d="M-50 0 C -49 7, -28 14, 0 15 C 28 14, 49 7, 50 0 Z"
                  fill={DISCS[i].edge}
                />
                <ellipse cx="0" cy="0" rx="50" ry="12" fill={DISCS[i].face} />
                <g transform={d.spin}>
                  <circle
                    r="30"
                    fill="none"
                    stroke={DISCS[i].ink}
                    strokeOpacity=".3"
                    strokeWidth="3"
                  />
                  <text
                    y="7"
                    textAnchor="middle"
                    className="kzl-disc-mk"
                    fill={DISCS[i].ink}
                  >
                    MK
                  </text>
                </g>
                <ellipse
                  cx="0"
                  cy="0"
                  rx="50"
                  ry="12"
                  fill="none"
                  stroke={DISCS[i].edge}
                  strokeWidth="1.5"
                />
                <ellipse cx="-14" cy="-4" rx="20" ry="4" fill="rgba(255,255,255,.45)" />
              </svg>
            </div>
          </div>
        ))}
        {f.tags.map((t) => (
          <div key={t.a} className="kzl-lie" style={t.style}>
            <span className="kzl-lie-a">{t.a}</span> {t.b}
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ value, label, small }: { value: string; label: string; small?: boolean }) {
  return (
    <div className={small ? "kzl-stat kzl-stat--sm" : "kzl-stat"}>
      <div className="kzl-stat-v">{value}</div>
      <div className="kzl-stat-l">{label}</div>
    </div>
  );
}

const HeroBody = memo(function HeroBody() {
  return (
    <>
      <div className="kzl-badge">
        <span className="kzl-badge-dot" />
        Mobile Tech Lead · GDE · Kaunas, LT
      </div>
      <h1 className="kzl-h1">
        Labas!
        <br />
        I'm{" "}
        <span className="kz-visually-hidden">Mangirdas.</span>
        <span className="kzl-wob" aria-hidden="true">
          {"Mangirdas.".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </span>
      </h1>
      <p className="kzl-gloss">// "labas" [LAH-bus]: Lithuanian for "hi"</p>
      <p className="kzl-intro">
        I'm a mobile tech lead at Billo and a Google Developer Expert for
        Flutter &amp; Dart. When I'm not shipping apps, I'm probably out on a
        disc golf course. Grab a disc.
      </p>
      <div className="kzl-pc">
        <img src="/img/mk_avatar.png" alt="" className="kzl-pc-img" />
        <div className="kzl-pc-body">
          <div className="kzl-pc-top">
            <span>PLAYER CARD · KAUNAS, LT</span>
            <span className="kzl-player-gde">GDE</span>
          </div>
          <div className="kzl-pc-name">Mangirdas Kazlauskas</div>
          <div className="kzl-pc-role">Mobile Tech Lead @ Billo</div>
          <div className="kzl-pc-stats">
            <span><b>50+</b> talks</span>
            <span><b>{ARTICLE_COUNT}</b> articles</span>
            <span><b>3k+</b> stars</span>
          </div>
        </div>
      </div>
    </>
  );
});

const PlayerCard = memo(function PlayerCard() {
  return (
    <div className="kzl-player">
      <div className="kzl-player-top">
        <span>PLAYER CARD · 2026</span>
        <span className="kzl-player-gde">GDE</span>
      </div>
      <img src="/img/mk_avatar.png" alt="Mangirdas Kazlauskas" className="kzl-player-img" />
      <div className="kzl-player-name">Mangirdas Kazlauskas</div>
      <div className="kzl-player-role">Mobile Tech Lead @ Billo</div>
      <div className="kzl-player-stats">
        <Stat small value="50+" label="talks" />
        <Stat small value={ARTICLE_COUNT} label="articles" />
        <Stat small value="3k+" label="GitHub stars" />
      </div>
    </div>
  );
});

const AboutBody = memo(function AboutBody() {
  return (
    <>
      <div className="pcol" style={{ flex: "1 1 300px" }}>
        <h2 className="kzl-h2">About me.</h2>
        <p className="ptxt kzl-p">
          At Billo, I lead the mobile app of our marketplace, but I'm a
          full-stack engineer at heart and work across the whole product, web
          included. I'm a Google Developer Expert for Flutter &amp; Dart and I
          run the Flutter Vilnius community.
        </p>
      </div>
      <div className="pcol" style={{ flex: "1 1 380px" }}>
        <div className="stats3">
          <Stat value="50+" label="public talks" />
          <Stat value={ARTICLE_COUNT} label="articles written" />
          <Stat value="3k+" label="GitHub stars" />
        </div>
        <p className="ptxt kzl-p kzl-mut hide-m" style={{ fontSize: 15, marginTop: 14 }}>
          I love explaining how things work, on stage and in writing.
        </p>
      </div>
    </>
  );
});

const TalksBody = memo(function TalksBody() {
  return (
    <>
      <div className="pcol" style={{ flex: "1 1 300px" }}>
        <h2 className="kzl-h2">On stage.</h2>
        <p className="ptxt kzl-p kzl-mut">
          50+ public talks at conferences and meetups, including Fluttercon,
          Appdevcon and Build Stuff.
        </p>
        <Link to="/presentations/" className="kzl-more">
          All talks &amp; slides →
        </Link>
      </div>
      <div className="pcol" style={{ flex: "1 1 380px" }}>
        {TALKS.map((t, i) => (
          <a key={t.to} href={t.to} className="kzl-talk">
            <span className="kzl-talk-n">0{i + 1}</span>
            <span>
              <span className="kzl-talk-t">{t.title}</span>
              <span className="kzl-talk-d hide-m">{t.dek}</span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
});

const WritingBody = memo(function WritingBody() {
  return (
    <>
      <div className="pcol" style={{ flex: "1 1 280px" }}>
        <h2 className="kzl-h2">Written down.</h2>
        <p className="ptxt kzl-p kzl-mut">
          {ARTICLE_COUNT} articles, from a 23-part design patterns series to generative
          AI.
        </p>
        <Link to="/blog/" className="kzl-more">
          Read the blog →
        </Link>
      </div>
      <div className="pcol cards3" style={{ flex: "2 1 460px" }}>
        {POSTS.map((p) => (
          <Link key={p.to} to={p.to} className="kzl-mini lift">
            {p.img && (
              <img className="cimg" src={p.img} alt="" loading="lazy" style={{ aspectRatio: "16 / 9" }} />
            )}
            <div className="kzl-mini-body">
              <div className="kzl-mini-meta">{p.meta}</div>
              <div className="kzl-mini-title">{p.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
});

const CodeBody = memo(function CodeBody() {
  return (
    <>
      <div className="pcol" style={{ flex: "1 1 280px" }}>
        <h2 className="kzl-h2">Built in public.</h2>
        <p className="ptxt kzl-p kzl-mut">
          3k+ GitHub stars across my open-source projects.
        </p>
        <a href={GITHUB} className="kzl-more" target="_blank" rel="noopener noreferrer">
          github.com/mkobuolys →
        </a>
      </div>
      <div className="pcol cards3" style={{ flex: "2 1 460px" }}>
        {PROJECTS.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="kzl-mini lift"
          >
            <img className="cimg" src={p.img} alt="" loading="lazy" style={{ aspectRatio: "16 / 10" }} />
            <div className="kzl-mini-body">
              <div className="kzl-mini-name">{p.name}</div>
              <div className="kzl-mini-dek">{p.dek}</div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
});

const ContactBody = memo(function ContactBody() {
  return (
    <>
      <div className="kzl-score">
        <span>HOLE 1</span>
        <span>PAR 5</span>
        <span>THROWS 5</span>
        <span className="kzl-score-e">E</span>
      </div>
      <h2 className="kzl-par">Let's be on PAR.</h2>
      <p className="ptxt kzl-p kzl-mut" style={{ maxWidth: 560 }}>
        Talk invites, mentoring, a tricky technical question, or a round in
        Kaunas. I'll bring the discs.
      </p>
      <a href={`mailto:${EMAIL}`} className="kzl-email">
        {EMAIL}
      </a>
      <div className="kzl-socials">
        {SOCIAL_LINKS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="lift">
            {s.label}
          </a>
        ))}
      </div>
    </>
  );
});

const NO_SCRIPT = `
.kzl--pending .kzl-track { height: auto !important; }
.kzl--pending .kzl-frame {
  position: relative; height: auto !important; overflow: visible;
  display: flex; flex-direction: column; gap: 24px;
  max-width: 1100px; margin: 0 auto; padding: 96px 20px 48px;
}
.kzl--pending .kzl-strip, .kzl--pending .kzl-card, .kzl--pending .kzl-hint,
.kzl--pending .kzl-captee, .kzl--pending .kzl-chains, .kzl--pending .kzl-hud,
.kzl--pending .kzl-bar { display: none !important; }
.kzl--pending .kzl-cap {
  position: static !important; width: auto !important;
  opacity: 1 !important; transform: none !important; pointer-events: auto !important;
}
`;

function visibility(isStatic: boolean, style: CSSProperties) {
  if (!isStatic || Number(style.opacity ?? 1) >= 0.5) return { style };
  return {
    style: { ...style, visibility: "hidden" as const },
    inert: true,
    "aria-hidden": true as const,
  };
}

function Story({
  f,
  isStatic,
  label,
  onPanelFocus,
  heroRef,
}: {
  f: Frame;
  isStatic: boolean;
  label: string;
  onPanelFocus: (i: number) => void;
  heroRef?: (el: HTMLDivElement | null) => void;
}) {
  const pid = (key: string) => (isStatic ? undefined : key);
  return (
    <>
      <div ref={heroRef} className="kzl-cap kzl-hero" {...visibility(isStatic, f.hero)}>
        <HeroBody />
        <div className="kzl-hint" style={f.hint} aria-hidden="true">
          <span className="kzl-mouse">
            <span className="kzl-wheel" />
          </span>
          <span>Scroll to tee off</span>
        </div>
      </div>

      <div className="kzl-cap kzl-card" {...visibility(isStatic, f.card)}>
        <PlayerCard />
      </div>

      <div className="kzl-cap kzl-captee" style={f.capTee} aria-hidden="true">
        <div className="kzl-kicker">HOLE 1 · PAR 5 · 280 m</div>
        <div className="kzl-captee-h">Play a hole with me.</div>
      </div>

      <section
        id={pid("about")}
        aria-label="About"
        className="kzl-cap kzl-panel"
        {...visibility(isStatic, f.panels[0])}
        onFocus={() => onPanelFocus(0)}
      >
        <AboutBody />
      </section>

      <section
        id={pid("talks")}
        aria-label="Talks"
        className="kzl-cap kzl-panel"
        {...visibility(isStatic, f.panels[1])}
        onFocus={() => onPanelFocus(1)}
      >
        <TalksBody />
      </section>

      <section
        id={pid("writing")}
        aria-label="Writing"
        className="kzl-cap kzl-panel"
        {...visibility(isStatic, f.panels[2])}
        onFocus={() => onPanelFocus(2)}
      >
        <WritingBody />
      </section>

      <section
        id={pid("code")}
        aria-label="Code"
        className="kzl-cap kzl-panel"
        {...visibility(isStatic, f.panels[3])}
        onFocus={() => onPanelFocus(3)}
      >
        <CodeBody />
      </section>

      <div className="kzl-cap kzl-chains" style={f.capChains} aria-hidden="true">
        Chains.
      </div>

      <section
        id={pid("contact")}
        aria-label="Contact"
        className="kzl-cap kzl-contact"
        {...visibility(isStatic, f.contact)}
        onFocus={() => onPanelFocus(4)}
      >
        <ContactBody />
      </section>

      <div className="kzl-cap kzl-hud" style={f.hud} aria-hidden="true">
        <span className="kzl-mut">to the pin</span> <b>{f.toPin} m</b>
      </div>

      {isStatic && <div className="kzl-shot">{label}</div>}
      <div aria-hidden="true" className="kzl-bar" style={f.bar} />
    </>
  );
}

export default function Landing(): ReactNode {
  const brokenLinks = useBrokenLinks();
  SECTION_KEYS.forEach((key) => brokenLinks.collectAnchor(key));
  const track = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("scroll");
  const [size, setSize] = useState({ W: 1440, H: 820 });
  const [u, setU] = useState(0);
  const [ready, setReady] = useState(false);
  const [heroH, setHeroH] = useState(0);
  const heroObserver = useRef<ResizeObserver | null>(null);
  const heroRef = useCallback((el: HTMLDivElement | null) => {
    heroObserver.current?.disconnect();
    heroObserver.current = null;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeroH(Math.round(el.offsetHeight)));
    ro.observe(el);
    heroObserver.current = ro;
  }, []);
  const state = useRef({ mode, H: size.H });
  state.current = { mode, H: size.H };

  const measure = useCallback(() => {
    const vh = window.innerHeight || 820;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next: Mode = vh > 1300 || reduce ? "static" : "scroll";
    const W = Math.round(track.current?.getBoundingClientRect().width || window.innerWidth) || 1440;
    const H = next === "scroll" ? Math.max(560, vh) : 820;
    const toolbarOnly = (s: { W: number; H: number }) =>
      next === "scroll" && state.current.mode === "scroll" && Math.abs(s.H - H) < 150;
    setMode(next);
    setSize((s) => (s.W === W && (s.H === H || toolbarOnly(s)) ? s : { W, H }));
  }, []);

  const tick = useCallback(() => {
    const el = track.current;
    if (state.current.mode !== "scroll" || !el) return;
    const r = el.getBoundingClientRect();
    const p = cl(-r.top / Math.max(1, r.height - state.current.H));
    const next = p * U;
    setU((prev) => (Math.abs(next - prev) > 0.003 ? next : prev));
  }, []);

  const snapper = useRef<Snapper | null>(null);

  const snaps = useCallback(() => {
    const el = track.current;
    if (state.current.mode !== "scroll" || !el) return null;
    const top = el.getBoundingClientRect().top + window.scrollY;
    return REST.map((r) => Math.round(top + snapTop(r, state.current.H)));
  }, []);

  const jump = useCallback(
    (i: number, behavior: ScrollBehavior = "smooth") => {
      if (state.current.mode === "static") {
        document.getElementById(`kzf-${i + 1}`)?.scrollIntoView({ behavior, block: "start" });
        return;
      }
      const target = snaps()?.[i + 2];
      if (target !== undefined) snapper.current?.animateTo(target, behavior !== "smooth");
    },
    [snaps],
  );

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        tick();
      });
    };
    const onJump = (e: Event) => jump((e as CustomEvent<number>).detail);
    const fromHash = () => {
      const i = SECTION_KEYS.findIndex((key) => `#${key}` === window.location.hash);
      if (i >= 0) setTimeout(() => jump(i, "auto"), 60);
    };
    snapper.current = createSnapper(snaps);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener(JUMP_EVENT, onJump);
    window.addEventListener("hashchange", fromHash);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", measure);
    measure();
    setReady(true);
    fromHash();
    return () => {
      cancelAnimationFrame(raf);
      snapper.current?.destroy();
      snapper.current = null;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener(JUMP_EVENT, onJump);
      window.removeEventListener("hashchange", fromHash);
      mq.removeEventListener("change", measure);
    };
  }, [jump, measure, snaps, tick]);

  const prevSize = useRef<typeof size | null>(null);
  useEffect(() => {
    if (ready && prevSize.current && prevSize.current !== size) snapper.current?.snapNearest();
    prevSize.current = ready ? size : null;
    tick();
  }, [mode, size, ready, tick]);

  const isStatic = mode === "static";
  const live = isStatic ? null : frame(u, size.W, size.H, false, heroH);

  const liveFrame = useRef(live);
  liveFrame.current = live;
  const onPanelFocus = useCallback(
    (i: number) => {
      const f = liveFrame.current;
      if (!f) return;
      const style = i < 4 ? f.panels[i] : f.contact;
      if (Number(style.opacity ?? 1) < 0.5) jump(i, "auto");
    },
    [jump],
  );

  const frames = live
    ? [{ f: live, id: "kzf-live", label: "" }]
    : SHOTS.map((q, i) => ({
        f: frame(q, size.W, size.H, true, heroH),
        id: `kzf-${i}`,
        label: `storyboard ${i + 1}/6 · ${SHOT_NAMES[i]}`,
      }));

  return (
    <div className={clsx("kzl", !ready && "kzl--pending")}>
      <noscript>
        <style>{NO_SCRIPT}</style>
      </noscript>
      <section
        ref={track}
        className="kzl-track"
        style={isStatic ? undefined : { height: trackHeight(size.H) }}
      >
        {frames.map(({ f, id, label }) => (
          <div
            key={id}
            id={id}
            className={clsx("kzl-frame", isStatic && "kzl-frame--static")}
            style={{ ...f.wrap, ...f.vars }}
          >
            <Course f={f} />
            <Story
              f={f}
              isStatic={isStatic}
              label={label}
              onPanelFocus={onPanelFocus}
              heroRef={isStatic ? undefined : heroRef}
            />
          </div>
        ))}
      </section>
    </div>
  );
}
