(function () {
  'use strict';

  const STORAGE_KEY = 'rubik_custom_formulas_v1';

  const SLOT_OPTIONS = [
    { key: 'FR', label: 'Trước phải' },
    { key: 'FL', label: 'Trước trái' },
    { key: 'BR', label: 'Sau phải' },
    { key: 'BL', label: 'Sau trái' },
  ];

  // ---- State ----
  let customFormulas = loadCustomFormulas();
  let activeSimCat = 'OLL';
  let activeDirCat = 'OLL';
  let selectedFormula = null;
  let selectedSlot = 'FR';
  let selectedAlgIndex = 0;
  const cardSlotMap = {}; // per-card active slot in Tab 2
  let currentMoves = [];
  let currentStep = 0; // 0..currentMoves.length
  let isPlaying = false;
  let playLoopToken = 0;

  // ---- DOM ----
  const cubeViewport = document.getElementById('cubeViewport');
  const cube = new window.RubikCube3D(cubeViewport);

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  // Drawer
  const menuBtn = document.getElementById('menuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawer = document.getElementById('drawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  // Modal
  const addModal = document.getElementById('addModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const addFormulaForm = document.getElementById('addFormulaForm');
  const fCategory = document.getElementById('fCategory');
  const fName = document.getElementById('fName');
  const fGroup = document.getElementById('fGroup');
  const fAlg = document.getElementById('fAlg');

  // Simulator UI
  const activeCaseBadge = document.getElementById('activeCaseBadge');
  const llPreview = document.getElementById('llPreview');
  const slotSelectorRow = document.getElementById('slotSelectorRow');
  const algSelectorRow = document.getElementById('algSelectorRow');
  const moveTokensEl = document.getElementById('moveTokens');
  const btnResetView = document.getElementById('btnResetView');
  const btnViewWhite = document.getElementById('btnViewWhite');
  const btnSetup = document.getElementById('btnSetup');
  const btnPrev = document.getElementById('btnPrev');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnNext = document.getElementById('btnNext');
  const btnSolved = document.getElementById('btnSolved');
  const speedRange = document.getElementById('speedRange');
  const speedLabel = document.getElementById('speedLabel');

  const simSubtabs = document.querySelectorAll('.subtab-btn');
  const simSearch = document.getElementById('simSearch');
  const simList = document.getElementById('simList');

  // Directory UI
  const dirPillBtns = document.querySelectorAll('.pill-btn');
  const dirGroupFilter = document.getElementById('dirGroupFilter');
  const dirSearch = document.getElementById('dirSearch');
  const formulasGrid = document.getElementById('formulasGrid');
  const btnOpenAddFromDir = document.getElementById('btnOpenAddFromDir');

  // ---- Data helpers ----
  function loadCustomFormulas() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          f2l: Array.isArray(parsed.f2l) ? parsed.f2l : [],
          oll: Array.isArray(parsed.oll) ? parsed.oll : [],
          pll: Array.isArray(parsed.pll) ? parsed.pll : [],
        };
      }
    } catch (_) {}
    return { f2l: [], oll: [], pll: [] };
  }

  function saveCustomFormulas() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customFormulas));
  }

  function getFormulasByCategory(cat) {
    const key = cat.toLowerCase();
    const defaults = (window.DEFAULT_FORMULAS && window.DEFAULT_FORMULAS[key]) || [];
    const customs = customFormulas[key] || [];
    return [...customs, ...defaults];
  }

  function updateCategoryCounts() {
    document.getElementById('count-oll').textContent = getFormulasByCategory('OLL').length;
    document.getElementById('count-pll').textContent = getFormulasByCategory('PLL').length;
    document.getElementById('count-f2l').textContent = getFormulasByCategory('F2L').length;
  }

  // ---- Tabs ----
  function switchMainTab(tabName) {
    tabBtns.forEach(b => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    tabPanels.forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    if (tabName === 'simulator') {
      setTimeout(() => cube.resize(), 30);
    } else {
      pausePlayback();
      renderDirectory();
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchMainTab(btn.dataset.tab));
  });

  // ---- Drawer ----
  function openDrawer() {
    drawer.classList.add('open');
    drawerBackdrop.classList.remove('hidden');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawerBackdrop.classList.add('hidden');
    drawer.setAttribute('aria-hidden', 'true');
  }

  menuBtn.addEventListener('click', openDrawer);
  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-add-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeDrawer();
      openAddModal(btn.dataset.addCat);
    });
  });

  document.querySelectorAll('[data-goto-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeDrawer();
      setDirectoryCategory(btn.dataset.gotoCat);
      switchMainTab('formulas');
    });
  });

  // ---- Add Formula Modal ----
  function openAddModal(defaultCat = 'OLL') {
    fCategory.value = defaultCat;
    fName.value = '';
    fGroup.value = '';
    fAlg.value = '';
    addModal.classList.remove('hidden');
    fName.focus();
  }

  function closeAddModal() {
    addModal.classList.add('hidden');
  }

  closeModalBtn.addEventListener('click', closeAddModal);
  cancelModalBtn.addEventListener('click', closeAddModal);
  btnOpenAddFromDir.addEventListener('click', () => openAddModal(activeDirCat));

  addFormulaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = fCategory.value;
    const name = fName.value.trim();
    const group = fGroup.value.trim() || 'Tự thêm';
    const algs = fAlg.value
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    if (!name || algs.length === 0) return;

    const item = {
      id: `custom-${Date.now()}`,
      category: cat,
      name,
      group,
      algs,
      custom: true,
    };

    customFormulas[cat.toLowerCase()].unshift(item);
    saveCustomFormulas();
    updateCategoryCounts();
    closeAddModal();

    // Refresh views and load the new formula
    if (activeDirCat === cat) renderDirectory();
    setSimCategory(cat);
    selectFormula(item, 0);
  });

  function deleteCustomFormula(id, cat) {
    const key = cat.toLowerCase();
    customFormulas[key] = customFormulas[key].filter(item => item.id !== id);
    saveCustomFormulas();
    updateCategoryCounts();
    renderDirectory();
    renderSimList();
  }

  function getAlgsForFormula(formula, slot = 'FR') {
    if (formula && formula.slots && formula.slots[slot] && formula.slots[slot].length) {
      return formula.slots[slot];
    }
    return (formula && formula.algs) || [];
  }

  // ---- Simulator Logic ----
  function selectFormula(formula, algIdx = 0, slot = null) {
    pausePlayback();
    selectedFormula = formula;
    selectedSlot = slot || (formula.slots ? selectedSlot : 'FR');
    if (formula.slots && !formula.slots[selectedSlot]) selectedSlot = 'FR';
    const algs = getAlgsForFormula(formula, selectedSlot);
    selectedAlgIndex = Math.min(algIdx, Math.max(0, algs.length - 1));

    const algStr = algs[selectedAlgIndex] || algs[0] || '';
    currentMoves = window.RubikParser.parseAlgorithm(algStr);

    const slotLabel = formula.slots ? (SLOT_OPTIONS.find(s => s.key === selectedSlot)?.label || selectedSlot) : '';
    activeCaseBadge.textContent = `${formula.category} • ${formula.name}${slotLabel ? ` • ${slotLabel}` : (formula.group ? ` (${formula.group})` : '')}`;
    renderSlotSelector();
    renderAlgVariants();
    setupCaseState();
    renderSimList();
  }

  function setupCaseState() {
    pausePlayback();
    cube.resetSolved();
    const inverse = window.RubikParser.invertAlgorithm(currentMoves);
    cube.applyInstant(inverse);
    cube.setF2LHighlight(selectedFormula && selectedFormula.category === 'F2L');
    currentStep = 0;
    renderMoveTokens();
    updateControlStates();
    renderLLPreview();
  }

  function setSolvedState() {
    pausePlayback();
    cube.resetSolved();
    cube.setF2LHighlight(selectedFormula && selectedFormula.category === 'F2L');
    currentStep = currentMoves.length;
    renderMoveTokens();
    updateControlStates();
    renderLLPreview();
  }

  function renderLLPreview() {
    if (!selectedFormula || (selectedFormula.category !== 'OLL' && selectedFormula.category !== 'PLL')) {
      llPreview.classList.add('hidden');
      llPreview.innerHTML = '';
      return;
    }

    const { top, back, front, left, right } = cube.getTopLayerState();
    llPreview.classList.remove('hidden');

    const cells = [];
    // Row 0: empty, B0, B1, B2, empty
    cells.push('<div class="ll-empty"></div>');
    for (let c = 0; c < 3; c++) cells.push(`<div class="ll-cell ll-side" style="background:${back[c]}"></div>`);
    cells.push('<div class="ll-empty"></div>');

    // Rows 1..3: L[r], top[r][0..2], R[r]
    for (let r = 0; r < 3; r++) {
      cells.push(`<div class="ll-cell ll-side" style="background:${left[r]}"></div>`);
      for (let c = 0; c < 3; c++) {
        cells.push(`<div class="ll-cell" style="background:${top[r][c]}"></div>`);
      }
      cells.push(`<div class="ll-cell ll-side" style="background:${right[r]}"></div>`);
    }

    // Row 4: empty, F0, F1, F2, empty
    cells.push('<div class="ll-empty"></div>');
    for (let c = 0; c < 3; c++) cells.push(`<div class="ll-cell ll-side" style="background:${front[c]}"></div>`);
    cells.push('<div class="ll-empty"></div>');

    llPreview.innerHTML = cells.join('');
  }

  function renderSlotSelector() {
    if (!selectedFormula || !selectedFormula.slots) {
      slotSelectorRow.classList.add('hidden');
      slotSelectorRow.innerHTML = '';
      return;
    }
    slotSelectorRow.classList.remove('hidden');
    slotSelectorRow.innerHTML = `<span class="alg-idx" style="align-self:center;">Góc cạnh:</span>` +
      SLOT_OPTIONS.map(opt => `
        <button class="slot-btn ${opt.key === selectedSlot ? 'active' : ''}" data-slot-key="${opt.key}">
          ${opt.label}
        </button>
      `).join('');

    slotSelectorRow.querySelectorAll('.slot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectFormula(selectedFormula, 0, btn.dataset.slotKey);
      });
    });
  }

  function renderAlgVariants() {
    const algs = getAlgsForFormula(selectedFormula, selectedSlot);
    if (!selectedFormula || algs.length <= 1) {
      algSelectorRow.classList.add('hidden');
      algSelectorRow.innerHTML = '';
      return;
    }
    algSelectorRow.classList.remove('hidden');
    algSelectorRow.innerHTML = `<span class="alg-idx" style="align-self:center;">Chọn cách (${algs.length}):</span>` +
      algs
        .map((alg, idx) => `
          <button class="variant-btn ${idx === selectedAlgIndex ? 'active' : ''}" data-var-idx="${idx}" title="${escapeHtml(alg)}">
            Cách ${idx + 1}
          </button>
        `)
        .join('');

    algSelectorRow.querySelectorAll('.variant-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectFormula(selectedFormula, parseInt(btn.dataset.varIdx, 10), selectedSlot);
      });
    });
  }

  function renderMoveTokens() {
    if (!currentMoves.length) {
      moveTokensEl.innerHTML = '<span class="move-empty">Chọn một công thức bên phải (hoặc từ tab Công thức) để mô phỏng</span>';
      return;
    }
    moveTokensEl.innerHTML = currentMoves
      .map((m, idx) => {
        let cls = 'move-pill';
        if (idx < currentStep) cls += ' done';
        else if (idx === currentStep && isPlaying) cls += ' current';
        else if (idx === currentStep) cls += ' current';
        return `<span class="${cls}" data-step="${idx}">${m}</span>`;
      })
      .join('');
  }

  function updateControlStates() {
    const hasMoves = currentMoves.length > 0;
    btnSetup.disabled = !hasMoves;
    btnSolved.disabled = !hasMoves;
    btnPrev.disabled = !hasMoves || currentStep <= 0 || isPlaying;
    btnNext.disabled = !hasMoves || currentStep >= currentMoves.length || isPlaying;
    btnPlayPause.disabled = !hasMoves;
    btnPlayPause.textContent = isPlaying ? '⏸ Tạm dừng' : '▶ Play';
  }

  async function stepForward() {
    if (cube.isAnimating || currentStep >= currentMoves.length) return;
    const move = currentMoves[currentStep];
    currentStep++;
    renderMoveTokens();
    updateControlStates();
    await cube.animateMove(move);
    renderMoveTokens();
    updateControlStates();
    renderLLPreview();
  }

  async function stepBackward() {
    if (cube.isAnimating || currentStep <= 0) return;
    currentStep--;
    const inv = window.RubikParser.invertMove(currentMoves[currentStep]);
    renderMoveTokens();
    updateControlStates();
    await cube.animateMove(inv);
    renderMoveTokens();
    updateControlStates();
    renderLLPreview();
  }

  async function startPlayback() {
    if (!currentMoves.length) return;
    if (currentStep >= currentMoves.length) {
      setupCaseState();
    }
    isPlaying = true;
    const myToken = ++playLoopToken;
    updateControlStates();
    renderMoveTokens();

    while (isPlaying && myToken === playLoopToken && currentStep < currentMoves.length) {
      const move = currentMoves[currentStep];
      renderMoveTokens();
      await cube.animateMove(move);
      if (!isPlaying || myToken !== playLoopToken) break;
      currentStep++;
      renderMoveTokens();
      renderLLPreview();
    }

    if (myToken === playLoopToken) {
      isPlaying = false;
      updateControlStates();
      renderMoveTokens();
    }
  }

  function pausePlayback() {
    isPlaying = false;
    playLoopToken++;
    updateControlStates();
  }

  btnSetup.addEventListener('click', setupCaseState);
  btnSolved.addEventListener('click', setSolvedState);
  btnNext.addEventListener('click', stepForward);
  btnPrev.addEventListener('click', stepBackward);
  btnPlayPause.addEventListener('click', () => {
    if (isPlaying) pausePlayback();
    else startPlayback();
  });

  speedRange.addEventListener('input', () => {
    const spd = parseFloat(speedRange.value);
    speedLabel.textContent = `${spd.toFixed(2).replace(/\.00$/, '.0')}x`;
    cube.moveDuration = Math.round(280 / spd);
  });

  btnResetView.addEventListener('click', () => cube.resetView());
  btnViewWhite.addEventListener('click', () => cube.viewBottomWhite());

  // ---- Simulator Sidebar List ----
  function setSimCategory(cat) {
    activeSimCat = cat;
    simSubtabs.forEach(b => b.classList.toggle('active', b.dataset.simCat === cat));
    renderSimList();
  }

  function renderSimList() {
    const q = simSearch.value.trim().toLowerCase();
    const list = getFormulasByCategory(activeSimCat).filter(item => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.group && item.group.toLowerCase().includes(q)) ||
        item.algs.some(a => a.toLowerCase().includes(q))
      );
    });

    if (!list.length) {
      simList.innerHTML = '<div style="padding:16px;color:var(--text-muted);text-align:center;font-size:12px;">Không tìm thấy công thức phù hợp</div>';
      return;
    }

    simList.innerHTML = list
      .map(item => {
        const isActive = selectedFormula && selectedFormula.id === item.id;
        return `
          <div class="sim-item ${isActive ? 'active' : ''}" data-id="${item.id}">
            <div class="sim-item-top">
              <span class="sim-item-name">${escapeHtml(item.name)}</span>
              <span class="sim-item-group">${escapeHtml(item.group || '')}${item.algs.length > 1 ? ` • ${item.algs.length} cách` : ''}</span>
            </div>
            <div class="sim-item-alg">${escapeHtml(item.algs[0] || '')}</div>
          </div>
        `;
      })
      .join('');

    simList.querySelectorAll('.sim-item').forEach(el => {
      el.addEventListener('click', () => {
        const found = list.find(i => i.id === el.dataset.id);
        if (found) selectFormula(found, 0);
      });
    });
  }

  simSubtabs.forEach(btn => {
    btn.addEventListener('click', () => setSimCategory(btn.dataset.simCat));
  });
  simSearch.addEventListener('input', renderSimList);

  // ---- Formula Directory Tab ----
  function setDirectoryCategory(cat) {
    activeDirCat = cat;
    dirPillBtns.forEach(b => b.classList.toggle('active', b.dataset.dirCat === cat));
    populateGroupFilter();
    renderDirectory();
  }

  function populateGroupFilter() {
    const items = getFormulasByCategory(activeDirCat);
    const groups = [...new Set(items.map(i => i.group).filter(Boolean))];
    dirGroupFilter.innerHTML = '<option value="ALL">Tất cả nhóm</option>' +
      groups.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
  }

  function renderDirectory() {
    const q = dirSearch.value.trim().toLowerCase();
    const grp = dirGroupFilter.value;
    const list = getFormulasByCategory(activeDirCat).filter(item => {
      if (grp !== 'ALL' && item.group !== grp) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.group && item.group.toLowerCase().includes(q)) ||
        item.algs.some(a => a.toLowerCase().includes(q))
      );
    });

    if (!list.length) {
      formulasGrid.innerHTML = '<div style="grid-column:1/-1;padding:40px;text-align:center;color:var(--text-muted);">Không có công thức nào khớp bộ lọc.</div>';
      return;
    }

    function renderCardAlgsHtml(item, slot) {
      const algs = getAlgsForFormula(item, slot);
      return algs.map((a, idx) => {
        const isRotless = item.category === 'F2L' && !/[xyz]/.test(a);
        return `
          <div class="alg-line">
            <div class="alg-line-text"><span class="alg-idx">${idx + 1}.</span>${escapeHtml(a)}${isRotless ? '<span class="rot-badge">Không đảo</span>' : ''}</div>
            <button class="btn-alg-play" data-sim-id="${item.id}" data-alg-idx="${idx}" title="Mô phỏng cách ${idx + 1}">▶</button>
          </div>
        `;
      }).join('');
    }

    formulasGrid.innerHTML = list
      .map(item => {
        const activeSlot = item.slots ? (cardSlotMap[item.id] || 'FR') : 'FR';
        const algs = getAlgsForFormula(item, activeSlot);
        let diagramHtml = '';
        const primaryAlg = algs[0] || '';
        if (window.RubikDiagrams && primaryAlg) {
          if (item.category === 'OLL') diagramHtml = window.RubikDiagrams.renderOLLSvg(primaryAlg);
          else if (item.category === 'PLL') diagramHtml = window.RubikDiagrams.renderPLLSvg(primaryAlg);
          else if (item.category === 'F2L') diagramHtml = window.RubikDiagrams.renderF2LSvg(primaryAlg, activeSlot);
        }
        const slotsHtml = item.slots ? `
          <div class="card-slots" data-card-id="${item.id}">
            ${SLOT_OPTIONS.map(opt => `
              <button class="slot-btn ${opt.key === activeSlot ? 'active' : ''}" data-slot-key="${opt.key}">${opt.label}</button>
            `).join('')}
          </div>
        ` : '';
        return `
        <article class="formula-card" data-card-id="${item.id}">
          <div class="card-top-row">
            <div class="card-meta">
              <div class="card-title">${escapeHtml(item.name)}</div>
              <div class="card-badges">
                ${item.custom ? '<span class="badge custom">Tự thêm</span>' : ''}
                ${item.group ? `<span class="badge">${escapeHtml(item.group)}</span>` : ''}
                <span class="badge alg-count-badge">${algs.length} cách</span>
              </div>
            </div>
            ${diagramHtml}
          </div>

          ${slotsHtml}

          <div class="card-algs">
            ${renderCardAlgsHtml(item, activeSlot)}
          </div>

          <div class="card-actions">
            ${item.custom ? `<button class="btn-del" data-del-id="${item.id}" data-del-cat="${item.category}">Xoá</button>` : ''}
            <button class="btn-sim" data-sim-id="${item.id}">Mô phỏng ▶</button>
          </div>
        </article>
      `;
      })
      .join('');

    const bindPlayButtons = (root) => {
      root.querySelectorAll('.btn-sim, .btn-alg-play').forEach(btn => {
        btn.addEventListener('click', () => {
          const found = list.find(i => i.id === btn.dataset.simId);
          const algIdx = btn.dataset.algIdx ? parseInt(btn.dataset.algIdx, 10) : 0;
          if (found) {
            const slot = found.slots ? (cardSlotMap[found.id] || 'FR') : 'FR';
            setSimCategory(found.category);
            selectFormula(found, algIdx, slot);
            switchMainTab('simulator');
          }
        });
      });
    };

    bindPlayButtons(formulasGrid);

    formulasGrid.querySelectorAll('.card-slots .slot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.formula-card');
        const id = card.dataset.cardId;
        const slotKey = btn.dataset.slotKey;
        cardSlotMap[id] = slotKey;
        const found = list.find(i => i.id === id);
        if (!found) return;

        card.querySelectorAll('.card-slots .slot-btn').forEach(b => b.classList.toggle('active', b.dataset.slotKey === slotKey));
        const algsContainer = card.querySelector('.card-algs');
        algsContainer.innerHTML = renderCardAlgsHtml(found, slotKey);
        const countBadge = card.querySelector('.alg-count-badge');
        if (countBadge) countBadge.textContent = `${getAlgsForFormula(found, slotKey).length} cách`;
        if (window.RubikDiagrams && found.category === 'F2L') {
          const algsForSlot = getAlgsForFormula(found, slotKey);
          const oldSvg = card.querySelector('.case-diagram-svg');
          if (oldSvg && algsForSlot[0]) {
            oldSvg.outerHTML = window.RubikDiagrams.renderF2LSvg(algsForSlot[0], slotKey);
          }
        }
        bindPlayButtons(algsContainer);
      });
    });

    formulasGrid.querySelectorAll('.btn-del').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteCustomFormula(btn.dataset.delId, btn.dataset.delCat);
      });
    });
  }

  dirPillBtns.forEach(btn => {
    btn.addEventListener('click', () => setDirectoryCategory(btn.dataset.dirCat));
  });
  dirGroupFilter.addEventListener('change', renderDirectory);
  dirSearch.addEventListener('input', renderDirectory);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---- Init ----
  updateCategoryCounts();
  populateGroupFilter();
  renderSimList();
  renderDirectory();

  // Select first OLL (e.g. OLL 1 or OLL 21) by default so user sees something ready
  const initialList = getFormulasByCategory('OLL');
  if (initialList.length > 0) {
    selectFormula(initialList[0], 0);
  }
})();
