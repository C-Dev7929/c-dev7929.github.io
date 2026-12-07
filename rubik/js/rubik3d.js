/**
 * 3D Rubik's Cube Engine using Three.js
 * - D face is White (#f8fafc)
 * - U face is Yellow (#facc15)
 * - F face is Green (#22c55e)
 * - B face is Blue (#2563eb)
 * - R face is Red (#ef4444)
 * - L face is Orange (#f97316)
 * - Free 360-degree quaternion trackball rotation (no gimbal lock)
 */
(function (global) {
  'use strict';

  const FACE_COLORS = {
    U: 0xfacc15, // Yellow
    D: 0xf8fafc, // White
    F: 0x22c55e, // Green
    B: 0x2563eb, // Blue
    R: 0xef4444, // Red
    L: 0xf97316, // Orange
  };

  const CORE_COLOR = 0x141820;

  // Parse algorithm string into an array of move tokens
  // Supports: R, U, F, L, D, B, r, u, f, l, d, b, M, E, S, x, y, z
  // Modifiers: ', 2, 2', 3, 3'
  // Groups with repeat: (R U R' U')x3 or (R U R' U')3
  function parseAlgorithm(algStr) {
    if (!algStr || typeof algStr !== 'string') return [];

    // Normalize characters
    let s = algStr
      .replace(/[’‘`]/g, "'")
      .replace(/[⭣⭡]/g, '')
      .replace(/([RLUDFBrludfbMESxyz])w/g, (_, m) => m.toLowerCase());

    // Expand repeated parenthesized groups like (R U R' U')x3 or (R U R' U') x3
    s = s.replace(/\(([^()]+)\)\s*[x×*]?\s*(\d+)/gi, (_, inner, count) => {
      const n = Math.min(parseInt(count, 10) || 1, 12);
      return Array(n).fill(inner).join(' ');
    });

    // Remove remaining parentheses
    s = s.replace(/[()]/g, ' ');

    // Match individual moves even when concatenated like U'D or R2'U
    const moveRegex = /([RLUDFBrludfbMESxyz])(2'|3'|'|2|3)?/g;
    const moves = [];
    let match;
    while ((match = moveRegex.exec(s)) !== null) {
      moves.push(match[1] + (match[2] || ''));
    }
    return moves;
  }

  function invertMove(move) {
    const base = move[0];
    const mod = move.slice(1);
    if (mod === '2' || mod === "2'") return base + '2';
    if (mod === "'") return base;
    if (mod === '3') return base;
    if (mod === "3'") return base + "'";
    return base + "'";
  }

  function invertAlgorithm(moves) {
    return [...moves].reverse().map(invertMove);
  }

  // Get rotation spec { axis: THREE.Vector3, angle: number, filter: (pos) => boolean }
  function getMoveSpec(move) {
    const base = move[0];
    const mod = move.slice(1);

    let axis = new THREE.Vector3(0, 1, 0);
    let baseSign = -1; // -90 deg around outward normal
    let filter = () => false;

    switch (base) {
      case 'R': axis.set(1, 0, 0); baseSign = -1; filter = p => p.x === 1; break;
      case 'L': axis.set(1, 0, 0); baseSign = 1; filter = p => p.x === -1; break;
      case 'U': axis.set(0, 1, 0); baseSign = -1; filter = p => p.y === 1; break;
      case 'D': axis.set(0, 1, 0); baseSign = 1; filter = p => p.y === -1; break;
      case 'F': axis.set(0, 0, 1); baseSign = -1; filter = p => p.z === 1; break;
      case 'B': axis.set(0, 0, 1); baseSign = 1; filter = p => p.z === -1; break;

      case 'r': axis.set(1, 0, 0); baseSign = -1; filter = p => p.x >= 0; break;
      case 'l': axis.set(1, 0, 0); baseSign = 1; filter = p => p.x <= 0; break;
      case 'u': axis.set(0, 1, 0); baseSign = -1; filter = p => p.y >= 0; break;
      case 'd': axis.set(0, 1, 0); baseSign = 1; filter = p => p.y <= 0; break;
      case 'f': axis.set(0, 0, 1); baseSign = -1; filter = p => p.z >= 0; break;
      case 'b': axis.set(0, 0, 1); baseSign = 1; filter = p => p.z <= 0; break;

      case 'M': axis.set(1, 0, 0); baseSign = 1; filter = p => p.x === 0; break;
      case 'E': axis.set(0, 1, 0); baseSign = 1; filter = p => p.y === 0; break;
      case 'S': axis.set(0, 0, 1); baseSign = -1; filter = p => p.z === 0; break;

      case 'x': axis.set(1, 0, 0); baseSign = -1; filter = () => true; break;
      case 'y': axis.set(0, 1, 0); baseSign = -1; filter = () => true; break;
      case 'z': axis.set(0, 0, 1); baseSign = -1; filter = () => true; break;
      default: return null;
    }

    let mult = 1;
    if (mod === "'") mult = -1;
    else if (mod === '2') mult = 2;
    else if (mod === "2'") mult = -2;
    else if (mod === '3') mult = -1; // 270 deg cw == 90 deg ccw
    else if (mod === "3'") mult = 1;

    return {
      axis,
      angle: baseSign * mult * (Math.PI / 2),
      filter,
    };
  }

  // Create a rounded sticker shape geometry
  function createRoundedStickerGeometry(size, radius) {
    const half = size / 2;
    const shape = new THREE.Shape();
    shape.moveTo(-half + radius, -half);
    shape.lineTo(half - radius, -half);
    shape.quadraticCurveTo(half, -half, half, -half + radius);
    shape.lineTo(half, half - radius);
    shape.quadraticCurveTo(half, half, half - radius, half);
    shape.lineTo(-half + radius, half);
    shape.quadraticCurveTo(-half, half, -half, half - radius);
    shape.lineTo(-half, -half + radius);
    shape.quadraticCurveTo(-half, -half, -half + radius, -half);
    return new THREE.ShapeGeometry(shape, 4);
  }

  class RubikCube3D {
    constructor(container) {
      this.container = container;
      this.cubies = [];
      this.isAnimating = false;
      this.animToken = 0;
      this.moveDuration = 280; // ms per move

      this._initScene();
      this._buildCubies();
      this._initInteraction();
      this.resetView();
      this._animate();
    }

    _initScene() {
      const width = this.container.clientWidth || 600;
      const height = this.container.clientHeight || 500;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      this.camera.position.set(0, 0, 7.2);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setSize(width, height);
      this.container.appendChild(this.renderer.domElement);

      // Soft balanced lighting so all 6 faces (including White D) look crisp
      const ambient = new THREE.AmbientLight(0xffffff, 0.88);
      this.scene.add(ambient);

      const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.35);
      dirLight1.position.set(5, 8, 7);
      this.scene.add(dirLight1);

      const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.2);
      dirLight2.position.set(-5, -6, -4);
      this.scene.add(dirLight2);

      this.cubeRoot = new THREE.Group();
      this.scene.add(this.cubeRoot);

      this.pivot = new THREE.Group();
      this.cubeRoot.add(this.pivot);

      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.container);
    }

    _buildCubies() {
      // Clear existing cubies from whichever parent they are in (cubeRoot or pivot)
      for (const c of this.cubies) {
        if (c.parent) c.parent.remove(c);
      }
      while (this.pivot.children.length > 0) {
        this.pivot.remove(this.pivot.children[0]);
      }
      this.pivot.rotation.set(0, 0, 0);
      this.pivot.quaternion.identity();
      this.cubies = [];

      if (!this._sharedAssets) {
        const stickerMats = {};
        for (const [face, hex] of Object.entries(FACE_COLORS)) {
          stickerMats[face] = new THREE.MeshBasicMaterial({
            color: hex,
            side: THREE.FrontSide,
          });
        }
        this._sharedAssets = {
          bodyGeo: new THREE.BoxGeometry(0.95, 0.95, 0.95),
          bodyMat: new THREE.MeshStandardMaterial({
            color: CORE_COLOR,
            roughness: 0.45,
            metalness: 0.05,
          }),
          stickerGeo: createRoundedStickerGeometry(0.82, 0.08),
          stickerMats,
          dimMat: new THREE.MeshBasicMaterial({
            color: 0x3f4b5e,
            side: THREE.FrontSide,
          }),
        };
      }

      const { bodyGeo, bodyMat, stickerGeo, stickerMats } = this._sharedAssets;

      const offset = 0.478;
      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const cubie = new THREE.Group();
            const body = new THREE.Mesh(bodyGeo, bodyMat);
            cubie.add(body);

            // Attach stickers on outer faces
            const addSticker = (face, px, py, pz, rx, ry, nx, ny, nz) => {
              const s = new THREE.Mesh(stickerGeo, stickerMats[face]);
              s.position.set(px, py, pz);
              s.rotation.set(rx, ry, 0);
              s.userData.face = face;
              s.userData.localNormal = new THREE.Vector3(nx, ny, nz);
              cubie.add(s);
            };
            if (y === 1) addSticker('U', 0, offset, 0, -Math.PI / 2, 0, 0, 1, 0);
            if (y === -1) addSticker('D', 0, -offset, 0, Math.PI / 2, 0, 0, -1, 0);
            if (z === 1) addSticker('F', 0, 0, offset, 0, 0, 0, 0, 1);
            if (z === -1) addSticker('B', 0, 0, -offset, 0, Math.PI, 0, 0, -1);
            if (x === 1) addSticker('R', offset, 0, 0, 0, Math.PI / 2, 1, 0, 0);
            if (x === -1) addSticker('L', -offset, 0, 0, 0, -Math.PI / 2, -1, 0, 0);

            cubie.position.set(x, y, z);
            cubie.userData.gridPos = new THREE.Vector3(x, y, z);
            cubie.userData.homePos = { x, y, z };
            this.cubeRoot.add(cubie);
            this.cubies.push(cubie);
          }
        }
      }
    }

    _initInteraction() {
      const dom = this.renderer.domElement;
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      const qDelta = new THREE.Quaternion();
      const axisY = new THREE.Vector3(0, 1, 0);
      const axisX = new THREE.Vector3(1, 0, 0);

      const onPointerDown = (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        dom.setPointerCapture(e.pointerId);
      };

      const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;

        const sensitivity = 0.0075;
        // World-space quaternion premultiplication = pure 360 trackball without gimbal lock
        qDelta.setFromAxisAngle(axisY, dx * sensitivity);
        this.cubeRoot.quaternion.premultiply(qDelta);

        qDelta.setFromAxisAngle(axisX, dy * sensitivity);
        this.cubeRoot.quaternion.premultiply(qDelta);
        this.cubeRoot.quaternion.normalize();
      };

      const onPointerUp = (e) => {
        isDragging = false;
        try { dom.releasePointerCapture(e.pointerId); } catch (_) {}
      };

      const onWheel = (e) => {
        e.preventDefault();
        this.camera.position.z = THREE.MathUtils.clamp(
          this.camera.position.z + e.deltaY * 0.005,
          4.4,
          12
        );
      };

      dom.addEventListener('pointerdown', onPointerDown);
      dom.addEventListener('pointermove', onPointerMove);
      dom.addEventListener('pointerup', onPointerUp);
      dom.addEventListener('pointercancel', onPointerUp);
      dom.addEventListener('wheel', onWheel, { passive: false });
    }

    resetView() {
      // Classic 3/4 isometric angle showing U (Yellow), F (Green), R (Red) with D (White) on bottom
      const euler = new THREE.Euler(0.45, -0.62, 0, 'XYZ');
      this.cubeRoot.quaternion.setFromEuler(euler);
      this.camera.position.set(0, 0, 7.2);
    }

    viewBottomWhite() {
      // Quick tilt to inspect White D face
      const euler = new THREE.Euler(-1.1, -0.5, 0, 'XYZ');
      this.cubeRoot.quaternion.setFromEuler(euler);
    }

    resetSolved() {
      this.animToken++;
      this.isAnimating = false;
      this.pivot.rotation.set(0, 0, 0);
      this.pivot.quaternion.identity();
      this._buildCubies();
    }

    applyInstant(moves) {
      for (const move of moves) {
        const spec = getMoveSpec(move);
        if (!spec) continue;
        const q = new THREE.Quaternion().setFromAxisAngle(spec.axis, spec.angle);
        for (const c of this.cubies) {
          if (spec.filter(c.userData.gridPos)) {
            c.position.applyQuaternion(q);
            c.quaternion.premultiply(q);
            c.position.set(
              Math.round(c.position.x),
              Math.round(c.position.y),
              Math.round(c.position.z)
            );
            c.userData.gridPos.copy(c.position);
          }
        }
      }
    }

    animateMove(move) {
      return new Promise((resolve) => {
        const spec = getMoveSpec(move);
        if (!spec) {
          resolve();
          return;
        }

        const myToken = ++this.animToken;
        this.isAnimating = true;
        const activeCubies = this.cubies.filter(c => spec.filter(c.userData.gridPos));

        this.pivot.rotation.set(0, 0, 0);
        this.pivot.quaternion.identity();
        for (const c of activeCubies) {
          this.cubeRoot.remove(c);
          this.pivot.add(c);
        }

        const startTime = performance.now();
        const duration = this.moveDuration;

        const step = (now) => {
          if (myToken !== this.animToken || !this.isAnimating) {
            // Cancelled mid-animation (resetSolved already rebuilt fresh cubies)
            resolve();
            return;
          }

          const elapsed = now - startTime;
          const t = Math.min(elapsed / duration, 1);
          // Smooth easeInOutCubic
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

          this.pivot.quaternion.setFromAxisAngle(spec.axis, spec.angle * eased);

          if (t < 1) {
            requestAnimationFrame(step);
          } else {
            this.pivot.quaternion.setFromAxisAngle(spec.axis, spec.angle);
            this.pivot.updateMatrixWorld();

            const finalQ = new THREE.Quaternion().setFromAxisAngle(spec.axis, spec.angle);
            for (const c of activeCubies) {
              this.pivot.remove(c);
              c.position.applyQuaternion(finalQ);
              c.quaternion.premultiply(finalQ);
              c.position.set(
                Math.round(c.position.x),
                Math.round(c.position.y),
                Math.round(c.position.z)
              );
              c.userData.gridPos.copy(c.position);
              this.cubeRoot.add(c);
            }
            this.pivot.quaternion.identity();
            this.isAnimating = false;
            resolve();
          }
        };

        requestAnimationFrame(step);
      });
    }

    setF2LHighlight(enabled) {
      if (!this._sharedAssets) return;
      const { stickerMats, dimMat } = this._sharedAssets;
      for (const c of this.cubies) {
        const hp = c.userData.homePos;
        const isIrrelevantLL = enabled && hp && hp.y === 1 && (hp.x !== 0 || hp.z !== 0);
        for (const child of c.children) {
          if (!child.userData || !child.userData.face) continue;
          child.material = isIrrelevantLL ? dimMat : stickerMats[child.userData.face];
        }
      }
    }

    getTopLayerState() {
      const top = [
        ['#334155', '#334155', '#334155'],
        ['#334155', '#334155', '#334155'],
        ['#334155', '#334155', '#334155'],
      ];
      const back = ['#334155', '#334155', '#334155'];
      const front = ['#334155', '#334155', '#334155'];
      const left = ['#334155', '#334155', '#334155'];
      const right = ['#334155', '#334155', '#334155'];

      const colorHex = {
        U: '#facc15',
        D: '#f8fafc',
        F: '#22c55e',
        B: '#2563eb',
        R: '#ef4444',
        L: '#f97316',
      };

      const tmpNormal = new THREE.Vector3();
      for (const c of this.cubies) {
        const gp = c.userData.gridPos;
        if (gp.y !== 1) continue;
        const colIdx = gp.x + 1; // 0..2 (L..R)
        const rowIdx = gp.z + 1; // 0..2 (B..F)

        for (const child of c.children) {
          if (!child.userData || !child.userData.localNormal) continue;
          tmpNormal.copy(child.userData.localNormal).applyQuaternion(c.quaternion);
          const nx = Math.round(tmpNormal.x);
          const ny = Math.round(tmpNormal.y);
          const nz = Math.round(tmpNormal.z);
          const hex = colorHex[child.userData.face] || '#334155';

          if (ny === 1) top[rowIdx][colIdx] = hex;
          else if (nz === -1 && gp.z === -1) back[colIdx] = hex;
          else if (nz === 1 && gp.z === 1) front[colIdx] = hex;
          else if (nx === -1 && gp.x === -1) left[rowIdx] = hex;
          else if (nx === 1 && gp.x === 1) right[rowIdx] = hex;
        }
      }

      return { top, back, front, left, right };
    }

    resize() {
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      if (!width || !height) return;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    }

    _animate() {
      requestAnimationFrame(() => this._animate());
      this.renderer.render(this.scene, this.camera);
    }
  }

  global.RubikCube3D = RubikCube3D;
  global.RubikParser = {
    parseAlgorithm,
    invertMove,
    invertAlgorithm,
  };
})(window);
