// 2026-12-25 v366：每個場景自己的光線氣氛（畫面效果.js 用）。覺得太亮 → 調 grade.exp；太花 → 調 grade.sat；太霧 → 調 air.k
// sun 太陽｜hemi 天空與地面反光｜env 環境光｜fill 補光｜air 大氣感（k 最濃、start 幾公尺外開始、len 多快變濃、low 越高處越淡、scatter 朝太陽方向的暖光）
// rim 邊緣光｜grade 調色（exp 亮度、sat 彩度、con 對比、shadow 暗部色、light 亮部色）｜ground 地面｜water 水｜grass 近處草叢｜motes 微粒｜ridge 遠山｜glow 陽光光暈
export const BASE = {
  sun: { color: 0xffe2b8, k: 3.4, off: [60, 60, 30], soft: 1.6 }, hemi: { sky: 0xb4ccff, ground: 0x5a5340, k: 0.85 }, env: 0.9, fill: { color: 0x9ab4ff, k: 0.35 },
  air: { k: 0.55, start: 22, len: 95, low: 0.35, scatter: 0.7, sun: 0xffd9a0 }, rim: { color: 0xffe0b0, k: 0.8 },
  grade: { exp: 1.0, sat: 1.03, con: 1.08, shadow: [0.93, 0.98, 1.1], light: [1.04, 1.01, 0.95] },
  ground: { cool: [0.74, 0.92, 0.86], dry: [1.32, 1.12, 0.72], edge: [0.82, 0.72, 0.56], grain: 0.5, ao: 0.55, cloud: 0.2, jit: 1.7 },
  tuft: [0.62, 0.68, 0.5],
  water: { shallow: 0x5cc9c4, deep: 0x12507a, skyLow: 0xd8c8d8, skyHigh: 0x5f94e0, wave: 0.9, dens: 0.9, refl: 1, glint: 1.1, fall: 0x8fd0f0 },
};
export const PRESET = {
  // 清晨：低低的金色朝陽、淡紫色的遠方
  晨星草原: {
    sun: { color: 0xffd29a, k: 3.7, off: [84, 50, 5] }, hemi: { sky: 0xb8c4ff, ground: 0x5c5a3a, k: 0.95 }, env: 0.95, fill: { color: 0xa0b4ff, k: 0.4 },
    fog: { color: 0xe6cfd6 }, air: { k: 0.55, start: 24, len: 105, low: 0.4, scatter: 0.75, sun: 0xffd09a }, rim: { color: 0xffd8a0, k: 0.9 },
    grass: { n: 5200, h: 0.42, root: 0x2c5a24, tipCool: 0x5d9a3c, tipDry: 0xa9b84e }, motes: { color: 0xffe6b0, n: 90, size: 0.09, a: 0.6 },
    glow: { color: 0xffc888, k: 0.5 },
  },
  // 樹蔭下的薄霧：偏綠的冷色，光從樹縫斜斜照下來；霧本來就濃，大氣感只加一點
  迷霧森林: {
    sun: { color: 0xffe6b8, k: 3.0, off: [40, 58, -34] }, hemi: { sky: 0xbfe0d2, ground: 0x46523a, k: 1.05 }, env: 1.05, fill: { color: 0x9ed0c0, k: 0.45 },
    air: { k: 0.3, start: 20, len: 80, low: 0.6, scatter: 0.5, sun: 0xfff0c8 }, rim: { color: 0xe6f4cc, k: 0.9 }, grade: { sat: 1.0, con: 1.06, shadow: [0.92, 1.0, 1.04], light: [1.04, 1.02, 0.94] },
    ground: { cool: [0.72, 0.9, 0.84], dry: [1.26, 1.1, 0.74], cloud: 0.12, ao: 0.6 }, water: { shallow: 0x74d8d0, deep: 0x0f5670, skyLow: 0xbcd6cc, skyHigh: 0x6fa8a8, wave: 0.55, dens: 1.5 },
    grass: { n: 4600, h: 0.46, min: -5, root: 0x244a2a, tipCool: 0x4f8a48, tipDry: 0x93a452 }, motes: { color: 0xf4ffb8, n: 80, size: 0.1, a: 0.7, blink: 1.3 },
  },
  // v416 黑夜森林：冷色月光。暗部留在深藍（不要全黑），路面和魔物要看得清楚
  黑夜森林: {
    sun: { color: 0xa4c2ff, k: 2.3, off: [36, 62, -43] }, hemi: { sky: 0x86a6f4, ground: 0x2c3866, k: 1.25 }, env: 1.3, fill: { color: 0x6a88e8, k: 0.5 },
    air: { k: 0.22, start: 24, len: 90, low: 0.6, scatter: 0.35, sun: 0x8ab0ff }, rim: { color: 0xa8c4ff, k: 1.1 }, grade: { exp: 1.12, sat: 1.04, con: 1.0, shadow: [0.9, 0.98, 1.16], light: [0.98, 1.0, 1.05] },
    ground: { cool: [0.7, 0.88, 1.0], dry: [1.05, 1.05, 0.95], cloud: 0.1, ao: 0.5 }, water: { shallow: 0x3a90c0, deep: 0x0a2050, skyLow: 0x2c4078, skyHigh: 0x1a2a66, wave: 0.55, dens: 1.5 },
    grass: { n: 4600, h: 0.46, min: -5, root: 0x16323a, tipCool: 0x3a7a78, tipDry: 0x5f8a80 }, motes: { color: 0xd8ff8a, n: 80, size: 0.13, a: 0.9, blink: 1.3 },
  },
  // 高山正午：乾淨的藍天、清楚的影子、遠處偏藍
  風鳴山谷: {
    sun: { color: 0xffecc8, k: 3.7, off: [60, 66, 30] }, hemi: { sky: 0xb8d4ff, ground: 0x6a6048, k: 0.95 }, env: 1.05, fill: { color: 0xa8c4ff, k: 0.4 },
    air: { k: 0.5, start: 30, len: 120, low: 0.35, scatter: 0.4, sun: 0xfff2d8 }, rim: { color: 0xfff0d0, k: 0.8 }, grade: { sat: 1.02, con: 1.08, shadow: [0.92, 0.98, 1.1], light: [1.03, 1.01, 0.96] },
    ground: { cool: [0.76, 0.93, 0.9], dry: [1.3, 1.12, 0.74], cloud: 0.26 }, water: { shallow: 0x62c8d4, deep: 0x14507e, skyLow: 0xc4dcf0, skyHigh: 0x5a98e4 },
    grass: { n: 5200, h: 0.42, root: 0x305a28, tipCool: 0x64a044, tipDry: 0xb4bc58 }, motes: { color: 0xffffff, n: 60, size: 0.07, a: 0.5, vx: 2.2, vy: 0.2 }, glow: { color: 0xfff0d0, k: 0.35 },
  },
  // 傍晚：低低的橘色夕陽、紫色的影子和遠方
  星落遺跡: {
    sun: { color: 0xffbe80, k: 3.8, off: [-62, 42, 66] }, hemi: { sky: 0xc4b0f4, ground: 0x6a4c44, k: 0.95 }, env: 0.95, fill: { color: 0x9a9cff, k: 0.5 },
    air: { k: 0.5, start: 26, len: 110, low: 0.4, scatter: 0.8, sun: 0xffb27a }, rim: { color: 0xffc890, k: 1.0 }, grade: { exp: 1.06, sat: 1.04, con: 1.08, shadow: [0.96, 0.94, 1.12], light: [1.06, 1.0, 0.92] },
    ground: { cool: [0.78, 0.86, 0.9], dry: [1.34, 1.08, 0.72], edge: [0.74, 0.74, 0.58], jit: 1.0, cloud: 0.16 }, water: { shallow: 0x5ab8c0, deep: 0x1c3a72, skyLow: 0xc88c98, skyHigh: 0x6a68c4, glint: 1.4, refl: 0.7 },
    tuft: [0.66, 0.66, 0.5], grass: { n: 5000, h: 0.42, root: 0x34502a, tipCool: 0x6c9444, tipDry: 0xc0a854 }, motes: { color: 0xffdca0, n: 90, size: 0.1, a: 0.65 }, glow: { color: 0xffb070, k: 0.5 },
  },
  // 雷雨前的高原：藍紫的天光、雲縫裡一道暖光；閃電照樣看得清楚
  雷光高原: {
    sun: { color: 0xffe0b0, k: 3.2, off: [56, 56, 58] }, hemi: { sky: 0xc0bcff, ground: 0x565070, k: 1.15 }, env: 1.05, fill: { color: 0x8aa4ff, k: 0.55 },
    air: { k: 0.5, start: 26, len: 110, low: 0.35, scatter: 0.4, sun: 0xffe0c0 }, rim: { color: 0xcfc8ff, k: 1.0 }, grade: { exp: 1.1, sat: 1.05, con: 1.07, shadow: [0.93, 0.95, 1.13], light: [1.04, 1.01, 0.96] },
    ground: { cool: [0.72, 0.86, 1.0], dry: [1.2, 1.08, 0.82], edge: [0.74, 0.76, 0.7], jit: 1.0, cloud: 0.3 }, water: { shallow: 0x6a90d8, deep: 0x222a68, skyLow: 0x8f88c8, skyHigh: 0x4c4ca0, refl: 0.75, dens: 1.3 },
    tuft: [0.6, 0.68, 0.66], grass: { n: 5000, h: 0.44, root: 0x1f4a4a, tipCool: 0x3f9486, tipDry: 0x86a878 }, motes: { color: 0xc8c0ff, n: 90, size: 0.09, a: 0.7, blink: 2.0 },
  },
  // 晴天海邊：最亮的一張，沙子偏暖、海風把亮點往內陸吹（海水用原本的，退潮照舊）
  星砂海岸: {
    sun: { color: 0xffeccc, k: 3.4, off: [-46, 60, 40] }, hemi: { sky: 0xc8e8ff, ground: 0xb09c78, k: 1.0 }, env: 0.9, fill: { color: 0x9cd4ff, k: 0.4 },
    air: { k: 0.42, start: 34, len: 130, low: 0.35, scatter: 0.35, sun: 0xfff4dc }, rim: { color: 0xfff0d0, k: 0.7 }, grade: { exp: 1.03, sat: 1.05, con: 1.06, shadow: [0.92, 0.99, 1.09], light: [1.03, 1.01, 0.96] },
    ground: { cool: [0.76, 0.96, 0.9], dry: [1.24, 1.1, 0.76], edge: [0.86, 0.8, 0.66], cloud: 0.16, jit: 1.5 },
    grass: { n: 4800, h: 0.42, min: 1.2, root: 0x3a6630, tipCool: 0x70ac4c, tipDry: 0xc4c068 }, motes: { color: 0xfff6dc, n: 60, size: 0.07, a: 0.55, vx: 1.2 }, glow: { color: 0xfff0cc, k: 0.35 },
  },
  // 黃昏小鎮：金色的光、藍紫的影子；晚上由 碎片.js 調暗，這裡的暖光會跟著收起來
  落星鎮: {
    sun: { color: 0xffbe7c, k: 3.5, off: [-80, 48, 30] }, hemi: { sky: 0xb0bcff, ground: 0x5c4a50, k: 1.0 }, env: 1.6, fill: { color: 0x98b0ff, k: 0.65 },
    air: { k: 0.42, start: 24, len: 110, low: 0.4, scatter: 0.6, sun: 0xffb87c }, rim: { color: 0xffcc94, k: 0.9 }, grade: { exp: 1.04, sat: 1.03, con: 1.06, shadow: [0.95, 0.96, 1.1], light: [1.05, 1.0, 0.93] },
    ground: { cool: [0.76, 0.92, 0.86], dry: [1.3, 1.1, 0.72], ao: 0.5 }, water: { shallow: 0x5cb8cc, deep: 0x1c4a80, skyLow: 0xe0a88c, skyHigh: 0x6c80cc, wave: 0.8, dens: 1.6, refl: 0.8 },
    grass: { n: 5000, h: 0.4, min: -1, root: 0x2c5a2a, tipCool: 0x5c983e, tipDry: 0xb0b252 }, glow: { color: 0xffb878, k: 0.4 },
  },
  // 晴朗的早晨：米白石牆照得暖暖的、影子偏藍；墨池保持深色
  石語城: {
    sun: { color: 0xffe2b0, k: 3.5, off: [66, 54, 62] }, hemi: { sky: 0xbcd6ff, ground: 0x7a7058, k: 0.9 }, env: 0.8, fill: { color: 0xa4c0ff, k: 0.35 },
    air: { k: 0.45, start: 30, len: 120, low: 0.35, scatter: 0.5, sun: 0xffecc8 }, rim: { color: 0xfff0d0, k: 0.7 }, grade: { exp: 1.06, sat: 1.05, con: 1.08, shadow: [0.92, 0.98, 1.1], light: [1.03, 1.01, 0.95] },
    ground: { cool: [0.78, 0.93, 0.88], dry: [1.24, 1.08, 0.76], edge: [0.86, 0.78, 0.62], jit: 0.8, cloud: 0.18 }, water: { shallow: 0x34587c, deep: 0x101f3c, skyLow: 0x9cc0dc, skyHigh: 0x4a78b8, wave: 0.45, dens: 2.0, refl: 0.8, glint: 0.7 },
    grass: { n: 4600, h: 0.38, root: 0x305c28, tipCool: 0x64a044, tipDry: 0xb0ba56 }, motes: { color: 0xfff4d0, n: 60, size: 0.08, a: 0.5 }, glow: { color: 0xfff0c8, k: 0.35 },
  },
  // 海邊的上午：乾淨明亮、海風吹；海面用原本的（有深淺、浪花）
  潮汐港: {
    sun: { color: 0xffe8c0, k: 3.5, off: [-56, 58, 48] }, hemi: { sky: 0xbcdcff, ground: 0x9a8c70, k: 0.95 }, env: 0.95, fill: { color: 0xa0d0ff, k: 0.4 },
    air: { k: 0.4, start: 34, len: 130, low: 0.35, scatter: 0.4, sun: 0xfff0d0 }, rim: { color: 0xfff4dc, k: 0.7 }, grade: { exp: 1.05, sat: 1.05, con: 1.08, shadow: [0.92, 0.99, 1.09], light: [1.03, 1.01, 0.96] },
    ground: { cool: [0.78, 0.94, 0.9], dry: [1.24, 1.1, 0.78], edge: [0.88, 0.82, 0.68], jit: 0.8, cloud: 0.16 },
    grass: { n: 4200, h: 0.38, root: 0x2f5c30, tipCool: 0x62a050, tipDry: 0xb4be62 }, motes: { color: 0xffffff, n: 50, size: 0.07, a: 0.45, vx: 1.6 }, glow: { color: 0xfff2d4, k: 0.35 },
  },
};
