// THE 63-YEAR-OLD WHO CONQUERED NIAGARA IN A BARREL (Tall Tale 3D).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as PR from './core/props.js';
import { Toon, PROPS, INK } from './core/toon.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const talk = (t, on = 1) => (on ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);

// Characters for the 1901 Niagara story
const LOOK = {
  annie: { body: '#4A5568', hat: 'bun', hatCol: '#CBD5E0', pattern: 'apron', patCol: '#EDF2F7', extra: ['glasses', 'blush'] },
  manager: { body: '#742A2A', hat: 'tophat', hatCol: '#1A202C', neck: 'bowtie', neckCol: '#D69E2E', pattern: 'vest', patCol: '#1A202C', extra: ['mustache'] },
  rescuer: { body: '#D69E2E', hat: 'cap', hatCol: '#2B6CB0', pattern: 'overalls', patCol: '#2B6CB0', extra: ['mustache'] },
  medic: { body: '#F7FAFC', hat: 'visor', hatCol: '#FFFFFF', pattern: 'vest', patCol: '#E53E3E', extra: ['glasses', 'mustache'] },
  tourist: { body: '#319795', hat: 'boater', hatCol: '#F6E05E', neck: 'bowtie', neckCol: '#E53E3E' }
};
const person = (k, opts) => new Toon({ ...LOOK[k], extra: [...(LOOK[k].extra || [])] }, opts);

// Helper: 3D custom oak barrel with anvil ballast
function createBarrel() {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: '#8C5523', roughness: 0.85 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2D3748', metalness: 0.8, roughness: 0.3 });
  const anvilMat = new THREE.MeshStandardMaterial({ color: '#1A202C', metalness: 0.9, roughness: 0.2 });

  // Stave barrel body (tapered cylinder)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 1.5, 24), woodMat);
  body.castShadow = true; body.receiveShadow = true; g.add(body);

  // 4 Iron hoops
  [-0.55, -0.22, 0.22, 0.55].forEach((y) => {
    const r = (Math.abs(y) > 0.4 ? 0.51 : 0.56);
    const hoop = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 24), ironMat);
    hoop.position.y = y; hoop.castShadow = true; g.add(hoop);
  });

  // Heavy anvil ballast strapped to bottom
  const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.5), anvilMat);
  anvilBase.position.set(0, -0.85, 0); anvilBase.castShadow = true; g.add(anvilBase);
  const anvilHorn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 12), anvilMat);
  anvilHorn.rotation.z = Math.PI / 2; anvilHorn.position.set(0.28, -0.82, 0); g.add(anvilHorn);

  // Lid with air valve
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 24), ironMat);
  lid.position.y = 0.77; g.add(lid);
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 8), anvilMat);
  valve.position.set(0.15, 0.83, 0); g.add(valve);

  return g;
}

// Helper: 3D wooden rowboat
function createBoat() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#744210', roughness: 0.8 });
  const seat = new THREE.MeshStandardMaterial({ color: '#975A16', roughness: 0.9 });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 3.2), wood);
  hull.position.y = 0.25; hull.castShadow = true; g.add(hull);
  [-0.8, 0, 0.8].forEach((z) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.35), seat);
    s.position.set(0, 0.42, z); g.add(s);
  });
  // Oars
  [-0.85, 0.85].forEach((x) => {
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), wood);
    oar.rotation.z = (x > 0 ? 0.6 : -0.6); oar.position.set(x, 0.5, 0); g.add(oar);
  });
  return g;
}

// Helper: 2D stylized tag badge
function drawTag(c, text, x = 540, y = 200, col = '#F6E05E', bg = 'rgba(26, 32, 44, 0.9)') {
  c.save();
  c.font = '900 38px Inter, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const m = c.measureText(text);
  const pw = m.width + 48, ph = 64;
  c.fillStyle = bg;
  c.beginPath(); c.roundRect(x - pw / 2, y - ph / 2, pw, ph, 14); c.fill();
  c.strokeStyle = col; c.lineWidth = 4; c.stroke();
  c.fillStyle = col; c.fillText(text, x, y);
  c.restore();
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const cam = camera(36);
  const LOOKS = {
    street: { bloom: 0.18, aperture: 0.0012, maxblur: 0.008 },
    room: { bloom: 0.28, aperture: 0.001, maxblur: 0.008 },
    falls: { bloom: 0.32, aperture: 0.0015, maxblur: 0.009 }
  };
  const shoot = (scene, people, from, to, at, at2, k, look, focus) => {
    if (cam.fov !== (look.fov || 36)) { cam.fov = look.fov || 36; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k)); cam.lookAt(at2 ? mix(at, at2, k) : at);
    people.forEach((p) => p.face(cam));
    E.render(scene, cam, { ...look, focus: focus ?? cam.position.distanceTo(at2 ? mix(at, at2, k) : at) });
  };

  // ── Set 1: Niagara Town Street (ST) ─────────────────────────────────────
  const SHOPS = [
    ['NIAGARA HOTEL', '#C9603F', 'brick', '#D8343F'],
    ['DAREDEVIL EXPO', '#E3C16F', 'wood', '#3C6FB6'],
    ['BARREL WORKS', '#9E4A3A', 'brick', null],
    ['SOUVENIRS', '#6FA3B8', 'wood', null],
    ['TICKETS', '#7FA36A', 'brick', '#2E4E8A']
  ];
  const ST = WD.mainStreet(E, { shops: SHOPS });
  ST.sun.key.target.position.set(-4, 0, 0); ST.sun.key.position.set(5, 13, 6);

  const stBarrel = createBarrel();
  stBarrel.position.set(0, 0.85, 1.8); ST.scene.add(stBarrel);

  const stAnnie = person('annie'), stManager = person('manager');
  const stTourist = person('tourist');
  [stAnnie, stManager, stTourist].forEach((p) => ST.scene.add(p.group));

  // ── Set 2: Workshop / Office (OF) ───────────────────────────────────────
  const OF = WD.interior(E, {
    w: 8, depth: 7, wall: '#3E2723', motif: '#4E342E', ceiling: '#1B1411', floor: '#6D4C41',
    signText: 'BARREL OUTFITTERS', counterOn: false, litter: false
  });
  const dk = PR.desk(2.4); dk.position.set(0.4, 0, -3.2); OF.scene.add(dk);
  const ofBarrel = createBarrel();
  ofBarrel.position.set(-1.5, 0.85, -2.5); OF.scene.add(ofBarrel);
  const ofAnnie = person('annie'), ofManager = person('manager');
  [ofAnnie, ofManager].forEach((p) => OF.scene.add(p.group));

  // ── Set 3: Niagara River & Roaring Horseshoe Falls (NF) ─────────────────
  const nfScene = new THREE.Scene();
  WD.sky(nfScene, { top: '#2B6CB0', horizon: '#BEE3F8' });
  const nfSun = WD.sunlight(nfScene, E, { pos: [8, 14, 6], target: [0, 0, -4], box: 16 });
  const NF = { scene: nfScene, sun: nfSun };

  // Upper rushing river (y = 4.0, z = -20 to 0)
  const upperRiver = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 25),
    new THREE.MeshStandardMaterial({ color: '#2B6CB0', roughness: 0.1, metalness: 0.3 })
  );
  upperRiver.rotation.x = -Math.PI / 2; upperRiver.position.set(0, 4.0, -12.5);
  upperRiver.receiveShadow = true; NF.scene.add(upperRiver);

  // Rocky cliffs on sides of waterfall
  const rockMat = new THREE.MeshStandardMaterial({ color: '#4A5568', roughness: 0.95 });
  [-8, 8].forEach((x) => {
    const cliff = new THREE.Mesh(new THREE.BoxGeometry(6, 12, 28), rockMat);
    cliff.position.set(x, 0, -10); cliff.castShadow = true; NF.scene.add(cliff);
  });

  // The 170-foot vertical cataract water sheet (y = 4 down to -6, z = 0)
  const waterSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 11),
    new THREE.MeshStandardMaterial({ color: '#EBF8FF', roughness: 0.2, transparent: true, opacity: 0.88 })
  );
  waterSheet.position.set(0, -1.5, 0); waterSheet.castShadow = true; NF.scene.add(waterSheet);

  // Lower plunge basin (y = -6.0)
  const lowerBasin = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: '#2C5282', roughness: 0.2, metalness: 0.2 })
  );
  lowerBasin.rotation.x = -Math.PI / 2; lowerBasin.position.set(0, -6.0, 10);
  lowerBasin.receiveShadow = true; NF.scene.add(lowerBasin);

  // Churning foam rings and mist particles at base of falls
  const mistGroup = new THREE.Group();
  const foamMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.4, transparent: true, opacity: 0.65 });
  for (let i = 0; i < 28; i++) {
    const sp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + (i % 3) * 0.2, 1), foamMat);
    sp.position.set((Math.random() - 0.5) * 8, -5.5 + Math.random() * 1.5, Math.random() * 4);
    mistGroup.add(sp);
  }
  NF.scene.add(mistGroup);

  // The Barrel in Niagara scene
  const nfBarrel = createBarrel();
  NF.scene.add(nfBarrel);

  // Rescue rowboat
  const boat = createBoat();
  boat.position.set(3.5, -5.8, 6.0); NF.scene.add(boat);

  // Characters in Niagara scene
  const nfAnnie = person('annie'), nfManager = person('manager');
  const nfRescuer = person('rescuer'), nfMedic = person('medic');
  [nfAnnie, nfManager, nfRescuer, nfMedic].forEach((p) => NF.scene.add(p.group));


  // ═════════════════════════════════════════════════════════════════════════
  // SHOTS
  // ═════════════════════════════════════════════════════════════════════════

  // ── S01 · Line 0: "In nineteen-o-one, a sixty-three-year-old retired schoolteacher decided to jump off Niagara Falls."
  {
    const st = cut(0), wn = Wd('Niagara', 0);
    add({
      id: 'S01', at: st, note: 'Town Street: Annie stands proudly beside the Daredevil Expo sign',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        stBarrel.visible = true;
        stBarrel.position.set(0, 0.85, 1.8);
        stAnnie.at(-0.85, 0, 1.8);
        stAnnie.set({ mood: 'proud', armL: [30, 0], armR: [30, 0], look: [0.1, 0.2], blink: blink(t), talk: talk(t, t < wn) });
        stManager.at(0.85, 0, 1.8);
        stManager.set({ mood: 'smug', armR: [45, -45], look: [-0.3, 0.1], blink: blink(t, 1) });
        stTourist.group.visible = false;
        shoot(ST.scene, [stAnnie, stManager], V3(-0.4, 2.0, 7.5), V3(-0.2, 1.7, 5.0), V3(0, 1.2, 1.8), null, k, LOOKS.street);
        blit();
        drawTag(ctx, 'NIAGARA FALLS · OCTOBER 1901', 540, 200, '#F6E05E');
      }
    });
    cue(st + 0.1, 'whoosh', { gain: 0.6 }); cue(wn, 'ding', { gain: 0.8 });
  }

  // ── S02 · Line 1: "She was dead broke, and needed cash fast."
  {
    const st = cut(1), wb = Wd('broke', 1);
    add({
      id: 'S02', at: st, note: 'Annie turns out empty purse looking worried',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        stBarrel.visible = false;
        stAnnie.at(0, 0, 2.0);
        stAnnie.set({ mood: 'worried', armL: [45, -60], holdL: PROPS.purse, armR: [25, 0], look: [0, -0.4], blink: blink(t) });
        stManager.group.visible = false;
        shoot(ST.scene, [stAnnie], V3(0.5, 1.8, 4.5), V3(0.0, 1.5, 3.4), V3(0, 1.1, 2.0), null, k, LOOKS.street);
        blit();
        drawTag(ctx, '💸 DEAD BROKE AT 63 💸', 540, 220, '#FC8181');
      }
    });
    cue(st, 'whoosh'); cue(wb, 'pop', { gain: 0.7 });
  }

  // ── S03 · Line 2: "So Annie Edson Taylor built a custom five-foot oak barrel,"
  {
    const st = cut(2), wb = Wd('barrel', 2);
    add({
      id: 'S03', at: st, note: 'Workshop: Annie inspects the 5-foot oak barrel with iron hoops',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        ofAnnie.at(0.4, 0, -2.5);
        ofAnnie.set({ mood: 'proud', armL: [35, -40], look: [-0.4, 0.1], blink: blink(t) });
        ofManager.at(1.8, 0, -2.5);
        ofManager.set({ mood: 'smug', armR: [40, -45], look: [-0.5, 0.1], blink: blink(t, 1), talk: talk(t) });
        shoot(OF.scene, [ofAnnie, ofManager], V3(0.0, 2.2, 0.5), V3(-0.4, 1.8, -0.8), V3(-0.6, 1.1, -2.5), null, k, LOOKS.room);
        blit();
        drawTag(ctx, 'THE 5-FOOT OAK BARREL', 540, 210, '#ECC94B');
      }
    });
    cue(st, 'whoosh'); cue(wb, 'ding', { gain: 0.8 });
  }

  // ── S04 · Line 3: "padded it with a mattress, and strapped an anvil to the bottom so it stayed upright."
  {
    const st = cut(3), wa = Wd('anvil', 3);
    add({
      id: 'S04', at: st, note: 'Close-up: Heavy iron anvil ballast bolted to the bottom',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        ofAnnie.group.visible = false; ofManager.group.visible = false;
        shoot(OF.scene, [], V3(-1.5, 1.4, -0.6), V3(-1.5, 0.9, -1.3), V3(-1.5, 0.2, -2.5), null, k, LOOKS.room);
        blit();
        drawTag(ctx, '⚙️ ANVIL BALLAST: KEEPS UPRIGHT ⚙️', 540, 220, '#63B3ED');
      }
    });
    cue(st, 'whoosh'); cue(wa, 'thud', { gain: 1.0 });
  }

  // ── S05 · Line 4: "Then, she tested it by sending a domestic cat over the falls first."
  {
    const st = cut(4), wc = Wd('cat', 4);
    add({
      id: 'S05', at: st, note: 'Riverbank: Annie gently places domestic cat into the barrel hatch',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfAnnie.at(-1.0, 4.0, -8.0);
        nfAnnie.set({ mood: 'worried', armR: [45, -50], holdR: PROPS.cat, look: [0.3, -0.2], blink: blink(t) });
        nfManager.group.visible = false; nfRescuer.group.visible = false; nfMedic.group.visible = false;
        nfBarrel.position.set(0.5, 4.85, -8.0);
        shoot(NF.scene, [nfAnnie], V3(-0.6, 5.8, -4.5), V3(-0.2, 5.4, -5.8), V3(0.0, 4.5, -8.0), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, 'TEST PILOT: IAGARA THE CAT 🐱', 540, 210, '#ED8936');
      }
    });
    cue(st, 'whoosh'); cue(wc, 'pop', { gain: 0.8 });
  }

  // ── S06 · Line 5: "Miraculously, the cat survived with just a tiny scratch."
  {
    const st = cut(5), ws = Wd('scratch', 5);
    add({
      id: 'S06', at: st, note: 'Lower basin: Rescuer holds up unhurt cat licking its paw',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfRescuer.group.visible = true; nfAnnie.group.visible = false;
        nfRescuer.at(0, -5.8, 5.0);
        nfRescuer.set({ mood: 'happy', armR: [60, -40], holdR: PROPS.cat, look: [0, 0.1], blink: blink(t) });
        shoot(NF.scene, [nfRescuer], V3(0.5, -4.2, 8.5), V3(0.0, -4.8, 7.2), V3(0, -5.2, 5.0), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '✨ CAT SURVIVED THE PLUNGE! ✨', 540, 220, '#48BB78');
      }
    });
    cue(st, 'whoosh'); cue(ws, 'ding', { gain: 0.9 });
  }

  // ── S07 · Line 6: "So on her sixty-third birthday, Annie climbed inside."
  {
    const st = cut(6), wb = Wd('birthday', 6);
    add({
      id: 'S07', at: st, note: 'Riverbank: Annie climbs into barrel holding her lucky heart pillow',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfAnnie.group.visible = true; nfRescuer.group.visible = false;
        nfAnnie.at(-0.8, 4.0, -7.5);
        nfAnnie.set({ mood: 'proud', armL: [45, -50], holdL: PROPS.pillow, armR: [25, -20], look: [0.3, 0.2], blink: blink(t) });
        nfManager.group.visible = true;
        nfManager.at(1.2, 4.0, -7.5);
        nfManager.set({ mood: 'smug', armL: [30, -30], look: [-0.4, 0.1], blink: blink(t, 1) });
        nfBarrel.position.set(0.2, 4.85, -7.5);
        shoot(NF.scene, [nfAnnie, nfManager], V3(0.0, 5.8, -3.5), V3(0.1, 5.4, -4.8), V3(0.2, 4.5, -7.5), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, 'OCTOBER 24, 1901 · 63RD BIRTHDAY', 540, 210, '#ECC94B');
      }
    });
    cue(st, 'whoosh'); cue(wb, 'ding', { gain: 0.8 });
  }

  // ── S08 · Line 7: "Her crew sealed the lid, and used a bicycle pump to fill the barrel with compressed air."
  {
    const st = cut(7), wp = Wd('pump', 7);
    add({
      id: 'S08', at: st, note: 'Manager furiously pumps bicycle pump into barrel valve',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfAnnie.group.visible = false;
        nfManager.at(1.2, 4.0, -7.5);
        const pumpAction = Math.sin(lt * 14);
        nfManager.set({ mood: 'angry', armL: [50 + pumpAction * 30, -40], holdL: PROPS.pump, look: [-0.4, -0.3], blink: blink(t) });
        nfBarrel.position.set(0, 4.85, -7.5);
        shoot(NF.scene, [nfManager], V3(1.2, 5.5, -4.0), V3(0.6, 5.1, -5.2), V3(0.4, 4.4, -7.5), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '🚲 PUMPING COMPRESSED AIR 🚲', 540, 220, '#38B2AC');
      }
    });
    cue(st, 'whoosh'); cue(wp, 'pop', { gain: 0.8 });
  }

  // ── S09 · Line 8: "They towed the barrel into the roaring Niagara River,"
  {
    const st = cut(8), wr = Wd('river', 8);
    add({
      id: 'S09', at: st, note: 'Tug boat tows barrel out into swift upper river current',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfManager.group.visible = false;
        // Move barrel across upper rapids toward falls
        const zProg = lerp(-14, -6, k);
        nfBarrel.position.set(0, 4.4 + Math.sin(lt * 6) * 0.15, zProg);
        nfBarrel.rotation.z = Math.sin(lt * 8) * 0.15;
        shoot(NF.scene, [], V3(4.0, 7.5, -2.0), V3(2.5, 6.8, -4.0), nfBarrel.position, null, k, LOOKS.falls);
        blit();
        drawTag(ctx, 'TOWED INTO NIAGARA RAPIDS', 540, 210, '#4299E1');
      }
    });
    cue(st, 'whoosh'); cue(wr, 'whoosh', { gain: 0.9 });
  }

  // ── S10 · Line 9: "and cut the rope."
  {
    const st = cut(9), wr = Wd('rope', 9);
    add({
      id: 'S10', at: st, note: 'Close-up: Rescuer slashes tow rope with blade',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfRescuer.group.visible = true;
        nfRescuer.at(0, 4.0, -5.0);
        nfRescuer.set({ mood: 'shock', armR: [70, -30], look: [0.2, -0.4], blink: blink(t) });
        shoot(NF.scene, [nfRescuer], V3(0.8, 5.4, -2.2), V3(0.3, 5.0, -3.2), V3(0, 4.2, -5.0), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '✂️ ROPE CUT: NO TURNING BACK ✂️', 540, 220, '#E53E3E');
      }
    });
    cue(st, 'whoosh'); cue(wr, 'slam', { gain: 0.9 });
  }

  // ── S11 · Line 10: "The barrel spun wildly through the raging river rapids,"
  {
    const st = cut(10), wr = Wd('rapids', 10);
    add({
      id: 'S11', at: st, note: 'Barrel tosses wildly in foaming whirlpools approaching cliff',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfRescuer.group.visible = false;
        // Violent spin toward edge
        const zProg = lerp(-5, -0.5, k);
        nfBarrel.position.set(Math.sin(lt * 12) * 1.2, 4.2 + Math.cos(lt * 10) * 0.25, zProg);
        nfBarrel.rotation.y = lt * 10; nfBarrel.rotation.x = Math.sin(lt * 8) * 0.4;
        shoot(NF.scene, [], V3(0, 8.2, 4.0), V3(0, 7.2, 2.5), nfBarrel.position, null, k, LOOKS.falls);
        blit();
        drawTag(ctx, 'RAGING RAPIDS: 30 MPH', 540, 210, '#ED8936');
      }
    });
    cue(st, 'whoosh'); cue(wr, 'whoosh', { gain: 1.0 });
  }

  // ── S12 · Line 11: "before plunging one hundred and seventy feet down the massive waterfall!"
  {
    const st = cut(11), ww = Wd('waterfall', 11);
    add({
      id: 'S12', at: st, note: 'The Drop: Barrel flies over the precipice plunging 170 feet',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        // Plunge downwards over the cliff edge
        const yDrop = lerp(4.0, -5.2, k);
        const zDrop = lerp(0.0, 2.8, k);
        nfBarrel.position.set(0, yDrop, zDrop);
        nfBarrel.rotation.x = k * 3.5; nfBarrel.rotation.z = Math.sin(lt * 15) * 0.5;
        shoot(NF.scene, [], V3(0, 5.0, 9.5), V3(0, 1.5, 8.0), nfBarrel.position, null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '🌊 170-FOOT FREE FALL 🌊', 540, 220, '#3182CE');
      }
    });
    cue(st, 'whoosh'); cue(ww, 'thud', { gain: 1.0 });
  }

  // ── S13 · Line 12: "It slammed into the water below and disappeared under the crashing white foam."
  {
    const st = cut(12), wf = Wd('foam', 12);
    add({
      id: 'S13', at: st, note: 'Huge water explosion: Barrel vanishes under churning white spray',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfBarrel.position.set(0, -6.5, 3.5); // Under water
        // Churn mist group
        mistGroup.children.forEach((sp, idx) => {
          sp.position.y += Math.sin(lt * 10 + idx) * 0.05;
        });
        const shake = (t < wf + 0.5) ? Math.sin(t * 50) * 0.1 : 0;
        shoot(NF.scene, [], V3(shake, -2.5, 12.0), V3(0, -3.8, 9.5), V3(0, -5.8, 3.5), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '💥 DISAPPEARED IN THE CHURN 💥', 540, 220, '#E53E3E');
      }
    });
    cue(st, 'whoosh'); cue(wf, 'thud', { gain: 1.0 });
  }

  // ── S14 · Line 13: "Seventeen minutes later, the battered barrel bobbed back to the surface."
  {
    const st = cut(13), ws = Wd('surface', 13);
    add({
      id: 'S14', at: st, note: 'Battered oak barrel bobs to the surface among rocky eddies',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        // Bobbing up to surface
        const yBob = lerp(-6.2, -5.4, k) + Math.sin(lt * 6) * 0.15;
        nfBarrel.position.set(1.5, yBob, 5.0);
        nfBarrel.rotation.z = 0.2 + Math.sin(lt * 4) * 0.2;
        shoot(NF.scene, [], V3(3.2, -3.5, 11.0), V3(2.5, -4.2, 9.0), nfBarrel.position, null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '⏱️ 17 MINUTES LATER... BOBBING! ⏱️', 540, 210, '#ECC94B');
      }
    });
    cue(st, 'whoosh'); cue(ws, 'ding', { gain: 0.8 });
  }

  // ── S15 · Line 14: "Rescuers frantically sawed the top off with a hand saw,"
  {
    const st = cut(14), ws = Wd('saw', 14);
    add({
      id: 'S15', at: st, note: 'Boatmen haul barrel ashore and frantically saw open the lid',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfRescuer.group.visible = true;
        nfRescuer.at(2.5, -5.8, 5.0);
        const sawAction = Math.sin(lt * 16);
        nfRescuer.set({ mood: 'worried', armR: [50 + sawAction * 40, -30], holdR: PROPS.saw, look: [-0.4, -0.4], blink: blink(t) });
        nfBarrel.position.set(1.5, -5.3, 5.0);
        shoot(NF.scene, [nfRescuer], V3(2.2, -3.8, 9.0), V3(2.1, -4.5, 7.5), V3(2.0, -5.3, 5.0), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, 'SAWING OPEN THE LID!', 540, 220, '#F6AD55');
      }
    });
    cue(st, 'whoosh'); cue(ws, 'slam', { gain: 0.9 });
  }

  // ── S16 · Line 15: "and Annie stepped out alive, clutching her lucky heart pillow."
  {
    const st = cut(15), wp = Wd('pillow', 15);
    add({
      id: 'S16', at: st, note: 'Annie steps out of barrel alive, clutching heart pillow with forehead bandage',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        nfRescuer.group.visible = true; nfAnnie.group.visible = true;
        nfAnnie.at(1.5, -5.8, 5.2);
        nfAnnie.set({ mood: 'dizzy', armL: [45, -50], holdL: PROPS.pillow, armR: [35, 0], look: [0.1, 0.1], blink: blink(t) });
        nfRescuer.at(3.0, -5.8, 5.2);
        nfRescuer.set({ mood: 'happy', armL: [50, -40], look: [-0.3, 0.1], blink: blink(t, 1) });
        shoot(NF.scene, [nfAnnie, nfRescuer], V3(2.0, -4.2, 9.0), V3(2.0, -4.8, 7.6), V3(2.0, -5.4, 5.2), null, k, LOOKS.falls);
        blit();
        drawTag(ctx, '❤️ SURVIVED WITH LUCKY PILLOW! ❤️', 540, 210, '#48BB78');
      }
    });
    cue(st, 'whoosh'); cue(wp, 'ding', { gain: 1.0 });
  }

  // ── S17 · Line 16: "She became the first person ever to survive the falls in a barrel,"
  {
    const st = cut(16), ws = Wd('survive', 16);
    add({
      id: 'S17', at: st, note: 'Triumphant hero shot: Annie Taylor queen of the falls',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        stBarrel.visible = true;
        stBarrel.position.set(0, 0.85, 0.2);
        stAnnie.at(0, 0, 1.8);
        stAnnie.set({ mood: 'proud', armL: [45, -50], holdL: PROPS.pillow, armR: [45, -60], look: [0, 0.2], blink: blink(t) });
        stManager.group.visible = true;
        stManager.at(1.6, 0, 1.8);
        stManager.set({ mood: 'happy', armL: [45, -40], look: [-0.3, 0.1], blink: blink(t, 1) });
        stTourist.group.visible = true;
        stTourist.at(-1.6, 0, 1.8);
        stTourist.set({ mood: 'happy', armR: [45, -40], look: [0.3, 0.1], blink: blink(t, 2) });
        shoot(ST.scene, [stAnnie, stManager, stTourist], V3(0, 2.0, 7.0), V3(0, 1.7, 5.0), V3(0, 1.2, 1.8), null, k, LOOKS.street);
        blit();
        drawTag(ctx, '1ST HUMAN TO CONQUER NIAGARA', 540, 210, '#ECC94B');
      }
    });
    cue(st, 'whoosh'); cue(ws, 'ding', { gain: 0.9 });
  }

  // ── S18 · Line 17: "warning the crowd: 'Nobody should ever do that again.'"
  {
    const st = cut(17), wa = Wd('again', 17);
    add({
      id: 'S18', at: st, note: 'Finale: Annie raises warning finger: Nobody should ever do that again',
      draw(lt, d, t, blit) {
        const k = eio(clamp(lt / d));
        stBarrel.visible = true;
        stBarrel.position.set(0, 0.85, 0.2);
        stAnnie.at(0, 0, 1.8);
        stAnnie.set({ mood: 'angry', armR: [70, -30], armL: [40, -40], holdL: PROPS.pillow, look: [0, 0.1], blink: blink(t), talk: talk(t, t < wa) });
        stManager.at(1.6, 0, 1.8);
        stManager.set({ mood: 'shock', armL: [75, -80], armR: [75, -80], look: [-0.4, 0.1], blink: blink(t, 1) });
        stTourist.at(-1.6, 0, 1.8);
        stTourist.set({ mood: 'shock', armL: [75, -80], armR: [75, -80], look: [0.4, 0.1], blink: blink(t, 2) });
        shoot(ST.scene, [stAnnie, stManager, stTourist], V3(0, 1.9, 5.5), V3(0, 1.6, 4.0), V3(0, 1.2, 1.8), null, k, LOOKS.street);
        blit();
        drawTag(ctx, '“NOBODY SHOULD EVER DO THAT AGAIN!”', 540, 210, '#E53E3E');
      }
    });
    cue(st, 'whoosh'); cue(wa, 'ding', { gain: 1.0 });
  }

  return { shots: S, cues: CUES };
}
