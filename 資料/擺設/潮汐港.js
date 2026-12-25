// 潮汐港（v364）：樹、灌木、花叢換新＋主景 3 個（鯨魚拱門、旅人的小船、船舵紀念碑）＋漁獲箱、海鷗木樁
export default function ({ THREE, scene, H, solidCirc, nearFade }, put) {
  const Q = -Math.PI / 2;
  // 拱門橫梁上的木匾「大船碼頭」（蓋住模型上沒有意義的花紋字）
  const plaque = im => { const p = im.geometry.attributes.position; let zf = 0; for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < 3.4 && p.getY(i) > 5 && p.getY(i) < 6.6) zf = Math.max(zf, p.getZ(i));
    const c = document.createElement('canvas'); c.width = 512; c.height = 112; const g = c.getContext('2d'); g.fillStyle = '#8a5a32'; g.fillRect(0, 0, 512, 112); for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(60,32,12,.18)' : 'rgba(255,214,150,.10)'; g.fillRect((i * 97) % 380, (i * 41) % 108, 90 + (i * 53) % 120, 2 + i % 3); }
    g.strokeStyle = '#e2b765'; g.lineWidth = 7; g.strokeRect(8, 8, 496, 96); g.font = '900 66px "Microsoft JhengHei", "PingFang TC", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = '#3e220e'; g.strokeText('大 船 碼 頭', 256, 59); g.fillStyle = '#ffe9b8'; g.fillText('大 船 碼 頭', 256, 59);
    const geo = new THREE.BoxGeometry(7, 1.55, 0.12, 12, 1, 1), q = geo.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) - 0.032 * q.getX(i) ** 2); geo.computeVertexNormals();
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tx })); m.position.set(-0.1, H(0, -17.8) + 6, -17.8 + zf + 0.08); m.name = '擺設・木匾'; nearFade(m.material); scene.add(m); };
  // ── 主景一：廣場往大船碼頭的鯨魚拱門 ──
  put('鯨魚拱門', 11.5, [[0, -17.8, 0]], { yaw: Q, w: 14.4, far: 130, cast: true, sink: 0.2 }).then(ms => { if (!ms) return; ms.forEach(m => nearFade(m.material)); plaque(ms[0]); }); for (const s of [-1, 1]) solidCirc(s * 5, -17.8, 1.5);
  // ── 主景二：停在碼頭邊的小船，很久以前的旅人留下的，船上還蓋著深藍色的斗篷 ──
  put('旅人小船', 3.8, [[-9.4, -35, 0.3]], { y: -0.8, sink: 0.55, far: 110, cast: true });
  // ── 主景三：廣場上的船舵紀念碑 ──
  put('船舵紀念碑', 3.6, [[-12.2, 6.6, 2.2]], { yaw: Q, solid: 1.2, far: 90, cast: true });
  // ── 生活小物 ──
  put('漁獲箱', 1.5, [[-34.4, -26, 0.3], [-10.6, -26.4, 2], [43.6, -26.4, 4], [-19, -9.8, 1]], { yaw: Q, solid: 1, far: 60, cell: 300 });
  put('海鷗木樁', 1.9, [[-6.6, -27.4, 0], [17.4, -27.4, 0.6], [-22, -27.4, -0.5], [-46, -27.4, 0.3], [-57, -27.4, 0.9]], { yaw: Q, solid: 0.4, far: 60, cell: 300 });
}
