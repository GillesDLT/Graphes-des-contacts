'use strict';
/* Symboles et annotations de spécification — tracés vectoriels à lettrage technique sans empattement. */

/* ============================================================
   Réglages des symboles « Réf. ISO » — TOUT SE MODIFIE ICI.
   Unités en pixels ; 4 px ≈ 1 mm (lettre h = 14 px ≈ 3,5 mm).
   Proportions ISO 129-1 / ISO 1101 / ISO 5459 :
   - h = hauteur de lettre (hauteur des capitales, série ISO 3098)
   - cadre de hauteur 2h, section carrée 2h × 2h
   - rappel à deux segments en trait mince (≈ 0,3 mm)
   - extrémité : triangle équilatéral plein posé par sa base sur la
     surface (symbole de base ISO 5459), ou flèche pleine
   - référence partielle : cercle coupé en deux par son diamètre
     horizontal, un lettrage par demi-cercle (italique possible)
   Chaque valeur est indépendante ; `scale` agrandit tout d'un bloc.
   ============================================================ */
const ISO_STYLE = {
  fontFamily: "'osifont', 'Liberation Sans', Arial, sans-serif", // police technique ISO 3098 ; mettre "'Arial', sans-serif" pour la police classique
  scale: 1,              // échelle globale de tous les symboles
  letter: 14,            // h : hauteur de lettre (capitale), ≈ 3,5 mm
  capRatio: 0.74,        // hauteur de capitale / taille de police (osifont : 1515/2048 = 0,7397)
  frameHFactor: 2,       // hauteur du cadre = frameHFactor × h (ISO : 2h)
  frameWFactor: 2,       // largeur mini du cadre = frameWFactor × h (ISO : 2h, donc carré)
  framePadFactor: 0.5,   // marge horizontale autour du texte = framePadFactor × h
  circleFactor: 3.2,     // diamètre mini du cercle partiel = circleFactor × h
  circlePadFactor: 0.4,  // marge latérale des textes dans le cercle = circlePadFactor × h
  circleEdgeGapFactor: 0.25, // marge entre les textes et la bordure du cercle = circleEdgeGapFactor × h
  splitGapFactor: 0.35,  // demi-jeu entre les textes et le trait médian = splitGapFactor × h
  strokeFrame: 1.25,     // trait des cadres et du cercle (mince, ≈ 0,3 mm)
  strokeSplit: 1,        // trait médian du cercle partiel
  strokeLeader: 1.25,    // trait du rappel à deux segments
  tipStyle: 'triangle',  // extrémité par défaut : 'triangle' (équilatéral plein) | 'arrow'
  tipTriangleFactor: 0.8,   // côté du triangle équilatéral = tipTriangleFactor × h
  tipArrowLenFactor: 0.65,  // longueur de la flèche = tipArrowLenFactor × h
  tipArrowWidthFactor: 0.8  // largeur de base de la flèche = tipArrowWidthFactor × h
};
/* Police des lettrages ISO (cadres de tolérance, textes de la référence partielle). */
const ISO_FONT = ISO_STYLE.fontFamily;
/* Petit symbole « A encadré » pour l'interface (panneau de propriétés, palette ISO GPS). */
const ISO_REF_ICON = `<svg class="tool-icon iso-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="15" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="15.8" text-anchor="middle" fill="currentColor" font-family="${ISO_FONT}" font-size="11">A</text></svg>`;
/* Petit symbole « cadre de tolérance » pour l'interface. */
const ISO_SPEC_ICON = `<svg class="tool-icon iso-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="3" width="14" height="8" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="7" y1="3" x2="7" y2="11" stroke="currentColor" stroke-width="1.2"/><line x1="12" y1="3" x2="12" y2="11" stroke="currentColor" stroke-width="1.2"/><line x1="9" y1="11" x2="16" y2="19" stroke="currentColor" stroke-width="1.4"/><polygon points="16.5,18.2 21,20.5 15.2,21.6" fill="currentColor"/></svg>`;

const ISO_REFERENCE_TYPES = [
  ['element', 'Élément de référence (cadre carré)'],
  ['partial', 'Référence partielle (cercle coupé en deux)']
];
const ISO_REFERENCE_TYPE_IDS = new Set(ISO_REFERENCE_TYPES.map(([id]) => id));
/* Anciens symboles (avant réduction à carré / partielle) : convertis à l'affichage. */
const ISO_LEGACY_TYPES = {
  identifier: 'element',
  'partial-frame': 'partial', 'partial-mobile-frame': 'partial',
  'partial-indicator': 'partial', 'partial-mobile-indicator': 'partial',
  'partial-point': 'partial', 'partial-closed-line': 'partial'
};
function isoType(ref) {
  if (ISO_REFERENCE_TYPE_IDS.has(ref.type)) return ref.type;
  return ISO_LEGACY_TYPES[ref.type] || (ref.partial ? 'partial' : 'element');
}
function isoTypeHasLeader(type) {
  return ISO_REFERENCE_TYPE_IDS.has(type);
}
/* Métriques dérivées des réglages : hauteur de lettre, taille de police. */
function isoMetrics() {
  const s = ISO_STYLE.scale || 1, letter = ISO_STYLE.letter * s;
  const fontPx = letter / (ISO_STYLE.capRatio || 0.72);
  return { s, letter, fontPx, font: `${r1(fontPx)}px ${ISO_FONT}` };
}
function isoTargetCenter(ref) {
  if (ref.targetKind === 'spec') {
    const box = specFrameBox((S().isoSpecs || []).find(x => x.id === ref.targetId));
    return box ? { x: box.x + box.w / 2, y: box.y + box.h / 2 } : null;
  }
  if (ref.targetKind === 'piece') { const p = P(ref.targetId); return p ? { x: p.x, y: p.y } : null; }
  if (ref.targetKind === 'surface') {
    const s = SF(ref.targetId); return s ? spos(s) : null;
  }
  const g = G(ref.targetId), pts = g ? groupPoints(g) : [];
  if (!pts.length) return null;
  const b = bboxPts(pts); return { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 };
}
function isoTargetOwner(target) {
  if (!target) return null;
  if (target.targetKind === 'spec') {
    const sp = (S().isoSpecs || []).find(x => x.id === target.targetId);
    return sp ? (sp.ownerPieceId || null) : null;
  }
  if (target.targetKind === 'piece') return P(target.targetId) ? target.targetId : null;
  if (target.targetKind === 'surface') return SF(target.targetId)?.pieceId || null;
  if (target.targetKind === 'group') {
    const group = G(target.targetId);
    if (!group || group.kind !== 'ref') return null;
    const members = group.members || [];
    if (!members.length || members.some(id => !SF(id))) return null;
    const owners = new Set(members.map(id => SF(id).pieceId));
    return owners.size === 1 ? [...owners][0] : null;
  }
  return null;
}
function isoComponentFromId(id) {
  if (SF(id)) return { targetKind: 'surface', targetId: id };
  const group = G(id);
  return group?.kind === 'ref' ? { targetKind: 'group', targetId: id } : null;
}
function isoComponentFromHit(hit) {
  if (hit?.kind === 'surface') return isoComponentFromId(hit.id);
  if (['group', 'glabel'].includes(hit?.kind) && G(hit.id)?.kind === 'ref') return isoComponentFromId(hit.id);
  return null;
}
/* Cible d'une référence ISO : composants d'une pièce, ou cadre de spécification
   (le rappel s'accroche alors au cadre, perpendiculairement à son arête). */
function isoRefTargetFromHit(hit) {
  if (hit?.kind === 'isoSpec' && (S().isoSpecs || []).some(x => x.id === hit.id)) return { targetKind: 'spec', targetId: hit.id };
  return isoComponentFromHit(hit);
}
/* Boîte réellement dessinée d'une spécification : cadre + indications
   complémentaires, ou texte souligné quand le cadre est masqué. */
function specFrameBox(spec) {
  if (!spec) return null;
  if (specTextOnly(spec)) return specAnnotationBox(spec);
  const lay = specFrameLayout(spec);
  return { x: spec.x, y: spec.y, w: lay.w + specSupplementaryWidth(spec), h: lay.h };
}
function isoInsideLoops(point, loops) {
  for (const loop of loops || []) {
    let inside=false;
    for(let i=0,j=loop.length-1;i<loop.length;j=i++){
      const [xi,yi]=loop[i],[xj,yj]=loop[j];
      if(((yi>point.y)!==(yj>point.y))&&(point.x<(xj-xi)*(point.y-yi)/(yj-yi)+xi)) inside=!inside;
    }
    if(inside)return true;
  }
  return false;
}
function isoTargetShape(ref) {
  if (ref.targetKind === 'spec') {
    const box = specFrameBox((S().isoSpecs || []).find(x => x.id === ref.targetId));
    if (!box) return null;
    return { center: { x: box.x + box.w / 2, y: box.y + box.h / 2 }, radius: 0, loops: [], rect: true,
      bounds: { x0: box.x, y0: box.y, x1: box.x + box.w, y1: box.y + box.h } };
  }
  if (ref.targetKind === 'piece') {
    const p = P(ref.targetId);
    return p ? { center: { x: p.x, y: p.y }, radius: 0, rx: p.rx, ry: p.ry, loops: [], bounds: { x0: p.x - p.rx, y0: p.y - p.ry, x1: p.x + p.rx, y1: p.y + p.ry } } : null;
  }
  if (ref.targetKind === 'surface') {
    const s = SF(ref.targetId), c = s && spos(s);
    return s && c ? { center: c, radius: Math.max(1, s.r + (s.sw || 1.5)/2), loops: [], bounds: null } : null;
  }
  const g = G(ref.targetId), shape = g && groupShape(g);
  if (!shape?.loops?.length) return null;
  const bounds = bboxPts(shape.loops.flat());
  let center={x:(bounds.x0+bounds.x1)/2,y:(bounds.y0+bounds.y1)/2};
  const memberCenters=(g.members||[]).map(id=>SF(id)).filter(Boolean).map(spos);
  if(memberCenters.length){
    const average={x:memberCenters.reduce((sum,p)=>sum+p.x,0)/memberCenters.length,y:memberCenters.reduce((sum,p)=>sum+p.y,0)/memberCenters.length};
    if(isoInsideLoops(average,shape.loops))center=average;
    else {const inside=memberCenters.find(p=>isoInsideLoops(p,shape.loops));if(inside)center=inside;}
  }
  if(!isoInsideLoops(center,shape.loops)){const candidate=shape.loops[0]?.[0];if(candidate)center={x:candidate[0],y:candidate[1]};}
  return { center, radius: 0, loops: shape.loops, bounds };
}
function isoRayBoundary(origin, direction, loops) {
  let best = 0;
  const cross = (ax, ay, bx, by) => ax * by - ay * bx;
  for (const loop of loops || []) {
    for (let i = 0; i < loop.length; i++) {
      const a = loop[i], b = loop[(i + 1) % loop.length];
      const sx = b[0] - a[0], sy = b[1] - a[1];
      const den = cross(direction.x, direction.y, sx, sy);
      if (Math.abs(den) < 1e-9) continue;
      const qx = a[0] - origin.x, qy = a[1] - origin.y;
      const t = cross(qx, qy, sx, sy) / den;
      const u = cross(qx, qy, direction.x, direction.y) / den;
      if (t >= 0 && u >= -1e-7 && u <= 1 + 1e-7) best = Math.max(best, t);
    }
  }
  return best;
}
function isoTargetBoundary(ref, toward) {
  const shape = isoTargetShape(ref); if (!shape) return null;
  /* Cadre de spécification : l'arête est choisie d'après la position du coude,
     si bien que le segment d'arrivée est perpendiculaire au cadre — la base du
     triangle se pose exactement sur l'arête. (Coude au-delà d'un coin : le
     point est ramené sur l'arête, l'arrivée reste diagonale.) */
  if (shape.rect) {
    const { x0, y0, x1, y1 } = shape.bounds;
    const ex = Number.isFinite(toward?.x) ? toward.x : shape.center.x;
    const ey = Number.isFinite(toward?.y) ? toward.y : y1;
    if (ey > y1 || ey < y0) return { x: clampN(ex, x0, x1), y: ey > y1 ? y1 : y0 };
    return { x: ex < (x0 + x1) / 2 ? x0 : x1, y: clampN(ey, y0, y1) };
  }
  const dx = toward.x - shape.center.x, dy = toward.y - shape.center.y;
  const len = Math.hypot(dx, dy) || 1, direction = { x: dx / len, y: dy / len };
  if (shape.rx > 0 && shape.ry > 0) {
    const denom = Math.sqrt((direction.x / shape.rx) ** 2 + (direction.y / shape.ry) ** 2) || 1;
    const distance = 1 / denom;
    return { x: shape.center.x + direction.x * distance, y: shape.center.y + direction.y * distance };
  }
  const distance = shape.radius || isoRayBoundary(shape.center, direction, shape.loops);
  if (!distance) return shape.center;
  return { x: shape.center.x + direction.x * distance, y: shape.center.y + direction.y * distance };
}
function isoFrameSize(ref) {
  const m = isoMetrics(), type = isoType(ref);
  if (type === 'partial') {
    const pad = ISO_STYLE.circlePadFactor * m.letter;
    const edge = ISO_STYLE.circleEdgeGapFactor * m.letter;
    const gap = ISO_STYLE.splitGapFactor * m.letter;
    const topW = textW(String(ref.text || ''), ref.italic ? `italic ${m.font}` : m.font);
    const botW = textW(String(ref.textBottom || ''), ref.italicBottom ? `italic ${m.font}` : m.font);
    const maxW = Math.max(topW, botW);
    /* Le diamètre doit laisser une marge `edge` entre les coins des textes
       et la bordure du cercle (contrainte du coin du lettrage). */
    const d = Math.max(ISO_STYLE.circleFactor * m.letter, maxW + 2 * pad, 2 * (Math.hypot(maxW / 2, gap + m.letter) + edge));
    return { w: d, h: d, r: d / 2 };
  }
  const w = Math.max(ISO_STYLE.frameWFactor * m.letter, textW(String(ref.text || 'A'), m.font) + 2 * ISO_STYLE.framePadFactor * m.letter);
  return { w, h: ISO_STYLE.frameHFactor * m.letter };
}
/* Point de branchement du rappel sur le symbole. Cadre carré : le dernier
   segment arrive perpendiculairement à l'arête — vertical quand le coude est
   au-dessous (ou au-dessus), horizontal quand il est sur le côté —, même règle
   que les cadres de spécification. Cercle partiel : point du cercle le plus
   proche du coude (branchement radial, déjà perpendiculaire à la tangente). */
function isoLeaderAnchor(ref, type, from) {
  const m = isoFrameSize(ref), cx = ref.x + m.w / 2, cy = ref.y + m.h / 2;
  const fx = Number.isFinite(from?.x) ? from.x : cx;
  const fy = Number.isFinite(from?.y) ? from.y : cy + m.h;
  if (type === 'partial') {
    const dx = cx - fx, dy = cy - fy, d = Math.hypot(dx, dy) || 1;
    return { x: cx - dx / d * m.r, y: cy - dy / d * m.r };
  }
  const x0 = ref.x, y0 = ref.y, x1 = ref.x + m.w, y1 = ref.y + m.h;
  if (fy > y1 || fy < y0) return { x: clampN(fx, x0, x1), y: fy > y1 ? y1 : y0 };
  return { x: fx < (x0 + x1) / 2 ? x0 : x1, y: clampN(fy, y0, y1) };
}
function isoDefaultElbow(ref) {
  const target = isoTargetCenter(ref), m = isoFrameSize(ref);
  return { x: ref.x + m.w / 2, y: target?.y ?? ref.y + m.h };
}
/* Extrémités de rappel : flèche pleine (sommet sur la surface) ou triangle
   équilatéral plein posé par sa base sur l'extrémité, sommet vers le coude. */
function isoTipArrow(x, y, towardX, towardY, length, width) {
  const dx = towardX - x, dy = towardY - y, d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d, nx = -uy, ny = ux, half = width / 2;
  return `${r1(x)},${r1(y)} ${r1(x + ux * length + nx * half)},${r1(y + uy * length + ny * half)} ${r1(x + ux * length - nx * half)},${r1(y + uy * length - ny * half)}`;
}
function isoTipTriangle(x, y, towardX, towardY, side) {
  const dx = towardX - x, dy = towardY - y, d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d, nx = -uy, ny = ux, half = side / 2, height = side * Math.sqrt(3) / 2;
  return `${r1(x + nx * half)},${r1(y + ny * half)} ${r1(x - nx * half)},${r1(y - ny * half)} ${r1(x + ux * height)},${r1(y + uy * height)}`;
}
function isoTextAttrs(m, italic) {
  return `font-family="${ISO_FONT}" font-size="${r1(m.fontPx)}"${italic ? ' font-style="italic"' : ''}`;
}
function isoFrameSVG(ref) {
  const m = isoMetrics(), { w, h } = isoFrameSize(ref), line = '#17191d';
  return `<rect x="${r1(ref.x)}" y="${r1(ref.y)}" width="${r1(w)}" height="${r1(h)}" fill="#fff" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>` +
    `<text x="${r1(ref.x + w / 2)}" y="${r1(ref.y + h / 2 + m.letter / 2)}" text-anchor="middle" ${isoTextAttrs(m, false)} fill="${line}">${esc(ref.text || 'A')}</text>`;
}
function isoPartialSVG(ref) {
  const m = isoMetrics(), { w, h, r } = isoFrameSize(ref), cx = ref.x + w / 2, cy = ref.y + h / 2;
  const gap = ISO_STYLE.splitGapFactor * m.letter, line = '#17191d';
  let s = `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="#fff" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>` +
    `<path d="M${r1(cx - r)} ${r1(cy)}H${r1(cx + r)}" stroke="${line}" stroke-width="${ISO_STYLE.strokeSplit}"/>`;
  s += `<text x="${r1(cx)}" y="${r1(cy - gap)}" text-anchor="middle" ${isoTextAttrs(m, !!ref.italic)} fill="${line}">${esc(ref.text || '')}</text>`;
  s += `<text x="${r1(cx)}" y="${r1(cy + gap + m.letter)}" text-anchor="middle" ${isoTextAttrs(m, !!ref.italicBottom)} fill="${line}">${esc(ref.textBottom || '')}</text>`;
  return s;
}
function isoCornerMarkSVG(mode, x, y) {
  if (!['circle', 'concentric'].includes(mode)) return '';
  const r = ISO_STYLE.letter * ISO_STYLE.scale * 0.48;
  const circle = radius => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(radius)}" fill="none" stroke="#17191d" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
  return mode === 'concentric' ? circle(r) + circle(r * 0.52) : circle(r);
}
/* Nombre de répétitions de la référence, affiché à côté du symbole comme
   l'indication adjacente d'une spécification (« 2x »), sur le côté choisi. */
const ISO_REP_SIDES = [['left', 'Gauche'], ['top', 'Haut'], ['right', 'Droite'], ['bottom', 'Bas']];
function isoRepCount(ref) { const n = Math.floor(Number(ref?.rep)); return Number.isFinite(n) && n >= 2 ? n : 2; }
function isoRepSVG(ref) {
  if (!ref.repShow) return '';
  const box = isoFrameSize(ref), label = isoRepCount(ref) + 'x';
  const fs = 12, font = "'Arial', sans-serif", side = ISO_REP_SIDES.some(([id]) => id === ref.repSide) ? ref.repSide : 'left';
  const cy = ref.y + box.h / 2;
  /* Haut et bas : le texte démarre au bord gauche du symbole, pas centré dessus. */
  let x = ref.x, y = cy, anchor = 'start';
  if (side === 'top') y = ref.y - 4;
  else if (side === 'bottom') y = ref.y + box.h + 4 + fs * 0.8;
  else if (side === 'left') { x = ref.x - 5; y = cy + fs * 0.35; anchor = 'end'; }
  else { x = ref.x + box.w + 5; y = cy + fs * 0.35; anchor = 'start'; }
  return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" font-family="${font}" font-size="${fs}" fill="#17191d">${esc(label)}</text>`;
}
function isoRefSVG(ref) {
  const type = isoType(ref), shape = isoTargetShape(ref);
  if (!shape) return '';
  const center = shape.center, defaultElbow=isoDefaultElbow(ref), elbow = {
    x: Number.isFinite(ref.elbowX) ? ref.elbowX : defaultElbow.x,
    y: Number.isFinite(ref.elbowY) ? ref.elbowY : defaultElbow.y
  };
  const line = '#17191d', m = isoMetrics();
  const tip = ['triangle', 'arrow'].includes(ref.tip) ? ref.tip : ISO_STYLE.tipStyle;
  const target = isoTargetBoundary(ref, elbow) || center;
  const anchor = isoLeaderAnchor(ref, type, elbow);
  let drawing = `<path d="M${r1(target.x)} ${r1(target.y)} L${r1(elbow.x)} ${r1(elbow.y)} L${r1(anchor.x)} ${r1(anchor.y)}" fill="none" stroke="${line}" stroke-width="${ISO_STYLE.strokeLeader}"/>`;
  drawing += isoCornerMarkSVG(ref.cornerMark, elbow.x, elbow.y);
  if (tip === 'arrow') drawing += `<polygon points="${isoTipArrow(target.x, target.y, elbow.x, elbow.y, ISO_STYLE.tipArrowLenFactor * m.letter, ISO_STYLE.tipArrowWidthFactor * m.letter)}" fill="${line}"/>`;
  else drawing += `<polygon points="${isoTipTriangle(target.x, target.y, elbow.x, elbow.y, ISO_STYLE.tipTriangleFactor * m.letter)}" fill="${line}"/>`;
  drawing += type === 'partial' ? isoPartialSVG(ref) : isoFrameSVG(ref);
  drawing += isoRepSVG(ref);
  const label = ISO_REFERENCE_TYPES.find(([id]) => id === type)?.[1] || 'Référence ISO';
  return `<g data-id="${ref.id}" data-kind="isoRef" style="cursor:move"><title>${esc(label)} — déplacer pour repositionner</title>${drawing}</g>`;
}
function createIsoReference(targetKind, targetId) {
  const target = { targetKind, targetId }, ownerPieceId = isoTargetOwner(target), center = isoTargetCenter(target);
  if (!center) return toast('Choisissez une surface, un groupe de surfaces ou un cadre de spécification.');
  if (targetKind !== 'spec' && !ownerPieceId) return toast('Choisissez une surface ou un groupe de surfaces appartenant à une seule pièce.');
  checkpoint();
  const ref = { id: uid(), ...target, ownerPieceId: ownerPieceId || null, x: center.x + 110, y: center.y - 70, elbowY: center.y, text: 'A', textBottom: '', type: 'element', tip: ISO_STYLE.tipStyle };
  ref.elbowX = isoDefaultElbow(ref).x;
  if (!S().isoRefs) S().isoRefs = [];
  S().isoRefs.push(ref);
  setTool('select'); sel.clear(); sel.add(ref.id); changed();
  toast(targetKind === 'spec' ? 'Indicateur ISO ajouté au cadre de spécification.' : 'Indicateur ISO ajouté à la surface / au groupe de la pièce.');
}

/* ============================================================
   Spécifications — cadres de tolérance ISO 1101 (feature control frames).
   Un cadre = une suite de sections [symbole | indication | références].
   Chaque section porte un symbole de caractéristique choisi dans une
   liste, un texte libre (valeur, diamètre, lettre de référence…) et des
   indicateurs encerclés (Ⓜ maxi matière, Ⓔ gabarit / enveloppe, Ⓛ, Ⓣ, Ⓕ).
   Chaque spécification est liée à une pièce unique ; son lien a un coude
   bleu et une extrémité réglable : flèche, triangle plein ou trait simple.
   Symboles dessinés avec la police technique osifont (couverture GPS
   vérifiée : ⏤ ⏥ ○ ⌭ ⌒ ⌓ ⟂ ∠ ∥ ⌖ ◎ ⌯ ↗ ⌰ ⌀ ± et Ⓜ Ⓛ Ⓔ Ⓣ Ⓕ).
   ============================================================ */
const SPEC_SYMBOLS = [
  ['straight', '\u23E4', 'Rectitude'],
  ['flat', '\u23E5', 'Planéité'],
  ['circ', '\u25CB', 'Circularité'],
  ['cyl', '\u232D', 'Cylindricité'],
  ['pline', '\u2312', 'Profil d’une ligne'],
  ['psurf', '\u2313', 'Profil d’une surface'],
  ['perp', '\u27C2', 'Perpendicularité'],
  ['angularity', '\u2220', 'Inclinaison'],
  ['parallel', '\u2225', 'Parallélisme'],
  ['position', '\u2316', 'Position'],
  ['coax', '\u25CE', 'Coaxialité / concentricité'],
  ['symmetry', '\u232F', 'Symétrie'],
  ['runout', '\u2197', 'Battement circulaire'],
  ['trunout', '\u2330', 'Battement total'],
  ['diameter', '\u2300', 'Diamètre (indication)'],
  ['plusminus', '\u00B1', 'Plus / moins']
];
const SPEC_SYMBOL_CHARS = new Map(SPEC_SYMBOLS.map(([id, ch]) => [id, ch]));
const SPEC_MODIFIERS = [
  ['M', '\u24C2', 'Condition de plus grande matière (maxi matière)'],
  ['L', '\u24C1', 'Condition de plus petite matière (mini matière)'],
  ['E', '\u24BA', 'Principe d’enveloppe (gabarit)'],
  ['T', '\u24C9', 'Exigence de tangence'],
  ['F', '\u24BB', 'État libre (condition libre)'],
  ['C', '\u24B8', 'C encerclé'], ['G', '\u24BC', 'G encerclé'],
  ['N', '\u24C3', 'N encerclé'], ['X', '\u24CD', 'X encerclé'],
  ['A', '\u24B6', 'A encerclé'], ['P', '\u24C5', 'P encerclé']
];
const SPEC_MODIFIER_CHARS = new Map(SPEC_MODIFIERS.map(([id, ch]) => [id, ch]));
/* Modificateurs dimensionnels ISO 14405 : placés à côté de la cote, et non
   confondus avec les lettres encerclées du cadre géométrique. */
const SPEC_SIZE_MODIFIERS = [['', 'Aucun'], ['LP', 'Taille locale à deux points'],
  ['GG', 'Moindres carrés (Gauss)'], ['GC', 'Minimax (Tchebychev)'],
  ['GN', 'Minimum circonscrit'], ['GX', 'Maximum inscrit']];
/* Badges de l'indication adjacente : le (E) en un clic et des lettres libres
   encadrées par un oblong (un cercle s'il n'y a qu'une lettre). Ils suivent le
   texte de la cote sur la même ligne, dans l'ordre d'ajout. */
const SPEC_BADGE = { height: 15, font: 10, padX: 5, gap: 4, textFont: '10px Arial, sans-serif' };
function specBadgeLabel(badge) {
  if (!badge) return '';
  return badge.kind === 'E' ? 'E' : String(badge.text || '').trim();
}
function specBadgeIsRound(badge) {
  return !badge || badge.kind === 'E' || specBadgeLabel(badge).length <= 1;
}
function specBadgeWidth(badge) {
  if (specBadgeIsRound(badge)) return SPEC_BADGE.height;
  return Math.max(SPEC_BADGE.height, textW(specBadgeLabel(badge), SPEC_BADGE.textFont) + 2 * SPEC_BADGE.padX);
}
/* Badges affichables (les lettres vides ne sont pas dessinées). */
function specBadges(spec) {
  return (spec?.annotation?.badges || []).filter(badge => badge && specBadgeLabel(badge));
}
/* « Texte seul » : le cadre et ses indications disparaissent, le texte de la
   cote reste, souligné, et les liens partent du soulignement. */
function specTextOnly(spec) {
  return !!(spec?.annotation?.enabled && spec?.annotation?.textOnly);
}
const SPEC_TIPS = [['arrow', 'Flèche'], ['triangle', 'Triangle plein'], ['line', 'Trait simple']];
const SPEC_TIP_IDS = new Set(SPEC_TIPS.map(([id]) => id));
function specTip(t) { return SPEC_TIP_IDS.has(t.tip) ? t.tip : 'arrow'; }
/* Contenu textuel d'une section : symbole + indication + indicateurs. */
function specCellText(cell) {
  const parts = [];
  if (cell.sym && SPEC_SYMBOL_CHARS.has(cell.sym)) parts.push(SPEC_SYMBOL_CHARS.get(cell.sym));
  if (cell.text) parts.push(cell.text);
  for (const m of cell.mods || []) if (SPEC_MODIFIER_CHARS.has(m)) parts.push(SPEC_MODIFIER_CHARS.get(m));
  return parts.join('');
}
/* Métriques du cadre : largeur de chaque section, largeur et hauteur totales. */
function specFrameLayout(spec) {
  const m = isoMetrics(), h = m.letter, pad = ISO_STYLE.framePadFactor * h, minW = ISO_STYLE.frameWFactor * h;
  const cells = (spec.cells || []).map(cell => {
    const base = specCellText({ ...cell, mods: [] });
    const mods = (cell.mods || []).filter(id => SPEC_MODIFIER_CHARS.has(id));
    const baseW = base ? specCellRuns(base).reduce((w, run) => w + richTextWidth(run.t, m.fontPx, specRunFamily(run)), 0) : 0;
    const modW = m.letter * 1.35;   // cercle (Ø = h) + jeu de chaque côté
    const contentW = baseW + mods.length * modW;
    return { text: specCellText(cell), base, mods, baseW, modW, contentW, w: Math.max(minW, contentW + 2 * pad) };
  });
  if (!cells.length) cells.push({ text: '', w: minW });
  return { cells, w: cells.reduce((a, c) => a + c.w, 0), h: ISO_STYLE.frameHFactor * h, letter: h, fontPx: m.fontPx };
}
/* Un pictogramme ISO (⌀, ⌖, ⌭…) descend sous la ligne de base alors qu'un
   texte chiffré s'arrête à la hauteur de capitale : rendus dans la même chaîne,
   les deux ne peuvent pas être centrés ensemble. On découpe donc le contenu en
   runs [pictogramme][texte] pour centrer chaque run sur sa propre boîte d'encre. */
const SPEC_SYM_CHARS = new Set([...SPEC_SYMBOL_CHARS.values()]);
/* Chevrons « < » et « > » : dans osifont ils sont tracés à ~60 % de la hauteur
   des chiffres et paraissent minuscules à côté d'eux (0,05><). Ils sont donc
   composés dans une police de texte classique, à la même taille, et centrés sur
   leur boîte d'encre comme les autres runs. */
const SPEC_CHEVRON_CHARS = new Set(['<', '>']);
const SPEC_CHEVRON_FONT = "'Liberation Sans', Arial, sans-serif";
function specRunFamily(run) { return run && run.chevron ? SPEC_CHEVRON_FONT : ISO_FONT; }
function specCellRuns(base) {
  const parts = []; let cur = '', kind = null;
  const classOf = c => SPEC_SYM_CHARS.has(c) ? 'sym' : SPEC_CHEVRON_CHARS.has(c) ? 'chevron' : 'text';
  for (const c of String(base || '')) {
    const k = classOf(c);
    if (kind === null || k === kind) cur += c;
    else { parts.push({ t: cur, sym: kind === 'sym', chevron: kind === 'chevron' }); cur = c; }
    kind = k;
  }
  if (cur) parts.push({ t: cur, sym: kind === 'sym', chevron: kind === 'chevron' });
  return parts;
}
function specFrameSVG(spec) {
  const lay = specFrameLayout(spec), m = { fontPx: lay.fontPx }, line = '#17191d';
  let s = `<rect x="${r1(spec.x)}" y="${r1(spec.y)}" width="${r1(lay.w)}" height="${r1(lay.h)}" fill="#fff" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
  let x = spec.x;
  lay.cells.forEach((cell, i) => {
    if (i) s += `<line x1="${r1(x)}" y1="${r1(spec.y)}" x2="${r1(x)}" y2="${r1(spec.y + lay.h)}" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
    let cx = x + (cell.w - (cell.contentW || 0)) / 2;
    const cy = spec.y + lay.h / 2;
    if (cell.base) {
      let bx = cx;
      for (const run of specCellRuns(cell.base)) {
        const family = specRunFamily(run);
        const w = richTextWidth(run.t, m.fontPx, family);
        s += richTextSVG(run.t, bx, inkBaseline(run.t, m.fontPx, family, cy), m.fontPx, '', line, false, { anchor: 'start', family });
        bx += w;
      }
    }
    cx += cell.baseW || 0;
    /* Indicateur encerclé : le cercle est tracé par le cadre (diamètre = h,
       même trait que le reste) et la lettre est rendue nue, centrée dessus.
       Rendre directement Ⓜ/Ⓛ/… superposerait le cercle du glyphe au nôtre. */
    for (const mod of cell.mods || []) {
      const mid = cx + cell.modW / 2, radius = lay.letter * 0.5, mfs = lay.fontPx * 0.70;
      s += `<circle cx="${r1(mid)}" cy="${r1(cy)}" r="${r1(radius)}" fill="none" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>` +
        `<text x="${r1(mid)}" y="${r1(inkBaseline(mod, mfs, ISO_FONT, cy))}" text-anchor="middle" font-family="${ISO_FONT}" font-size="${r1(mfs)}" fill="${line}">${esc(mod)}</text>`;
      cx += cell.modW;
    }
    x += cell.w;
  });
  return s;
}
function specTargetCenter(t) { return isoTargetCenter(t); }
function specDefaultElbow(spec, target) {
  const lay = specFrameLayout(spec), c = specTargetCenter(target);
  if (specTextOnly(spec)) {
    const box = specAnnotationBox(spec);
    if (box) return { x: box.x + box.w / 2, y: c ? c.y : box.y + box.h };
  }
  return { x: spec.x + lay.w / 2, y: c ? c.y : spec.y + lay.h };
}
function specTargetElbow(spec, target) {
  const de = specDefaultElbow(spec, target);
  return { x: Number.isFinite(target.elbowX) ? target.elbowX : de.x, y: Number.isFinite(target.elbowY) ? target.elbowY : de.y };
}
/* Ancre du rappel sur le cadre : le dernier segment arrive perpendiculairement
   à l'arête — vertical quand le coude est au-dessous (ou au-dessus), horizontal
   quand il est sur le côté. */
function specFrameAnchor(spec, lay, elbow) {
  const x0 = spec.x, y0 = spec.y, x1 = spec.x + lay.w, y1 = spec.y + lay.h;
  const ex = Number.isFinite(elbow?.x) ? elbow.x : (x0 + x1) / 2;
  const ey = Number.isFinite(elbow?.y) ? elbow.y : y1;
  if (ey > y1 || ey < y0) return { x: clampN(ex, x0, x1), y: ey > y1 ? y1 : y0 };
  return { x: ex < (x0 + x1) / 2 ? x0 : x1, y: clampN(ey, y0, y1) };
}
/* Lien d'un cadre vers une cible : rappel à deux segments + extrémité. */
function specTargetSVG(spec, target) {
  const shape = isoTargetShape(target);
  if (!shape) return '';
  const lay = specFrameLayout(spec), m = isoMetrics(), line = '#17191d';
  const elbow = specTargetElbow(spec, target);
  const tip = specTip(target);
  const targetPt = isoTargetBoundary(target, elbow) || shape.center;
  const anchor = (specTextOnly(spec) && specAnnotationAnchor(spec, elbow)) || specFrameAnchor(spec, lay, elbow);
  let s = `<path d="M${r1(targetPt.x)} ${r1(targetPt.y)} L${r1(elbow.x)} ${r1(elbow.y)} L${r1(anchor.x)} ${r1(anchor.y)}" fill="none" stroke="${line}" stroke-width="${ISO_STYLE.strokeLeader}"/>`;
  s += isoCornerMarkSVG(target.cornerMark, elbow.x, elbow.y);
  if (tip === 'arrow') s += `<polygon points="${isoTipArrow(targetPt.x, targetPt.y, elbow.x, elbow.y, ISO_STYLE.tipArrowLenFactor * m.letter, ISO_STYLE.tipArrowWidthFactor * m.letter)}" fill="${line}"/>`;
  else if (tip === 'triangle') s += `<polygon points="${isoTipTriangle(targetPt.x, targetPt.y, elbow.x, elbow.y, ISO_STYLE.tipTriangleFactor * m.letter)}" fill="${line}"/>`;
  return s;
}
function specAnnotationText(spec) {
  const a = spec.annotation || {}; if (!a.enabled) return '';
  const repeat = Math.max(1, Math.floor(Number(a.repeat) || 1));
  const base = `${repeat > 1 ? `${repeat}x ` : ''}${a.diameter || ''}${a.value || ''}`;
  if (a.toleranceMode === 'symmetric' && a.toleranceUpper) return `${base}±${a.toleranceUpper}`;
  if (a.toleranceMode === 'asymmetric') return `${base}+${a.toleranceUpper || ''}-${a.toleranceLower || ''}`;
  if (a.toleranceMode === 'class') return `${base}${a.toleranceClass || ''}`;
  return base;
}
/* Mise en page de l'indication adjacente : texte de la cote, cartouche du
   modificateur de taille, puis badges (Ⓔ et lettres encadrées) à la suite. */
function specAnnotationLayout(spec) {
  const a = spec.annotation || {}; if (!a.enabled) return null;
  const repeat = Math.max(1, Math.floor(Number(a.repeat) || 1));
  const base = `${repeat > 1 ? `${repeat}x ` : ''}${a.diameter || ''}${a.value || ''}`;
  const upper = String(a.toleranceUpper || ''), lower = String(a.toleranceLower || '');
  const suffix = a.toleranceMode === 'symmetric' && upper ? `±${upper}` : a.toleranceMode === 'class' ? String(a.toleranceClass || '') : '';
  const textWidth = richTextWidth(base + suffix + upper + lower, 12);
  const modifier = SPEC_SIZE_MODIFIERS.some(([id]) => id && id === a.sizeModifier) ? a.sizeModifier : '';
  const modW = modifier ? Math.max(24, textW(modifier, '10px Arial, sans-serif') + 10) : 0;
  let cursor = textWidth + (modifier ? 5 + modW : 0);
  const badges = specBadges(spec).map(badge => {
    cursor += SPEC_BADGE.gap;
    const w = specBadgeWidth(badge);
    const placed = { badge, x: cursor, w };
    cursor += w;
    return placed;
  });
  return { base, upper, lower, suffix, textWidth, modifier, modW, badges, w: cursor };
}
function specAnnotationWidth(spec) {
  const lay = specAnnotationLayout(spec);
  return lay ? lay.w : 0;
}
/* Boîte de l'indication adjacente, soulignement compris : sert d'ancrage aux
   liens quand le cadre est masqué (texte seul). */
function specAnnotationBox(spec) {
  const lay = specAnnotationLayout(spec); if (!lay) return null;
  return { x: spec.x + 1, y: spec.y - 15, w: Math.max(1, lay.w), h: 15.5 };
}
function specAnnotationAnchor(spec, from) {
  const box = specAnnotationBox(spec); if (!box) return null;
  const x = clampN(Number.isFinite(from?.x) ? from.x : box.x + box.w / 2, box.x, box.x + box.w);
  return { x, y: box.y + box.h };
}
function specAnnotationSVG(spec) {
  const a = spec.annotation || {}, lay = specAnnotationLayout(spec); if (!lay) return '';
  const baseX = spec.x + 1, baselineY = spec.y - 4;
  const annOpts = { anchor: 'start', family: 'Arial, sans-serif' }, annColor = '#17191d';
  let main = lay.base, tol = '';
  if (a.toleranceMode === 'symmetric' && lay.upper) main += `±${lay.upper}`;
  else if (a.toleranceMode === 'class' && a.toleranceClass) main += a.toleranceClass;
  let out = richTextSVG(main, baseX, baselineY, 12, `data-width="${r1(lay.textWidth)}"`, annColor, false, annOpts);
  if (a.toleranceMode === 'asymmetric' && (lay.upper || lay.lower)) {
    const toleranceX = r1(baseX + richTextWidth(lay.base, 12));
    out += richTextSVG('+' + lay.upper, toleranceX, r1(baselineY - 4), 8, '', annColor, false, { anchor: 'start', family: 'Arial, sans-serif' }) +
      richTextSVG('−' + lay.lower, toleranceX, r1(baselineY + 2), 8, '', annColor, false, { anchor: 'start', family: 'Arial, sans-serif' });
  }
  if (lay.modifier) {
    const x = baseX + lay.w - lay.badges.reduce((sum, b) => sum + b.w + SPEC_BADGE.gap, 0) - lay.modW;
    const y = baselineY - 11, w = lay.modW;
    out += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="14" rx="7" fill="#fff" stroke="#17191d" stroke-width="1"/>` +
      `<text x="${r1(x + w / 2)}" y="${r1(y + 10.5)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#17191d">${esc(lay.modifier)}</text>`;
  }
  /* Badges : Ⓔ (un clic) et lettres libres — cercle pour une lettre, oblong au-delà. */
  for (const { badge, x, w } of lay.badges) {
    const bx = baseX + x, cy = baselineY - 4, h = SPEC_BADGE.height, label = specBadgeLabel(badge);
    if (specBadgeIsRound(badge)) {
      out += `<circle cx="${r1(bx + w / 2)}" cy="${r1(cy)}" r="${r1(w / 2)}" fill="#fff" stroke="#17191d" stroke-width="1"/>` +
        `<text x="${r1(bx + w / 2)}" y="${r1(cy + 3.5)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${SPEC_BADGE.font}" fill="#17191d">${esc(label)}</text>`;
    } else {
      out += `<rect x="${r1(bx)}" y="${r1(cy - h / 2)}" width="${r1(w)}" height="${h}" rx="${r1(h / 2)}" fill="#fff" stroke="#17191d" stroke-width="1"/>` +
        `<text x="${r1(bx + w / 2)}" y="${r1(cy + 3.5)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${SPEC_BADGE.font}" fill="#17191d">${esc(label)}</text>`;
    }
  }
  /* Texte seul : le texte entier est souligné, c'est de là que partent les liens. */
  if (a.textOnly) out += `<path d="M${r1(spec.x + 1)} ${r1(spec.y + 0.5)}H${r1(spec.x + 1 + lay.w)}" fill="none" stroke="#17191d" stroke-width="1"/>`;
  return out;
}
const SPEC_COMPLEMENT_SYMBOLS = [
  ['sym', '\u232F', 'Symétrie'], ['para', '\u2225', 'Parallélisme'],
  ['perpen', '\u27C2', 'Perpendicularité'], ['angle', '\u2220', 'Inclinaison']
];
const SPEC_COMPLEMENT_CHARS = new Map(SPEC_COMPLEMENT_SYMBOLS.map(([id, ch]) => [id, ch]));
function specComplementaryCellSVG(spec, id, x) {
  const a = spec.annotation || {}, data = a.complementaryData?.[id] || {};
  const m = isoMetrics(), h = ISO_STYLE.frameHFactor * m.letter;
  const symbol = SPEC_COMPLEMENT_CHARS.get(data.sym) || SPEC_COMPLEMENT_CHARS.get('sym');
  const text = String(data.text || ''), pad = ISO_STYLE.framePadFactor * m.letter;
  const symW = Math.max(ISO_STYLE.frameWFactor * m.letter, textW(symbol, m.font) + 2 * pad);
  const textWpx = text ? richTextWidth(text, m.fontPx, ISO_FONT) + 2 * pad : ISO_STYLE.frameWFactor * m.letter;
  const w = symW + textWpx, y = spec.y, line = '#17191d';
  let out = `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="#fff" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/><line x1="${r1(x + symW)}" y1="${r1(y)}" x2="${r1(x + symW)}" y2="${r1(y + h)}" stroke="${line}" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
  out += `<text x="${r1(x + symW / 2)}" y="${r1(inkBaseline(symbol, m.fontPx, ISO_FONT, y + h / 2))}" text-anchor="middle" ${isoTextAttrs(m, false)} fill="${line}">${esc(symbol)}</text>`;
  if (text) out += richTextSVG(text, x + symW + textWpx / 2, inkBaseline(text, m.fontPx, ISO_FONT, y + h / 2), m.fontPx, '', line, false, { family: ISO_FONT });
  return { svg: out, w };
}
function specSupplementarySVG(spec) {
  const ids = spec.annotation?.supplementary || [];
  if (!ids.length) return '';
  const lay = specFrameLayout(spec), h = isoMetrics().letter, gapW = h * 0.72, cy = spec.y + lay.h / 2;
  let x = spec.x + lay.w, out = '';
  const marker = (kind, atX, pointRight = false) => {
    const size = gapW * 0.82, left = atX, right = atX + gapW;
    if (kind === 'intersection' || kind === 'orientation') {
      const top = spec.y, bottom = spec.y + lay.h;
      const points = pointRight
        ? `${r1(left)},${r1(top)} ${r1(right)},${r1(cy)} ${r1(left)},${r1(bottom)}`
        : `${r1(right)},${r1(top)} ${r1(left)},${r1(cy)} ${r1(right)},${r1(bottom)}`;
      return `<polygon points="${points}" fill="#fff" stroke="#17191d" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
    }
    if (kind === 'direction') return `<path d="M${r1(right)} ${r1(cy)}H${r1(left)} M${r1(left)} ${r1(cy)}l${r1(size*0.42)} ${r1(-size*0.35)} M${r1(left)} ${r1(cy)}l${r1(size*0.42)} ${r1(size*0.35)}" fill="none" stroke="#17191d" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
    const r = size / 2;
    return `<circle cx="${r1((left+right)/2)}" cy="${r1(cy)}" r="${r1(r)}" fill="#fff" stroke="#17191d" stroke-width="${ISO_STYLE.strokeFrame}"/>`;
  };
  for (const id of ids) {
    if (!SPEC_COMPLEMENTARY_INDICATORS.some(([known]) => known === id)) continue;
    out += marker(id, x); x += gapW;
    const cell = specComplementaryCellSVG(spec, id, x); out += cell.svg; x += cell.w;
    if (id === 'orientation') { out += marker(id, x, true); x += gapW; }
  }
  return out;
}
function specSupplementaryWidth(spec) {
  const gapW = isoMetrics().letter * 0.72;
  return (spec.annotation?.supplementary || []).reduce((width, id) => {
    if (!SPEC_COMPLEMENTARY_INDICATORS.some(([known]) => known === id)) return width;
    const cell = specComplementaryCellSVG(spec, id, 0);
    return width + gapW + cell.w + (id === 'orientation' ? gapW : 0);
  }, 0);
}
function specSVG(spec) {
  const textOnly = specTextOnly(spec);
  const leaders = (spec.targets || []).map(t => specTargetSVG(spec, t)).join('');
  const body = `${leaders}${textOnly ? '' : specFrameSVG(spec)}${specAnnotationSVG(spec)}${textOnly ? '' : specSupplementarySVG(spec)}`;
  return `<g data-id="${spec.id}" data-kind="isoSpec" style="cursor:move"><title>Cadre de tolérance — glisser pour déplacer, double-clic pour modifier</title>${body}</g>`;
}
/* Une spécification peut être libre ou liée aux composants d'une seule pièce. */
function createSpec(targetIds) {
  const targets = [...new Set(targetIds)].map(isoComponentFromId).filter(Boolean);
  const ownerPieceId = targets.length ? isoTargetOwner(targets[0]) : null;
  if (targets.length && (!ownerPieceId || targets.some(target => isoTargetOwner(target) !== ownerPieceId))) return null;
  const centers = targets.map(isoTargetCenter).filter(Boolean);
  if (targets.length && !centers.length) return null;
  const center = viewCenter();
  const x0 = centers.length ? Math.min(...centers.map(point => point.x)) + 110 : center[0];
  const y0 = centers.length ? Math.min(...centers.map(point => point.y)) - 70 : center[1];
  checkpoint();
  const spec = {
    id: uid(), ownerPieceId, x: x0, y: y0,
    cells: [{ sym: 'position', text: '', mods: [] }, { sym: '', text: '0,05', mods: [] }],
    annotation: { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {}, badges: [], textOnly: false },
    targets: targets.map(target => ({ ...target, tip: 'arrow' }))
  };
  spec.targets.forEach(target => {
    const elbow = specDefaultElbow(spec, target);
    target.elbowX = elbow.x; target.elbowY = elbow.y;
  });
  if (!S().isoSpecs) S().isoSpecs = [];
  S().isoSpecs.push(spec);
  return spec;
}
/* ===== Éditeur des cadres de tolérance (panneau de droite et fenêtre) ===== */
function specPreviewHTML(spec) {
  const lay = specFrameLayout(spec), textOnly = specTextOnly(spec);
  const supplementary = textOnly ? '' : specSupplementarySVG(spec);
  const extra = textOnly ? 0 : specSupplementaryWidth(spec);
  const width = Math.max(lay.w + extra, specAnnotationWidth(spec) + 1);
  return `<div class="spec-preview"><svg viewBox="${r1(spec.x - 8)} ${r1(spec.y - 24)} ${r1(width + 16)} ${r1(lay.h + 32)}">${textOnly ? '' : specFrameSVG(spec)}${specAnnotationSVG(spec)}${supplementary}</svg></div>`;
}
const SPEC_COMPLEMENTARY_INDICATORS = [
  ['intersection', 'Indicateur de plan d’intersection'],
  ['orientation', 'Indicateur de plan d’orientation'],
  ['direction', 'Indicateur d’élément de direction'],
  ['collection', 'Indicateur de plan de collection']
];
function specComplementaryHTML(spec) {
  const selected = new Set(spec.annotation?.supplementary || []);
  const buttons = SPEC_COMPLEMENTARY_INDICATORS.map(([id, label]) =>
    `<button type="button" data-spec-complementary="${id}" class="${selected.has(id) ? 'active' : ''}">${esc(label)}</button>`).join('');
  const fields = SPEC_COMPLEMENTARY_INDICATORS.filter(([id]) => selected.has(id)).map(([id, label]) => {
    const data = spec.annotation?.complementaryData?.[id] || {};
    return `<div class="spec-comp-field"><b>${esc(label)}</b><div class="spec-cell-row">
      <select data-spec-comp="${id}" data-f="sym" aria-label="Symbole">${SPEC_COMPLEMENT_SYMBOLS.map(([sym, ch, name]) => `<option value="${sym}" ${(data.sym || 'sym') === sym ? 'selected' : ''}>${ch} ${esc(name)}</option>`).join('')}</select>
      <input type="text" data-spec-comp="${id}" data-f="text" value="${esc(data.text || '')}" placeholder="texte" aria-label="Texte">
    </div></div>`;
  }).join('');
  return `<div class="spec-complementary">${buttons}</div>${fields ? `<div class="spec-complement-fields">${fields}</div>` : ''}`;
}
function specTargetLabel(t) {
  if (t.targetKind === 'piece') { const p = P(t.targetId); return p ? `${p.name} (${p.num})` : 'pièce supprimée'; }
  if (t.targetKind === 'surface') { const s = SF(t.targetId); return s ? sname(s) : 'cible supprimée'; }
  const g = G(t.targetId); return g ? (g.name || 'Référence') : 'cible supprimée';
}
function specBadgesEditorHTML(spec) {
  const ann = spec.annotation || {}, list = ann.badges || [];
  const rows = list.map((badge, i) => `
      <div class="spec-badge-row">
        <button type="button" data-spec-badge-act="left" data-i="${i}" title="Déplacer à gauche"${i ? '' : ' disabled'}>◀</button>
        ${badge.kind === 'E'
          ? '<span class="spec-badge-chip" title="E encerclé (principe d’enveloppe)">E</span>'
          : `<input type="text" data-spec-badge="${i}" value="${esc(badge.text || '')}" placeholder="…" maxlength="8" aria-label="Lettres encadrées">`}
        <button type="button" data-spec-badge-act="right" data-i="${i}" title="Déplacer à droite"${i < list.length - 1 ? '' : ' disabled'}>▶</button>
        <button type="button" data-spec-badge-act="del" data-i="${i}" class="danger" title="Supprimer">✕</button>
      </div>`).join('');
  return `
    <div class="spec-badges">
      ${rows}
      <span class="spec-badge-new">
        <button type="button" data-spec-badge-new="E" title="Ajouter le symbole (E) en un clic">Ⓔ E</button>
        <input type="text" data-spec-badge-input placeholder="lettres" maxlength="8" aria-label="Lettres à encadrer">
        <button type="button" data-spec-badge-new="text" title="Ajouter ces lettres dans un cercle ou un oblong">＋</button>
      </span>
    </div>`;
}
function specEditorHTML(spec) {
  const cells = (spec.cells || []).map((c, i) => `
    <div class="spec-cell">
      <div class="spec-cell-row">
        <select data-spec-cell="${i}" data-f="sym" title="Symbole de caractéristique">
          <option value="" ${c.sym ? '' : 'selected'}>— sans symbole —</option>
          ${SPEC_SYMBOLS.map(([id, ch, lab]) => `<option value="${id}" ${c.sym === id ? 'selected' : ''}>${ch} ${esc(lab)}</option>`).join('')}
        </select>
        <input type="text" data-spec-cell="${i}" data-f="text" value="${esc(c.text || '')}" placeholder="indication" title="Texte : valeur, référence, mesure…">
      </div>
      <div class="spec-mods">
        ${SPEC_MODIFIERS.map(([id, ch, lab]) => `<button type="button" data-spec-mod="${i}" data-mod="${id}" aria-pressed="${(c.mods || []).includes(id)}" aria-label="${esc(lab)}" class="${(c.mods || []).includes(id) ? 'active' : ''}" title="${esc(lab)}"><span class="spec-mod-circle">${esc(id)}</span></button>`).join('')}
        <span class="spec-cell-acts">
          <button type="button" data-spec-cell-act="left" data-i="${i}" title="Déplacer la section à gauche"${i ? '' : ' disabled'}>◀</button>
          <button type="button" data-spec-cell-act="right" data-i="${i}" title="Déplacer la section à droite"${i < spec.cells.length - 1 ? '' : ' disabled'}>▶</button>
          <button type="button" data-spec-cell-act="del" data-i="${i}" class="danger" title="Supprimer la section">✕</button>
        </span>
      </div>
    </div>`).join('');
  const targets = (spec.targets || []).map((t, i) => `
    <div class="spec-target">
      <button data-goto="${t.targetId}" title="Aller au composant lié">${esc(specTargetLabel(t))}</button>
      <select data-spec-tip="${i}" title="Extrémité du lien vers ce composant">${SPEC_TIPS.map(([id, lab]) => `<option value="${id}" ${specTip(t) === id ? 'selected' : ''}>${esc(lab)}</option>`).join('')}</select>
    </div><div class="corner-mark-buttons" aria-label="Marqueur au coude">
      ${[['','Aucun'],['circle','○'],['concentric','◎']].map(([value,label]) => `<button type="button" data-spec-corner="${i}" data-value="${value}" title="${value === '' ? 'Aucun marqueur' : value === 'circle' ? 'Cercle autour du coude' : 'Deux cercles concentriques'}" class="${(t.cornerMark || '') === value ? 'active' : ''}">${label}</button>`).join('')}
    </div>`).join('');
  const ann = spec.annotation || { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {} };
  const toleranceMode = ann.toleranceMode || 'none';
  const textOnly = !!ann.textOnly;
  const annotationEditor = `
    <h4 class="spec-head-row">Spécification adjacente
      <label class="spec-toggle" title="Afficher ou masquer la cote au-dessus du cadre"><input type="checkbox" data-spec-ann="enabled" ${ann.enabled ? 'checked' : ''}> Afficher</label>
    </h4>
    <div class="spec-ann-fields">
      <label>Répétitions <input type="number" min="1" step="1" data-spec-ann="repeat" value="${Math.max(1, Number(ann.repeat) || 1)}"></label>
      <label>Diamètre <select data-spec-ann="diameter" aria-label="Symbole de diamètre">${[['','Aucun'],['Ø','Ø']].map(([v,l])=>`<option value="${esc(v)}" ${ann.diameter===v?'selected':''}>${l}</option>`).join('')}</select></label>
      <label>Texte <input type="text" data-spec-ann="value" value="${esc(ann.value || '')}" placeholder="ex. 5" aria-label="Texte de spécification"></label>
      <label>Modificateur <select data-spec-ann="sizeModifier" aria-label="Modificateur de taille">${SPEC_SIZE_MODIFIERS.map(([id, label]) => `<option value="${id}" ${(ann.sizeModifier || '') === id ? 'selected' : ''}>${id ? id + ' — ' : ''}${esc(label)}</option>`).join('')}</select></label>
      <label>Tolérance <select data-spec-ann="toleranceMode" aria-label="Type de tolérance">${[['none','Aucune'],['symmetric','± même valeur'],['asymmetric','+ / − différentes'],['class','Classe (ex. E6)']].map(([v,l])=>`<option value="${v}" ${toleranceMode===v?'selected':''}>${l}</option>`).join('')}</select></label>
      ${toleranceMode === 'symmetric' ? `<label>± <input type="text" data-spec-ann="toleranceUpper" value="${esc(ann.toleranceUpper || '')}" placeholder="0,1"></label>` : ''}
      ${toleranceMode === 'asymmetric' ? `<label>Exposant (+) <input type="text" data-spec-ann="toleranceUpper" value="${esc(ann.toleranceUpper || '')}" placeholder="0,1"></label><label>Indice (−) <input type="text" data-spec-ann="toleranceLower" value="${esc(ann.toleranceLower || '')}" placeholder="0,0"></label>` : ''}
      ${toleranceMode === 'class' ? `<label>Classe <input type="text" data-spec-ann="toleranceClass" value="${esc(ann.toleranceClass || '')}" placeholder="E6"></label>` : ''}
    </div>
    ${specBadgesEditorHTML(spec)}`;
  return `
    ${specPreviewHTML(spec)}
    ${annotationEditor}
    <h4 class="spec-head-row">Sections du cadre
      <button type="button" class="spec-toggle spec-eye${textOnly ? ' active' : ''}" data-spec-textonly aria-pressed="${textOnly}" title="Masquer le cadre et les indications : le texte reste, souligné, et les liens partent du soulignement">👁 ${textOnly ? 'Afficher le cadre' : 'Cacher le cadre'}</button>
    </h4>
    ${cells}
    <div class="btns"><button type="button" data-spec-cell-act="add">＋ Section</button></div>
    <h4>Indications complémentaires</h4>
    ${specComplementaryHTML(spec)}
    <h4>Composants liés</h4>
    ${targets || '<div class="muted">Aucun composant lié</div>'}
    <div class="btns"><button type="button" data-spec-addlink class="primary">✎ Ajouter / retirer des composants…</button></div>`;
}
function wireSpecEditor(root, spec, redraw) {
  const structural = fn => { checkpoint(); fn(); changed(); if (redraw) redraw(); };
  const redrawPreview = () => {
    const wrap = $('.spec-preview', root); if (!wrap) return;
    wrap.innerHTML = specPreviewHTML(spec).replace(/^<div class="spec-preview">/, '').replace(/<\/div>$/, '');
  };
  $$('[data-spec-cell][data-f="text"]', root).forEach(inp => {
    let cp = false;
    inp.addEventListener('focus', () => cp = false);
    inp.addEventListener('input', () => {
      if (!cp) { checkpoint(); cp = true; }
      const c = spec.cells[+inp.dataset.specCell]; if (!c) return;
      c.text = inp.value;
      render(); autosave(); redrawPreview();
    });
  });
  $$('[data-spec-cell][data-f="sym"]', root).forEach(selInp => selInp.addEventListener('change', () => structural(() => {
    const c = spec.cells[+selInp.dataset.specCell]; if (c) c.sym = selInp.value;
  })));
  $$('[data-spec-tip]', root).forEach(selInp => selInp.addEventListener('change', () => structural(() => {
    const t = spec.targets[+selInp.dataset.specTip]; if (t) t.tip = selInp.value;
  })));
  $$('[data-spec-corner]', root).forEach(btn => btn.addEventListener('click', () => structural(() => {
    const t = spec.targets[+btn.dataset.specCorner]; if (t) t.cornerMark = btn.dataset.value;
  })));
  $$('[data-spec-ann]', root).forEach(inp => {
    let cp = false;
    inp.addEventListener('focus', () => cp = false);
    const update = () => {
      if (!cp) { checkpoint(); cp = true; }
      spec.annotation = spec.annotation || { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {} };
      const key = inp.dataset.specAnn;
      spec.annotation[key] = inp.type === 'checkbox' ? inp.checked : key === 'repeat' ? Math.max(1, Math.floor(Number(inp.value) || 1)) : inp.value;
      if (key === 'repeat') inp.value = spec.annotation.repeat;
      if (key === 'toleranceMode' || key === 'sizeModifier') { changed(); if (redraw) redraw(); return; }
      render(); autosave(); redrawPreview();
    };
    inp.addEventListener(inp.type === 'checkbox' || inp.tagName === 'SELECT' ? 'change' : 'input', update);
  });
  $$('[data-spec-comp]', root).forEach(inp => {
    let cp = false;
    inp.addEventListener('focus', () => cp = false);
    const update = () => {
      if (!cp) { checkpoint(); cp = true; }
      spec.annotation = spec.annotation || { enabled: false, supplementary: [], complementaryData: {} };
      spec.annotation.complementaryData = spec.annotation.complementaryData || {};
      const data = spec.annotation.complementaryData[inp.dataset.specComp] || (spec.annotation.complementaryData[inp.dataset.specComp] = { sym: 'sym', text: '' });
      data[inp.dataset.f] = inp.value;
      render(); autosave(); redrawPreview();
    };
    inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', update);
  });
  $$('[data-spec-complementary]', root).forEach(btn => btn.addEventListener('click', () => structural(() => {
    spec.annotation = spec.annotation || { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {} };
    spec.annotation.supplementary = spec.annotation.supplementary || [];
    const id = btn.dataset.specComplementary, index = spec.annotation.supplementary.indexOf(id);
    if (index >= 0) spec.annotation.supplementary.splice(index, 1);
    else {
      spec.annotation.supplementary.push(id);
      spec.annotation.complementaryData = spec.annotation.complementaryData || {};
      spec.annotation.complementaryData[id] = spec.annotation.complementaryData[id] || { sym: 'sym', text: '' };
    }
  })));
  const badgeInit = () => {
    spec.annotation = spec.annotation || { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {}, badges: [], textOnly: false };
    spec.annotation.badges = spec.annotation.badges || [];
    return spec.annotation.badges;
  };
  $$('[data-spec-badge-new]', root).forEach(btn => btn.addEventListener('click', () => {
    if (btn.dataset.specBadgeNew === 'E') {
      if ((spec.annotation?.badges || []).some(b => b.kind === 'E')) { toast('Le (E) est déjà présent.'); return; }
      structural(() => badgeInit().push({ id: uid(), kind: 'E' }));
      return;
    }
    const input = $('[data-spec-badge-input]', root), text = (input?.value || '').trim();
    if (!text) { toast('Saisissez les lettres à encadrer (ex. SX).'); input?.focus(); return; }
    structural(() => badgeInit().push({ id: uid(), kind: 'text', text }));
  }));
  $$('[data-spec-badge]', root).forEach(inp => {
    let cp = false;
    inp.addEventListener('focus', () => cp = false);
    inp.addEventListener('input', () => {
      if (!cp) { checkpoint(); cp = true; }
      const badge = (spec.annotation?.badges || [])[+inp.dataset.specBadge]; if (!badge) return;
      badge.text = inp.value;
      render(); autosave(); redrawPreview();
    });
  });
  $$('[data-spec-badge-act]', root).forEach(btn => btn.addEventListener('click', () => {
    const act = btn.dataset.specBadgeAct, i = +btn.dataset.i;
    structural(() => {
      const list = badgeInit(); if (!list[i]) return;
      if (act === 'del') list.splice(i, 1);
      else if (act === 'left' && i > 0) list.splice(i - 1, 0, list.splice(i, 1)[0]);
      else if (act === 'right' && i < list.length - 1) list.splice(i + 1, 0, list.splice(i, 1)[0]);
    });
  }));
  $$('[data-spec-textonly]', root).forEach(btn => btn.addEventListener('click', () => structural(() => {
    spec.annotation = spec.annotation || { enabled: false, repeat: 1, diameter: '', value: '', toleranceMode: 'none', toleranceUpper: '', toleranceLower: '', toleranceClass: '', supplementary: [], complementaryData: {}, badges: [], textOnly: false };
    spec.annotation.textOnly = !spec.annotation.textOnly;
  })));
  $$('[data-spec-mod]', root).forEach(btn => btn.addEventListener('click', () => structural(() => {
    const c = spec.cells[+btn.dataset.specMod]; if (!c) return;
    c.mods = c.mods || [];
    const i = c.mods.indexOf(btn.dataset.mod);
    if (i >= 0) c.mods.splice(i, 1); else c.mods.push(btn.dataset.mod);
  })));
  $$('[data-spec-cell-act]', root).forEach(btn => btn.addEventListener('click', () => {
    const a = btn.dataset.specCellAct, i = +btn.dataset.i;
    structural(() => {
      if (a === 'add') spec.cells.push({ sym: '', text: '', mods: [] });
      else if (a === 'del') spec.cells.splice(i, 1);
      else if (a === 'left' && i > 0) { const c = spec.cells.splice(i, 1)[0]; spec.cells.splice(i - 1, 0, c); }
      else if (a === 'right' && i < spec.cells.length - 1) { const c = spec.cells.splice(i, 1)[0]; spec.cells.splice(i + 1, 0, c); }
    });
  }));
  $$('[data-spec-target-act]', root).forEach(btn => btn.addEventListener('click', () => structural(() => {
    spec.targets.splice(+btn.dataset.i, 1);
  })));
  $$('[data-spec-addlink]', root).forEach(btn => btn.addEventListener('click', () => {
    closeModal(); setTool('spec'); editSpecId = spec.id; render(); updateTip();
  }));
}
