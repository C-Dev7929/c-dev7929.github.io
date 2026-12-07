/**
 * Pure 2D SVG Diagram Generator for OLL and PLL cases
 * Computes exact case state by applying inverse(alg) to a solved 3x3 cube.
 */
(function (global) {
  'use strict';

  const HEX = {
    U: '#facc15',
    D: '#f8fafc',
    F: '#22c55e',
    B: '#2563eb',
    R: '#ef4444',
    L: '#f97316',
  };

  function makeSolvedStickers() {
    const stickers = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const id = `${x},${y},${z}`;
          if (y === 1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [0, 1, 0], col: 'U' });
          if (y === -1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [0, -1, 0], col: 'D' });
          if (z === 1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [0, 0, 1], col: 'F' });
          if (z === -1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [0, 0, -1], col: 'B' });
          if (x === 1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [1, 0, 0], col: 'R' });
          if (x === -1) stickers.push({ id, home: [x, y, z], p: [x, y, z], n: [-1, 0, 0], col: 'L' });
        }
      }
    }
    return stickers;
  }

  function rotVec(v, axis, steps) {
    let [x, y, z] = v;
    const s = ((steps % 4) + 4) % 4;
    for (let i = 0; i < s; i++) {
      if (axis === 'x') [x, y, z] = [x, -z, y];
      else if (axis === 'y') [x, y, z] = [z, y, -x];
      else if (axis === 'z') [x, y, z] = [-y, x, z];
    }
    return [x, y, z];
  }

  const SPECS = {
    R: ['x', -1, p => p[0] === 1],
    L: ['x', 1, p => p[0] === -1],
    U: ['y', -1, p => p[1] === 1],
    D: ['y', 1, p => p[1] === -1],
    F: ['z', -1, p => p[2] === 1],
    B: ['z', 1, p => p[2] === -1],
    r: ['x', -1, p => p[0] >= 0],
    l: ['x', 1, p => p[0] <= 0],
    u: ['y', -1, p => p[1] >= 0],
    d: ['y', 1, p => p[1] <= 0],
    f: ['z', -1, p => p[2] >= 0],
    b: ['z', 1, p => p[2] <= 0],
    M: ['x', 1, p => p[0] === 0],
    E: ['y', 1, p => p[1] === 0],
    S: ['z', -1, p => p[2] === 0],
    x: ['x', -1, () => true],
    y: ['y', -1, () => true],
    z: ['z', -1, () => true],
  };

  function applyMovesToStickers(stickers, moves) {
    for (const move of moves) {
      const base = move[0];
      const mod = move.slice(1);
      const spec = SPECS[base];
      if (!spec) continue;
      const mult = (mod === "'" || mod === '3') ? -1 : (mod === '2' || mod === "2'") ? 2 : 1;
      const [axis, sign, flt] = spec;
      const steps = sign * mult;
      for (const s of stickers) {
        if (flt(s.p)) {
          s.p = rotVec(s.p, axis, steps);
          s.n = rotVec(s.n, axis, steps);
        }
      }
    }
  }

  function getCaseStickers(algStr) {
    const moves = global.RubikParser.parseAlgorithm(algStr);
    const inv = global.RubikParser.invertAlgorithm(moves);
    const stickers = makeSolvedStickers();
    applyMovesToStickers(stickers, inv);
    return stickers;
  }

  // Render OLL: Yellow on U and layer-3 side strips; non-yellow is dark slate
  function renderOLLSvg(algStr) {
    const stickers = getCaseStickers(algStr);
    // Find current U-center color (in case of x/z rotations)
    const uCenter = stickers.find(s => s.p[0] === 0 && s.p[1] === 1 && s.p[2] === 0 && s.n[1] === 1);
    const uCol = uCenter ? uCenter.col : 'U';

    const top = Array.from({ length: 3 }, () => Array(3).fill('#334155'));
    const back = Array(3).fill('#334155');
    const front = Array(3).fill('#334155');
    const left = Array(3).fill('#334155');
    const right = Array(3).fill('#334155');

    for (const s of stickers) {
      const [x, y, z] = s.p;
      const [nx, ny, nz] = s.n;
      if (y !== 1) continue;
      const fill = s.col === uCol ? '#facc15' : '#334155';
      const col = x + 1;
      const row = z + 1;
      if (ny === 1) top[row][col] = fill;
      else if (nz === -1 && z === -1) back[col] = fill;
      else if (nz === 1 && z === 1) front[col] = fill;
      else if (nx === -1 && x === -1) left[row] = fill;
      else if (nx === 1 && x === 1) right[row] = fill;
    }

    return buildTopGridSvg({ top, back, front, left, right }, '');
  }

  let svgUid = 0;

  // Render PLL: Full colors on U + 4 side strips + permutation arrows
  function renderPLLSvg(algStr) {
    const uid = ++svgUid;
    const stickers = getCaseStickers(algStr);

    const top = Array.from({ length: 3 }, () => Array(3).fill('#facc15'));
    const back = Array(3).fill('#334155');
    const front = Array(3).fill('#334155');
    const left = Array(3).fill('#334155');
    const right = Array(3).fill('#334155');

    // Also track U-face cubie movements: current pos (x,z) -> home pos (hx,hz)
    const arrows = [];
    const seenPairs = new Set();

    // Map cubie at (x, 1, z) to its home (hx, hz)
    const posToHome = new Map();
    for (const s of stickers) {
      const [x, y, z] = s.p;
      const [nx, ny, nz] = s.n;
      if (y !== 1) continue;
      const hex = HEX[s.col] || '#334155';
      const col = x + 1;
      const row = z + 1;
      if (ny === 1) {
        top[row][col] = hex;
        posToHome.set(`${x},${z}`, [s.home[0], s.home[2]]);
      } else if (nz === -1 && z === -1) back[col] = hex;
      else if (nz === 1 && z === 1) front[col] = hex;
      else if (nx === -1 && x === -1) left[row] = hex;
      else if (nx === 1 && x === 1) right[row] = hex;
    }

    // Center coordinates of cell (x, z) in 88x88 viewBox:
    // Side strip = 7, gap = 2, cell = 20, gap = 2 => start = 10
    const cellCenter = (cx, cz) => [
      10 + (cx + 1) * 22 + 10,
      10 + (cz + 1) * 22 + 10,
    ];

    let arrowSvg = '';
    for (const [posKey, [hx, hz]] of posToHome.entries()) {
      const [px, pz] = posKey.split(',').map(Number);
      if (px === hx && pz === hz) continue;

      const pairKey = [posKey, `${hx},${hz}`].sort().join('|');
      const revHome = posToHome.get(`${hx},${hz}`);
      const isTwoCycle = revHome && revHome[0] === px && revHome[1] === pz;

      if (isTwoCycle && seenPairs.has(pairKey)) continue;
      seenPairs.add(pairKey);

      const [x1, y1] = cellCenter(px, pz);
      const [x2, y2] = cellCenter(hx, hz);

      // Shorten line slightly from endpoints so arrowheads sit cleanly inside cells
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const sx = x1 + ux * 5;
      const sy = y1 + uy * 5;
      const ex = x2 - ux * 6;
      const ey = y2 - uy * 6;

      const markerStart = isTwoCycle ? ` marker-start="url(#pllStart-${uid})"` : '';
      arrowSvg += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"${markerStart} marker-end="url(#pllEnd-${uid})" />`;
    }

    const defs = `
      <defs>
        <marker id="pllEnd-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
        </marker>
        <marker id="pllStart-${uid}" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M 10 1.5 L 2 5 L 10 8.5 z" fill="#0f172a" />
        </marker>
      </defs>
    `;

    return buildTopGridSvg({ top, back, front, left, right }, defs + arrowSvg);
  }

  function buildTopGridSvg({ top, back, front, left, right }, overlaySvg) {
    // 84x84 viewBox: side=7, gap=2, 3 cells of 20 with gap 2 => 7 + 2 + 20 + 2 + 20 + 2 + 20 + 2 + 7 = 82 (pad 1 -> 84)
    let rects = '';
    for (let c = 0; c < 3; c++) {
      const x = 10 + c * 22;
      rects += `<rect x="${x}" y="1" width="20" height="7" rx="1.5" fill="${back[c]}" />`;
      rects += `<rect x="${x}" y="76" width="20" height="7" rx="1.5" fill="${front[c]}" />`;
    }
    for (let r = 0; r < 3; r++) {
      const y = 10 + r * 22;
      rects += `<rect x="1" y="${y}" width="7" height="20" rx="1.5" fill="${left[r]}" />`;
      rects += `<rect x="76" y="${y}" width="7" height="20" rx="1.5" fill="${right[r]}" />`;
      for (let c = 0; c < 3; c++) {
        const x = 10 + c * 22;
        rects += `<rect x="${x}" y="${y}" width="20" height="20" rx="3" fill="${top[r][c]}" stroke="#0f172a" stroke-width="1" />`;
      }
    }

    return `<svg class="case-diagram-svg" viewBox="0 0 84 84" width="76" height="76" xmlns="http://www.w3.org/2000/svg">${rects}${overlaySvg}</svg>`;
  }

  // Render F2L: 3/4 isometric cube focused on the target slot (FR, FL, BR, BL)
  // Dims irrelevant Last Layer pieces so the target corner-edge pair stands out clearly
  function renderF2LSvg(algStr, slot = 'FR') {
    const stickers = getCaseStickers(algStr);
    const ySteps = slot === 'FL' ? 1 : slot === 'BL' ? 2 : slot === 'BR' ? 3 : 0;
    const tx = (slot === 'FR' || slot === 'BR') ? 1 : -1;
    const tz = (slot === 'FR' || slot === 'FL') ? 1 : -1;

    const uGrid = Array.from({ length: 3 }, () => Array(3).fill({ fill: '#334155', pair: false }));
    const fGrid = Array.from({ length: 3 }, () => Array(3).fill({ fill: '#334155', pair: false }));
    const rGrid = Array.from({ length: 3 }, () => Array(3).fill({ fill: '#334155', pair: false }));

    for (const s of stickers) {
      const p = rotVec(s.p, 'y', ySteps);
      const n = rotVec(s.n, 'y', ySteps);
      const [x, y, z] = p;
      const [nx, ny, nz] = n;
      const [hx, hy, hz] = s.home;

      const isTargetPair = (hx === tx && hz === tz && (hy === -1 || hy === 0));
      const isIrrelevantLL = (hy === 1 && (hx !== 0 || hz !== 0));
      const fill = isIrrelevantLL ? '#334155' : (HEX[s.col] || '#334155');
      const cell = { fill, pair: isTargetPair };

      if (y === 1 && ny === 1) {
        uGrid[1 - x][1 - z] = cell;
      } else if (z === 1 && nz === 1) {
        fGrid[1 - x][1 - y] = cell;
      } else if (x === 1 && nx === 1) {
        rGrid[1 - z][1 - y] = cell;
      }
    }

    const ox = 42, oy = 42;
    const ux = -10, uy = -6;
    const vx = 10, vy = -6;
    const dx = 0, dy = 11.5;

    const poly = (p1, p2, p3, p4, cell) => {
      const pts = [p1, p2, p3, p4].map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');
      const stroke = cell.pair ? '#ffffff' : '#0f172a';
      const sw = cell.pair ? '1.35' : '0.9';
      return `<polygon points="${pts}" fill="${cell.fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    };

    let polys = '';
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const p1 = [ox + i * ux + j * vx, oy + i * uy + j * vy];
        const p2 = [ox + (i + 1) * ux + j * vx, oy + (i + 1) * uy + j * vy];
        const p3 = [ox + (i + 1) * ux + (j + 1) * vx, oy + (i + 1) * uy + (j + 1) * vy];
        const p4 = [ox + i * ux + (j + 1) * vx, oy + i * uy + (j + 1) * vy];
        polys += poly(p1, p2, p3, p4, uGrid[i][j]);
      }
    }
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const p1 = [ox + i * ux + j * dx, oy + i * uy + j * dy];
        const p2 = [ox + (i + 1) * ux + j * dx, oy + (i + 1) * uy + j * dy];
        const p3 = [ox + (i + 1) * ux + (j + 1) * dx, oy + (i + 1) * uy + (j + 1) * dy];
        const p4 = [ox + i * ux + (j + 1) * dx, oy + i * uy + (j + 1) * dy];
        polys += poly(p1, p2, p3, p4, fGrid[i][j]);
      }
    }
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const p1 = [ox + i * vx + j * dx, oy + i * vy + j * dy];
        const p2 = [ox + (i + 1) * vx + j * dx, oy + (i + 1) * vy + j * dy];
        const p3 = [ox + (i + 1) * vx + (j + 1) * dx, oy + (i + 1) * vy + (j + 1) * dy];
        const p4 = [ox + i * vx + (j + 1) * dx, oy + i * vy + (j + 1) * dy];
        polys += poly(p1, p2, p3, p4, rGrid[i][j]);
      }
    }

    return `<svg class="case-diagram-svg" viewBox="0 0 84 84" width="76" height="76" xmlns="http://www.w3.org/2000/svg">${polys}</svg>`;
  }

  global.RubikDiagrams = {
    renderOLLSvg,
    renderPLLSvg,
    renderF2LSvg,
  };
})(window);
