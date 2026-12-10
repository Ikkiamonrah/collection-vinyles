#!/usr/bin/env node
/* Vinyle Collection — génération des icônes PNG de l'application.
   Rasterise le dessin d'icon.svg (fond radial sombre au gabarit de la
   famille, disque de vinyle à sillons, reflet et étiquette en dégradé)
   en icon-192.png et icon-512.png, sans aucune dépendance : Node seul
   (module zlib). Exécuté par GitHub Actions (.github/workflows/icones.yml)
   pour que le dépôt contienne les icônes requises par le manifeste
   (installation en application).
   Régénération manuelle possible depuis l'onglet Actions du dépôt
   (workflow Icones PNG). */

"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

/* ---------- Encodeur PNG ---------- */

const TABLE_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = TABLE_CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function morceau(type, donnees) {
  const t = Buffer.from(type, "ascii");
  const l = Buffer.alloc(4);
  l.writeUInt32BE(donnees.length);
  const c = Buffer.alloc(4);
  c.writeUInt32BE(crc32(Buffer.concat([t, donnees])));
  return Buffer.concat([l, t, donnees, c]);
}

function png(largeur, hauteur, rgba) {
  const entete = Buffer.alloc(13);
  entete.writeUInt32BE(largeur, 0);
  entete.writeUInt32BE(hauteur, 4);
  entete[8] = 8;  /* profondeur : 8 bits */
  entete[9] = 6;  /* couleur : RGBA */
  entete[10] = 0; entete[11] = 0; entete[12] = 0;
  const brut = Buffer.alloc(hauteur * (1 + largeur * 4));
  for (let y = 0; y < hauteur; y++) {
    brut[y * (1 + largeur * 4)] = 0; /* filtre : aucun */
    rgba.copy(brut, y * (1 + largeur * 4) + 1, y * largeur * 4, (y + 1) * largeur * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    morceau("IHDR", entete),
    morceau("IDAT", zlib.deflateSync(brut, { level: 9 })),
    morceau("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- Géométrie et couleurs (espace de dessin 64 x 64) ---------- */

const FOND1 = [35, 41, 65];    /* #232941 */
const FOND2 = [11, 13, 20];    /* #0b0d14 */
const DISQUE = [20, 22, 31];   /* #14161f */
const TOUR = [58, 63, 85];    /* #3a3f55 */
const SILLON1 = [38, 42, 58]; /* #262a3a */
const SILLON2 = [32, 36, 47]; /* #20242f */
const LBL1 = [167, 139, 250]; /* #a78bfa */
const LBL2 = [109, 90, 224];  /* #6d5ae0 */

function melange(c1, c2, t) {
  return [
    c1[0] + (c2[0] - c1[0]) * t,
    c1[1] + (c2[1] - c1[1]) * t,
    c1[2] + (c2[2] - c1[2]) * t,
  ];
}

function dansRect(x, y) {
  /* Carré arrondi plein cadre (0, 0, 64, 64, r 14) : négatif = intérieur. */
  const qx = Math.max(Math.abs(x - 32) - 18, 0);
  const qy = Math.max(Math.abs(y - 32) - 18, 0);
  return Math.sqrt(qx * qx + qy * qy) - 14;
}

function fond(x, y) {
  /* Dégradé radial du gabarit de la famille : centre 35 %, 28 %, rayon 110 %. */
  const t = Math.min(1, Math.max(0, Math.hypot(x - 22.4, y - 17.92) / 70.4));
  return melange(FOND1, FOND2, t);
}

function distSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

/* Reflet du disque : arc de rayon 20 centré sur le disque, quart
   supérieur gauche — cf. icon.svg (M13.5 24 A20 20 0 0 1 24 13.5). */
const REFLET = (() => {
  const t0 = Math.atan2(24 - 32, 13.5 - 32);
  const t1 = Math.atan2(13.5 - 32, 24 - 32);
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = t0 + (t1 - t0) * (i / 24);
    pts.push([32 + 20 * Math.cos(t), 32 + 20 * Math.sin(t)]);
  }
  return pts;
})();

function distReflet(x, y) {
  let d = Infinity;
  for (let i = 0; i + 1 < REFLET.length; i++) {
    d = Math.min(d, distSegment(x, y, REFLET[i][0], REFLET[i][1], REFLET[i + 1][0], REFLET[i + 1][1]));
  }
  return d;
}

/* ---------- Scène (calques composés de l'arrière vers l'avant) ---------- */

function dessus(dst, src) {
  /* Composition source-dessus ; opacités sur 255. */
  const sa = src[3] / 255, da = dst[3] / 255;
  const oa = sa + da * (1 - sa);
  if (oa === 0) return [0, 0, 0, 0];
  return [
    (src[0] * sa + dst[0] * da * (1 - sa)) / oa,
    (src[1] * sa + dst[1] * da * (1 - sa)) / oa,
    (src[2] * sa + dst[2] * da * (1 - sa)) / oa,
    oa * 255,
  ];
}

function couleur(x, y) {
  let c = [0, 0, 0, 0];
  if (dansRect(x, y) <= 0) c = dessus(c, [...fond(x, y), 255]);
  const d = Math.hypot(x - 32, y - 32);
  if (d <= 22.75) c = dessus(c, d <= 21.25 ? [...DISQUE, 255] : [...TOUR, 255]);
  for (const s of [[19, SILLON1], [16.5, SILLON2], [14, SILLON1], [11.5, SILLON2]]) {
    if (Math.abs(d - s[0]) <= 0.5) c = dessus(c, [...s[1], 255]);
  }
  if (x < 26 && y < 26 && distReflet(x, y) <= 1) c = dessus(c, [255, 255, 255, 89]);
  if (d <= 8.5) {
    const t = Math.min(1, Math.max(0, ((x - 23.5) + (y - 23.5)) / 17));
    c = dessus(c, [...melange(LBL1, LBL2, t), 255]);
  }
  if (Math.abs(d - 5.5) <= 0.5) c = dessus(c, [255, 255, 255, 46]);
  if (d <= 2.7) c = dessus(c, [...FOND2, 255]);
  return c;
}

/* ---------- Rendu ---------- */

function rendre(taille) {
  const SS = 4;
  const f = (taille * SS) / 64;
  const rgba = Buffer.alloc(taille * taille * 4);
  for (let py = 0; py < taille; py++) {
    for (let px = 0; px < taille; px++) {
      let rs = 0, gs = 0, bs = 0, as = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const c = couleur((px * SS + sx + 0.5) / f, (py * SS + sy + 0.5) / f);
          rs += c[0]; gs += c[1]; bs += c[2]; as += c[3];
        }
      }
      const k = (py * taille + px) * 4;
      rgba[k] = Math.round(rs / 16);
      rgba[k + 1] = Math.round(gs / 16);
      rgba[k + 2] = Math.round(bs / 16);
      rgba[k + 3] = Math.round(as / 16);
    }
  }
  return png(taille, taille, rgba);
}

/* ---------- Programme ---------- */

const racine = path.join(__dirname, "..");
fs.writeFileSync(path.join(racine, "icon-192.png"), rendre(192));
fs.writeFileSync(path.join(racine, "icon-512.png"), rendre(512));
console.log("icon-192.png et icon-512.png générés.");
