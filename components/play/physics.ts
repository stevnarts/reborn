/**
 * Petit moteur physique 2D pour des formes « pilule » (un segment épaissi : pastilles, lettres, balle).
 * Méthode : dynamique par positions en sous-pas courts (contacts, frottement, rebond), sans dépendance.
 */
export type Body = {
  x: number;
  y: number;
  /** Angle du grand axe, en radians */
  a: number;
  vx: number;
  vy: number;
  w: number;
  /** Demi-longueur du segment (0 pour une balle) et rayon */
  h: number;
  r: number;
  /** Culbuto : force qui le redresse (une cinquantaine pour une balle, une dizaine pour garder un texte lisible) */
  upright?: number;
  /** Inverses de la masse et de l'inertie */
  im: number;
  ii: number;
  px: number;
  py: number;
  pa: number;
  /** Nombre d'appuis pendant le dernier sous-pas */
  on: number;
};

type Contact = { a: Body; b: Body | null; nx: number; ny: number; cx: number; cy: number; push: number; vn: number };

const SUBSTEPS = 6;
const FRICTION = 0.35;
const BOUNCE = 0.28;

export function makeBody(b: Pick<Body, "x" | "y" | "h" | "r"> & Partial<Body>): Body {
  const mass = (Math.PI * b.r * b.r + 4 * b.h * b.r) / 1000;
  const len = 2 * (b.h + b.r);
  const inertia = (mass * (len * len + 4 * b.r * b.r)) / 12;
  return { a: 0, vx: 0, vy: 0, w: 0, im: 1 / mass, ii: 1 / inertia, px: b.x, py: b.y, pa: b.a ?? 0, on: 0, ...b };
}

export class World {
  bodies: Body[] = [];
  width = 0;
  height = 0;
  gravity = 2400;
  /** Corps tenu à la souris ou au doigt, accroché par un point de sa surface */
  hold: { body: Body; lx: number; ly: number; x: number; y: number } | null = null;
  private contacts: Contact[] = [];
  private calm = 0;

  /** Vrai quand plus rien ne bouge : l'appelant peut arrêter sa boucle. */
  get asleep() {
    return this.calm > 30 && !this.hold;
  }
  wake() {
    this.calm = 0;
  }

  grab(body: Body, x: number, y: number) {
    const c = Math.cos(-body.a);
    const s = Math.sin(-body.a);
    const dx = x - body.x;
    const dy = y - body.y;
    this.hold = { body, lx: dx * c - dy * s, ly: dx * s + dy * c, x, y };
    this.wake();
  }
  release() {
    if (!this.hold) return;
    const b = this.hold.body;
    const v = Math.hypot(b.vx, b.vy);
    if (v > 2600) {
      b.vx *= 2600 / v;
      b.vy *= 2600 / v;
    }
    this.hold = null;
    this.wake();
  }

  step(dt: number) {
    const h = Math.min(dt, 1 / 30) / SUBSTEPS;
    for (let s = 0; s < SUBSTEPS; s++) this.substep(h);
    let fastest = 0;
    for (const b of this.bodies) fastest = Math.max(fastest, Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.w) * (b.h + b.r));
    this.calm = fastest < 14 ? this.calm + 1 : 0;
  }

  private substep(h: number) {
    const { bodies, contacts, hold } = this;
    for (const b of bodies) {
      b.px = b.x;
      b.py = b.y;
      b.pa = b.a;
      b.on = 0;
      b.vy += this.gravity * h;
      if (b.upright) b.w += (-Math.sin(b.a) - b.w * 0.07) * b.upright * h;
      b.x += b.vx * h;
      b.y += b.vy * h;
      b.a += b.w * h;
    }

    if (hold) {
      const b = hold.body;
      const c = Math.cos(b.a);
      const s = Math.sin(b.a);
      const rx = hold.lx * c - hold.ly * s;
      const ry = hold.lx * s + hold.ly * c;
      const dx = hold.x - b.x - rx;
      const dy = hold.y - b.y - ry;
      const d = Math.hypot(dx, dy);
      if (d > 0.01) {
        const nx = dx / d;
        const ny = dy / d;
        const arm = rx * ny - ry * nx;
        const k = (Math.min(d, 60) * 0.32) / (b.im + arm * arm * b.ii);
        b.x += nx * k * b.im;
        b.y += ny * k * b.im;
        b.a += arm * k * b.ii;
      }
    }

    contacts.length = 0;
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) this.pair(bodies[i], bodies[j]);
    }
    for (const b of bodies) this.walls(b);

    for (const b of bodies) {
      b.vx = ((b.x - b.px) / h) * 0.9992;
      b.vy = ((b.y - b.py) / h) * 0.9992;
      b.w = ((b.a - b.pa) / h) * 0.997;
    }
    for (const c of contacts) this.rub(c, h);
    // Une forme posée et presque immobile s'arrête pour de bon, au lieu de glisser sans fin
    for (const b of bodies) {
      if (b.on && Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.w) * (b.h + b.r) < 60) {
        b.vx *= 0.86;
        b.vy *= 0.86;
        if (!b.upright || b.upright < 20) b.w *= 0.86;
      }
    }
  }

  /** Deux pilules : on teste chaque extrémité contre le segment de l'autre (stable même quand elles sont empilées à plat). */
  private pair(a: Body, b: Body) {
    const reach = a.h + a.r + b.h + b.r;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (dx * dx + dy * dy > reach * reach) return;
    this.tips(a, b);
    this.tips(b, a);
  }
  private tips(a: Body, b: Body) {
    const sum = a.r + b.r;
    for (let k = a.h > 0 ? -1 : 0; k <= 1; k += a.h > 0 ? 2 : 2) {
      const ex = a.x + Math.cos(a.a) * a.h * k;
      const ey = a.y + Math.sin(a.a) * a.h * k;
      const ux = Math.cos(b.a);
      const uy = Math.sin(b.a);
      const t = Math.max(-b.h, Math.min(b.h, (ex - b.x) * ux + (ey - b.y) * uy));
      const qx = b.x + ux * t;
      const qy = b.y + uy * t;
      let nx = qx - ex;
      let ny = qy - ey;
      let d = Math.hypot(nx, ny);
      if (d >= sum) continue;
      if (d < 1e-4) {
        nx = 0;
        ny = 1;
        d = 1e-4;
      } else {
        nx /= d;
        ny /= d;
      }
      this.solve(a, b, nx, ny, ex + nx * a.r, ey + ny * a.r, sum - d);
    }
  }
  private walls(b: Body) {
    for (let k = b.h > 0 ? -1 : 0; k <= 1; k += 2) {
      const ex = b.x + Math.cos(b.a) * b.h * k;
      const ey = b.y + Math.sin(b.a) * b.h * k;
      if (ey + b.r > this.height) this.solve(b, null, 0, 1, ex, this.height, ey + b.r - this.height);
      if (ex - b.r < 0) this.solve(b, null, -1, 0, 0, ey, b.r - ex);
      if (ex + b.r > this.width) this.solve(b, null, 1, 0, this.width, ey, ex + b.r - this.width);
    }
  }

  private solve(a: Body, b: Body | null, nx: number, ny: number, cx: number, cy: number, depth: number) {
    const ra = (cx - a.x) * ny - (cy - a.y) * nx;
    const ka = a.im + ra * ra * a.ii;
    const rb = b ? (cx - b.x) * ny - (cy - b.y) * nx : 0;
    const kb = b ? b.im + rb * rb * b.ii : 0;
    // Vitesse d'approche avant correction, pour le rebond
    let vn = a.vx * nx + a.vy * ny + a.w * ra;
    if (b) vn -= b.vx * nx + b.vy * ny + b.w * rb;
    const push = depth / (ka + kb);
    a.on++;
    if (b) b.on++;
    a.x -= nx * push * a.im;
    a.y -= ny * push * a.im;
    a.a -= ra * push * a.ii;
    if (b) {
      b.x += nx * push * b.im;
      b.y += ny * push * b.im;
      b.a += rb * push * b.ii;
    }
    this.contacts.push({ a, b, nx, ny, cx, cy, push, vn });
  }

  /** Rebond et frottement, appliqués aux vitesses. */
  private rub({ a, b, nx, ny, cx, cy, push, vn }: Contact, h: number) {
    const arm = (o: Body, x: number, y: number) => (cx - o.x) * y - (cy - o.y) * x;
    const impulse = (x: number, y: number, size: (speed: number, k: number) => number) => {
      const ra = arm(a, x, y);
      const rb = b ? arm(b, x, y) : 0;
      const k = a.im + ra * ra * a.ii + (b ? b.im + rb * rb * b.ii : 0);
      let v = a.vx * x + a.vy * y + a.w * ra;
      if (b) v -= b.vx * x + b.vy * y + b.w * rb;
      const j = size(v, k);
      a.vx -= x * j * a.im;
      a.vy -= y * j * a.im;
      a.w -= ra * j * a.ii;
      if (b) {
        b.vx += x * j * b.im;
        b.vy += y * j * b.im;
        b.w += rb * j * b.ii;
      }
    };
    impulse(nx, ny, (v, k) => (v + (vn > 90 ? vn * BOUNCE : 0)) / k);
    const most = (FRICTION * push) / h;
    impulse(-ny, nx, (v, k) => Math.max(-most, Math.min(most, v / k)));
  }
}
