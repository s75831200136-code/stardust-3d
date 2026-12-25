// 落星鎮（v362，鏡之湖共用）：西門、武器展示台、藥草園花圃由程式方塊換成模型；樹、灌木、花叢、石頭換新
// 主景 3 個（西門森林門、許願樹、冒險布告欄）＋花車、木柴堆、旅人長椅
export default function ({ TLM, WG, nearFade, solidBox }, put) {
  const Q = -Math.PI / 2, hide = l => (l || []).forEach(m => { m.visible = false; }), ok = f => ms => { if (ms && ms.length) f(); };
  // ── 換掉程式方塊（碰撞照原本的）──
  put('西門森林門', 21, [[-70, 0, 0]], { w: 7.5, d: 33, far: 150, cell: 300, cast: true, sink: 0.1 }).then(ms => { if (!ms || !ms.length) return; hide(WG); ms.forEach(m => nearFade(m.material)); for (const s of [-1, 1]) solidBox(-70, s * 6.6, 6, 6.6); });   // 拱門中間留 6.6 公尺，比路寬
  const S = TLM.stands || []; put('武器展示櫃', 1.02, S.map(s => [s.x, s.z, 0]), { yaw: Math.PI / 2, w: 6.2, d: 1.9, far: 90, sink: 0 }).then(ok(() => S.forEach(s => { s.g.visible = false; })));
  if (TLM.beds) put('花圃木框', 0.75, TLM.beds.at.map((b, i) => [b.x, b.z, i % 2 ? Math.PI : 0]), { w: 5.3, d: 2.7, far: 80, sink: 0 }).then(ok(() => hide(TLM.beds.m)));
  // ── 主景：南門進來左手邊的許願樹、廣場口的冒險布告欄 ──
  put('許願樹', 6.4, [[-10, 47.4, 0.6]], { solid: 0.9, far: 130, cast: true, sink: 0.1 });
  put('冒險布告欄', 3, [[-8.4, 24.6, 0.5]], { yaw: Q, solid: 1, far: 90, cast: true });
  // ── 生活小物 ──
  put('花車', 2.1, [[8.6, 38.6, -1.2], [46.6, 37, 1.2]], { yaw: Q, solid: 1.1, far: 60, cell: 300 });
  put('木柴堆', 1.3, [[-35.6, 52.5, 0.2], [45.4, 57, 1.5], [-52, -57.6, 0], [-61, -51, 0.3]], { solid: 1, far: 55, cell: 300 });
  put('旅人長椅', 1.25, [[-6.8, 50.4, Math.PI / 2], [30.6, 14, Math.PI / 2], [57.8, -27.4, -Math.PI / 2], [57.2, 30, -Math.PI / 2]], { yaw: Q, solid: 0.8, far: 50, cell: 300 });
}
