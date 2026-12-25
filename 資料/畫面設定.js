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
  // 高山正午：乾淨的藍天、清楚的影子、遠處偏藍
  風鳴山谷: {
    sun: { color: 0xffecc8, k: 3.7, off: [60, 66, 30] }, hemi: { sky: 0xb8d4ff, ground: 0x6a6048, k: 0.95 }, env: 1.05, fill: { color: 0xa8c4ff, k: 0.4 },
    air: { k: 0.5, start: 30, len: 120, low: 0.35, scatter: 0.4, sun: 0xfff2d8 }, rim: { color: 0xfff0d0, k: 0.8 }, grade: { sat: 1.02, con: 1.08, shadow: [0.92, 0.98, 1.1], light: [1.03, 1.01, 0.96] },
    ground: { cool: [0.76, 0.93, 0.9], dry: [1.3, 1.12, 0.74], cloud: 0.26 }, water: { shallow: 0x62c8d4, deep: 0x14507e, skyLow: 0xc4dcf0, skyHigh: 0x5a98e4 },
    grass: { n: 5200, h: 0.42, root: 0x305a28, tipCool: 0x64a044, tipDry: 0xb4bc58 }, motes: { color: 0xffffff, n: 60, size: 0.07, a: 0.5, vx: 2.2, vy: 0.2 }, glow: { color: 0xfff0d0, k: 0.35 },
  },
};
