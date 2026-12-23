/**
 * Petites scènes dessinées sur une grille de 64 × 40 cases, puis affichées en points lumineux par DotScreen.
 * Le personnage est toujours le même : le point bleu de Reborn.
 */
export const COLS = 64;
export const ROWS = 40;

export type SceneState = {
  /** Secondes depuis la première image */
  t: number;
  /** Secondes depuis le dernier déclenchement (Infinity si la scène n'a pas encore été jouée) */
  hit: number;
  dt: number;
  /** Souris ou doigt, en cases ; null en dehors */
  pointer: { x: number; y: number } | null;
  /** Mot prononcé par le point dans la scène du chat */
  word: string;
};
export type Scene = (g: CanvasRenderingContext2D, s: SceneState) => void;

const AZURE = "#0096ff";
const SKY = "#9ad5ff";
const WHITE = "#ffffff";
const INK = "#0a0a0a";
const TAU = Math.PI * 2;

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (p: number) => 1 - Math.pow(1 - p, 3);

const disc = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
};

type Face = { look?: [number, number]; mood?: "calm" | "happy" | "wow"; spin?: number; squash?: number };

/** Le point : un disque et deux yeux, posé sur sa base quand il s'écrase. */
function dot(g: CanvasRenderingContext2D, x: number, y: number, r: number, { look = [0, 0], mood = "calm", spin = 0, squash = 1 }: Face = {}) {
  g.save();
  g.translate(x, y + r * (1 - squash));
  g.rotate(spin);
  g.scale(1 / Math.sqrt(squash), squash);
  g.fillStyle = AZURE;
  disc(g, 0, 0, r);
  g.fillStyle = WHITE;
  g.strokeStyle = WHITE;
  for (const side of [-1, 1]) {
    const ex = side * r * 0.36 + look[0] * r * 0.24;
    const ey = -r * 0.08 + look[1] * r * 0.22;
    if (mood === "happy") {
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(ex - 1.5, ey + 0.8);
      g.lineTo(ex, ey - 0.9);
      g.lineTo(ex + 1.5, ey + 0.8);
      g.stroke();
    } else {
      const w = mood === "wow" ? 2.5 : 1.8;
      const h = mood === "wow" ? 3.4 : 3.6;
      g.fillRect(ex - w / 2, ey - h / 2, w, h);
    }
  }
  g.restore();
}

const toward = (x: number, y: number, p: { x: number; y: number } | null, fallback: [number, number]): [number, number] => {
  if (!p) return fallback;
  const d = Math.hypot(p.x - x, p.y - y) || 1;
  const k = Math.min(1, d / 10);
  return [((p.x - x) / d) * k, ((p.y - y) / d) * k];
};

/* ---------- Audace : se jeter à l'eau ---------- */

function plunge(): Scene {
  let drops: { x: number; y: number; vx: number; vy: number }[] = [];
  let wet = false;
  return (g, { t, hit, dt, pointer }) => {
    const HOP = 0.3;
    const SPLASH = 1.25;
    const UP = 2.1;
    const BACK = 5;
    if (hit < HOP) {
      wet = false;
      drops = [];
    }
    const ring = (x: number) => (hit > SPLASH ? Math.sin(Math.abs(x - 41) * 0.8 - (hit - SPLASH) * 13) * Math.exp(-(hit - SPLASH) * 1.5) * 2.4 : 0);
    const wave = (x: number) => 28 + Math.sin(x * 0.33 + t * 2.1) * 0.8 + Math.sin(x * 0.16 - t * 1.3) * 0.7 + ring(x);

    // Plongeoir
    const spring = hit < HOP ? Math.sin((hit / HOP) * Math.PI) * 3 : hit < 1.6 ? Math.sin((hit - HOP) * 34) * Math.exp(-(hit - HOP) * 4) * 2.4 : 0;
    const idle = hit > BACK + 0.8 ? Math.abs(Math.sin(t * 3)) : 0;
    const bend = spring + (1 - idle) * (hit > BACK + 0.8 ? 0.9 : 0);
    g.strokeStyle = WHITE;
    g.lineWidth = 1.7;
    g.beginPath();
    g.moveTo(0, 17.5);
    g.quadraticCurveTo(9, 17.5, 19, 17.5 + bend);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,0.45)";
    g.fillRect(3, 18.6, 2, 24);

    // Le point
    const home = { x: 14, y: 10.6 };
    if (hit < HOP) {
      const p = hit / HOP;
      dot(g, home.x, home.y + Math.sin(p * Math.PI) * 2.6, 6, { squash: 1 - 0.28 * Math.sin(p * Math.PI), look: [0.6, 0.6] });
    } else if (hit < SPLASH) {
      const p = part(hit, HOP, SPLASH);
      dot(g, lerp(home.x, 41, p), lerp(home.y, 30, p * p * 0.6 + p * 0.4) - 30 * p * (1 - p), 6, { spin: p * TAU, mood: "wow" });
    } else if (hit < UP) {
      const p = part(hit, SPLASH, UP);
      g.globalAlpha = 0.5;
      dot(g, 41 + p * 4, 34 + Math.sin(p * Math.PI) * 3, 6, { mood: "wow", look: [0, -1] });
      g.globalAlpha = 1;
      g.fillStyle = SKY;
      for (let i = 0; i < 4; i++) disc(g, 38 + i * 4 + Math.sin(t * 5 + i), 37 - ((hit * 14 + i * 3) % 9), 0.7);
    } else if (hit < BACK) {
      const rise = ease(part(hit, UP, UP + 0.35));
      const x = 45;
      dot(g, x, lerp(35, wave(x) - 2.4, rise) + Math.sin(t * 3) * 0.4, 6, { mood: "happy" });
    } else if (hit < BACK + 0.8) {
      const p = part(hit, BACK, BACK + 0.8);
      dot(g, lerp(45, home.x, p), lerp(25, home.y, p) - 40 * p * (1 - p), 6, { spin: -p * TAU, mood: "happy" });
    } else {
      dot(g, home.x, home.y + (1 - idle) * 0.9 - idle * 2.6, 6, { look: toward(home.x, home.y, pointer, [0.7, 0.7]), squash: 1 - (1 - idle) * 0.12 });
    }

    // Eau, par-dessus le point quand il est dedans
    g.beginPath();
    g.moveTo(20, ROWS);
    for (let x = 20; x <= COLS; x++) g.lineTo(x, wave(x));
    g.lineTo(COLS, ROWS);
    g.closePath();
    g.fillStyle = "rgba(0,150,255,0.5)";
    g.fill();
    g.strokeStyle = SKY;
    g.lineWidth = 1.2;
    g.beginPath();
    for (let x = 20; x <= COLS; x++) g.lineTo(x, wave(x));
    g.stroke();

    // Éclaboussures
    if (hit > SPLASH && hit < SPLASH + 0.2 && !wet) {
      wet = true;
      drops = Array.from({ length: 18 }, (_, i) => ({ x: 41 + (i - 9) * 0.5, y: 27, vx: (i - 8.5) * 2.6, vy: -24 - ((i * 7) % 5) * 5 }));
    }
    g.fillStyle = WHITE;
    drops = drops.filter((d) => d.y < 30);
    for (const d of drops) {
      d.vy += 62 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      disc(g, d.x, d.y, 0.8);
    }
  };
}

/* ---------- Clarté : appeler un chat un chat ---------- */

/** Lettres 5 × 7, seulement celles dont la scène a besoin. */
const FONT: Record<string, string[]> = {
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
};
function write(g: CanvasRenderingContext2D, text: string, x: number, y: number) {
  [...text].forEach((c, i) =>
    FONT[c]?.forEach((row, r) => [...row].forEach((v, k) => v === "1" && g.fillRect(x + i * 6 + k, y + r, 1, 1))),
  );
}

function cat(): Scene {
  return (g, { t, hit, pointer, word }) => {
    const said = hit > 0.2 && hit < 3.4;
    const nod = hit > 1.2 && hit < 2.4 ? Math.abs(Math.sin((hit - 1.2) * (TAU / 1.2))) * 1.8 : 0;
    const perk = hit > 0.35 && hit < 3.4 ? 1 : 0;

    // Sol
    g.fillStyle = "rgba(255,255,255,0.28)";
    g.fillRect(4, 37, COLS - 8, 1);

    // Queue, corps, tête
    g.strokeStyle = WHITE;
    g.lineCap = "round";
    g.lineWidth = 2.6;
    const sway = Math.sin(t * (perk ? 5 : 1.9)) * (perk ? 2 : 3.2);
    g.beginPath();
    g.moveTo(53, 35.4);
    g.bezierCurveTo(61, 36, 60, 28, 58 + sway * 0.5, 22 + Math.abs(sway) * 0.4);
    g.stroke();
    g.fillStyle = WHITE;
    g.beginPath();
    g.ellipse(48.5, 30.2, 7.4, 7.6, 0, 0, TAU);
    g.fill();
    const hy = 18 + nod;
    disc(g, 48, hy, 7);
    const twitch = Math.sin(t * 0.9) > 0.96 ? 1.2 : 0;
    for (const side of [-1, 1]) {
      g.beginPath();
      g.moveTo(48 + side * 6.8, hy - 1);
      g.lineTo(48 + side * (5.8 + (side > 0 ? twitch : 0)), hy - 10.6 - perk * 0.8);
      g.lineTo(48 + side * 1.2, hy - 5.6);
      g.fill();
    }
    // Yeux et museau
    const [lx, ly] = toward(48, hy, said ? { x: 14, y: 30 } : pointer, [-0.7, 0.4]);
    const shut = !perk && Math.sin(t * 1.4) > 0.975;
    g.fillStyle = INK;
    for (const side of [-1, 1]) {
      const ex = 48 + side * 3 + lx * 0.9;
      if (shut || nod > 0) g.fillRect(ex - 1.2, hy - 0.2, 2.4, 1);
      else g.fillRect(ex - 1, hy - 1.9 + ly * 0.8, 2, 3.2);
    }
    g.fillStyle = AZURE;
    g.fillRect(47.3 + lx * 0.8, hy + 2.6, 1.6, 1.2);

    // Le point, au garde-à-vous
    const hop = hit < 0.45 ? Math.sin(part(hit, 0, 0.45) * Math.PI) * 5 : 0;
    dot(g, 14, 30.2 - hop, 6.6, { look: toward(14, 30, said ? { x: 48, y: 18 } : pointer, [0.9, -0.2]), mood: hit > 1.2 && hit < 3.4 ? "happy" : "calm", squash: hit > 0.45 && hit < 0.6 ? 0.82 : 1 });

    // Bulle
    if (said) {
      const k = Math.min(ease(part(hit, 0.2, 0.42)), 1 - part(hit, 3.2, 3.4));
      const w = word.length * 6 + 5;
      g.save();
      g.translate(16, 20);
      g.scale(k, k);
      g.translate(-16, -20);
      g.fillStyle = WHITE;
      g.beginPath();
      g.roundRect(4, 4, w, 13, 4);
      g.fill();
      g.beginPath();
      g.moveTo(13, 16);
      g.lineTo(16, 21);
      g.lineTo(20, 16);
      g.fill();
      g.fillStyle = INK;
      if (k > 0.95) write(g, word, 7, 7);
      g.restore();
    }
  };
}

/* ---------- Exigence : chercher la petite bête ---------- */

function bug(): Scene {
  const b = { x: 44, y: 13, tx: 44, ty: 13, a: 0, rest: 0 };
  const lens = { x: 22, y: 22 };
  let found = 0;
  let last = Infinity;
  const spot = () => {
    b.tx = 9 + Math.random() * (COLS - 18);
    b.ty = 7 + Math.floor(Math.random() * 6) * 5.2;
  };
  const page = (g: CanvasRenderingContext2D) => {
    g.fillStyle = "rgba(255,255,255,0.34)";
    for (let r = 0; r < 7; r++) {
      let x = 5;
      for (let k = 0; x < COLS - 7; k++) {
        const w = 3 + ((r * 13 + k * 29) % 8);
        if (x + w > COLS - 5 || (r === 6 && k > 2)) break;
        g.fillRect(x, 4 + r * 5.2, w, 1.5);
        x += w + 2;
      }
    }
  };
  const critter = (g: CanvasRenderingContext2D, t: number) => {
    g.save();
    g.translate(b.x, b.y);
    g.rotate(b.a);
    g.strokeStyle = AZURE;
    g.lineWidth = 0.36;
    const step = Math.sin(t * 26) * 0.35 * (b.rest > 0 ? 0 : 1);
    g.beginPath();
    for (const k of [-0.8, 0.1, 1]) {
      g.moveTo(k, 0);
      g.lineTo(k - 0.3 + step, -1.9);
      g.moveTo(k, 0);
      g.lineTo(k - 0.3 - step, 1.9);
    }
    g.moveTo(1.6, 0);
    g.lineTo(2.9, -0.9);
    g.moveTo(1.6, 0);
    g.lineTo(2.9, 0.9);
    g.stroke();
    g.fillStyle = AZURE;
    g.beginPath();
    g.ellipse(0, 0, 1.75, 1.15, 0, 0, TAU);
    g.fill();
    g.fillStyle = WHITE;
    g.fillRect(0.75, -0.75, 0.5, 0.5);
    g.fillRect(0.75, 0.25, 0.5, 0.5);
    g.restore();
  };
  return (g, { t, hit, dt, pointer }) => {
    if (hit < last) found = 0;
    last = hit;
    const chase = hit < 1.6;
    // La loupe suit la souris, fonce sur la bête quand on appuie, sinon elle balaie la page
    const goal = chase ? b : (pointer ?? { x: 32 + Math.sin(t * 0.75) * 19, y: 20 + Math.sin(t * 1.15 + 1) * 10 });
    const k = 1 - Math.exp(-dt * (chase ? 7 : 9));
    lens.x += (goal.x - lens.x) * k;
    lens.y += (goal.y - lens.y) * k;

    const caught = Math.hypot(lens.x - b.x, lens.y - b.y) < 4.5;
    if (caught) {
      found += dt;
      b.rest = 0.3;
      // Repérée : elle se fige, puis file se cacher ailleurs
      if (found > 1.5) {
        spot();
        found = 0;
        b.rest = 0;
      }
    }
    b.rest = Math.max(0, b.rest - dt);
    const dx = b.tx - b.x;
    const dy = b.ty - b.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.6) {
      if (!caught && Math.random() < dt * 0.9) spot();
    } else if (b.rest === 0) {
      b.a = Math.atan2(dy, dx);
      const v = Math.min(d, dt * 15);
      b.x += (dx / d) * v;
      b.y += (dy / d) * v;
    }

    page(g);
    critter(g, t);

    // Loupe
    const R = 10.5;
    g.save();
    g.beginPath();
    g.arc(lens.x, lens.y, R, 0, TAU);
    g.clip();
    g.fillStyle = INK;
    g.fillRect(0, 0, COLS, ROWS);
    g.translate(lens.x, lens.y);
    g.scale(3.1, 3.1);
    g.translate(-lens.x, -lens.y);
    page(g);
    critter(g, t);
    g.restore();
    g.strokeStyle = WHITE;
    g.lineCap = "round";
    g.lineWidth = 1.7;
    g.beginPath();
    g.arc(lens.x, lens.y, R, 0, TAU);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(lens.x + R * 0.82, lens.y + R * 0.82);
    g.lineTo(lens.x + R * 0.82 + 6.5, lens.y + R * 0.82 + 6.5);
    g.stroke();
  };
}

/* ---------- Créativité : décrocher la lune ---------- */

function moon(): Scene {
  const stars = Array.from({ length: 26 }, (_, i) => ({ x: (i * 37.7) % COLS, y: (i * 17.3) % 27, p: i * 1.7 }));
  return (g, { t, hit, pointer }) => {
    const JUMP = 0.28;
    const GRAB = 1.05;
    const OFF = 4.6;
    const LAND = 5.4;

    for (const s of stars) {
      g.fillStyle = `rgba(255,255,255,${0.18 + 0.5 * Math.max(0, Math.sin(t * 1.6 + s.p))})`;
      g.fillRect(s.x, s.y, 1, 1);
    }
    g.fillStyle = "rgba(0,150,255,0.32)";
    disc(g, 15, 84, 48);

    // La lune pend à un fil ; le poids du point la fait descendre et se balancer
    const on = hit > GRAB && hit < OFF;
    const tau = hit - GRAB;
    const pull = on ? 13 * (1 - Math.exp(-tau * 3.4) * Math.cos(tau * 8)) : hit >= OFF && hit < OFF + 2 ? 13 * Math.exp(-(hit - OFF) * 3.4) * Math.cos((hit - OFF) * 9) : 0;
    const push = hit > GRAB ? 0.34 * Math.exp(-tau * 0.5) * Math.sin(tau * 2.7) : 0;
    const angle = Math.sin(t * 1.25) * 0.07 + push;
    const len = 13 + pull;
    const mx = 45 + Math.sin(angle) * len;
    const my = Math.cos(angle) * len;

    g.strokeStyle = "rgba(255,255,255,0.55)";
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(45, 0);
    g.lineTo(mx, my - 7);
    g.stroke();
    g.save();
    g.translate(mx, my);
    g.rotate(-angle * 1.4);
    g.fillStyle = WHITE;
    disc(g, 0, 0, 8.8);
    g.fillStyle = INK;
    disc(g, -4.2, -3, 7.4);
    g.restore();

    const seat = { x: mx - 4.6, y: my - 2.4 };
    const home = { x: 15, y: 30 };
    if (hit < JUMP) dot(g, home.x, home.y, 6, { squash: 1 - 0.3 * Math.sin((hit / JUMP) * Math.PI), look: [0.8, -0.8] });
    else if (hit < GRAB) {
      const p = part(hit, JUMP, GRAB);
      dot(g, lerp(home.x, seat.x, p), lerp(home.y, seat.y, p) - 24 * p * (1 - p), 6, { mood: "wow", look: [0.7, -0.5] });
    } else if (hit < OFF) dot(g, seat.x, seat.y, 6, { mood: "happy" });
    else if (hit < LAND) {
      const p = part(hit, OFF, LAND);
      dot(g, lerp(seat.x, home.x, p), lerp(seat.y, home.y, p) - 30 * p * (1 - p), 6, { spin: -p * TAU, mood: "happy" });
    } else {
      const squash = hit < LAND + 0.2 ? 0.8 : 1;
      dot(g, home.x, home.y - Math.max(0, Math.sin(t * 2.6)) * 1.6, 6, { look: toward(home.x, home.y, pointer, [0.85, -0.75]), squash });
    }
  };
}

/** Une scène par valeur, dans l'ordre de AGENCY.values. */
export const SCENES: (() => Scene)[] = [plunge, cat, bug, moon];
