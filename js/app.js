/* PFR Flowchart & Exhaustive Thinking Workflow Atlas Engine
   Features:
   - Checkbox Multi-Module Flowchart (All 16 Syllabus Units)
   - 2-Layer Haloed SVG Arrows (Elbow/Metro & Curved) + Port Distribution
   - Instant Hover Spotlight (Upstream Gold / Downstream Green) + Transitive Full-Chain Tracer
   - 12 Exhaustive Multi-Layer Thinking Workflows (Full Tree / Progressive, Keys 1-4, Live ALAC Dossier)
   - Dynamic Chronological Jurisprudence Timeline + Play/Pause Stepping
   - Global Search across Provisions, Cases, and Workflows
*/

(function () {
  "use strict";

  const MODULES = window.PFR_MODULES || [];
  const BRIDGES = window.PFR_BRIDGES || [];
  const WORKFLOWS = window.PFR_WORKFLOWS || [];

  const MODULE_BY_ID = Object.fromEntries(MODULES.map(m => [m.id, m]));
  const NODE_MAP = {};
  MODULES.forEach(m => m.nodes.forEach(n => { NODE_MAP[n.id] = { ...n, moduleId: m.id, module: m }; }));
  const WORKFLOW_BY_ID = Object.fromEntries(WORKFLOWS.map(w => [w.id, w]));

  // ---------------- STATE ----------------
  const state = {
    mode: "flowchart", // "flowchart" | "workflow"
    checkedModules: new Set(["M05", "M06", "M10", "M11"]), // Default showcase: Void/Voidable x ACP/CPG x Unions
    selectedNodeId: "M05_N5",
    selectedEdge: null,
    routing: "elbow", // "elbow" | "curved"
    bridgeFilter: "all", // "all" | "selected" | "off"
    showLabels: "always", // "always" | "hover"
    traceFullChain: true,
    hoveredNodeId: null,
    // Pan & Zoom
    scale: 0.86,
    tx: 40,
    ty: 56,
    // Workflow mode state
    activeWorkflowId: "W10",
    wfPath: ["s1"], // array of stepIds
    wfChoices: [],  // array of {from, to, label}
    wfFullTree: true,
    wfFilterText: "",
    tracedWorkflows: new Set(JSON.parse(localStorage.getItem("pfr_traced_wf") || "[]")),
    // Timeline
    tlCollapsed: false,
    tlPlaying: false,
    tlIndex: -1,
    tlTimer: null
  };

  // Layout caches for Flowchart mode
  let layoutNodes = {};  // id -> {x, y, w, h, node}
  let layoutFrames = []; // [{mod, x, y, w, h}]
  let renderedEdges = []; // [{id, from, to, type, label, detail, isBridge}]

  // DOM refs
  const $ = id => document.getElementById(id);
  const elSidebarHead = $("sidebarHead");
  const elSidebarBody = $("sidebarBody");
  const elStage = $("canvasStage");
  const elViewport = $("canvasViewport");
  const elSvg = $("edgesSvg");
  const elNodesLayer = $("nodesLayer");
  const elToolbar = $("canvasToolbar");
  const elLegend = $("legendBar");
  const elWfDock = $("wfPromptDock");
  const elInsHead = $("inspectorHead");
  const elInsBody = $("inspectorBody");
  const elTlDock = $("timelineDock");
  const elTlTrack = $("timelineTrack");
  const elTlCount = $("tlCount");
  const elWorkspace = $("workspace");
  const elSearch = $("globalSearch");
  const elSearchRes = $("searchResults");

  // ---------------- HELPERS ----------------
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function applyTransform() {
    elViewport.style.transform = `translate(${state.tx}px, ${state.ty}px) scale(${state.scale})`;
  }

  function saveTraced() {
    try { localStorage.setItem("pfr_traced_wf", JSON.stringify([...state.tracedWorkflows])); } catch (_) {}
  }

  // ---------------- MODE SWITCHING ----------------
  function setMode(mode) {
    stopTimelinePlay();
    state.mode = mode;
    document.querySelectorAll(".mode-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    renderAll();
    setTimeout(fitToView, 25);
  }

  // ---------------- SIDEBAR ----------------
  function renderSidebar() {
    if (state.mode === "flowchart") {
      elSidebarHead.innerHTML = `
        <div class="sidebar-head-row">
          <span class="sidebar-title">Syllabus Modules (${state.checkedModules.size}/16)</span>
          <div style="display:flex;gap:4px;">
            <button class="mini-btn" id="btnAllMods">All</button>
            <button class="mini-btn" id="btnClearMods">Clear</button>
          </div>
        </div>
        <div class="preset-row">
          <button class="preset-pill" data-preset="void_prop">Void/Voidable × Property</button>
          <button class="preset-pill" data-preset="divorce">Divorce × Registry</button>
          <button class="preset-pill" data-preset="filiation">Filiation × PA & Support</button>
          <button class="preset-pill" data-preset="prelim">Prelim × Marriage</button>
        </div>
      `;
      $("btnAllMods").onclick = () => {
        MODULES.forEach(m => state.checkedModules.add(m.id));
        renderAll(); fitToView();
      };
      $("btnClearMods").onclick = () => {
        state.checkedModules.clear();
        state.selectedNodeId = null;
        renderAll();
      };
      elSidebarHead.querySelectorAll(".preset-pill").forEach(btn => {
        btn.onclick = () => applyPreset(btn.dataset.preset);
      });

      const byPillar = {};
      MODULES.forEach(m => { (byPillar[m.pillar] = byPillar[m.pillar] || []).push(m); });
      let html = "";
      Object.entries(byPillar).forEach(([pillar, mods]) => {
        html += `<div class="pillar-group"><div class="pillar-label"><span>${esc(pillar)}</span></div>`;
        mods.forEach(m => {
          const checked = state.checkedModules.has(m.id);
          html += `
            <label class="mod-check-item ${checked ? "checked" : ""}">
              <input type="checkbox" data-mod="${m.id}" ${checked ? "checked" : ""}/>
              <span class="mod-dot" style="background:${m.color}"></span>
              <div class="mod-meta">
                <div class="mod-name">${esc(m.id)} · ${esc(m.shortTitle)}</div>
                <div class="mod-prov">${esc(m.provisions)}</div>
              </div>
            </label>`;
        });
        html += `</div>`;
      });
      elSidebarBody.innerHTML = html;
      elSidebarBody.querySelectorAll("input[data-mod]").forEach(cb => {
        cb.onchange = () => {
          if (cb.checked) state.checkedModules.add(cb.dataset.mod);
          else state.checkedModules.delete(cb.dataset.mod);
          state.selectedEdge = null;
          renderAll();
          fitToView();
        };
      });
    } else {
      // Workflow sidebar
      elSidebarHead.innerHTML = `
        <div class="sidebar-head-row">
          <span class="sidebar-title">Thinking Workflows (${state.tracedWorkflows.size}/${WORKFLOWS.length} Traced)</span>
        </div>
        <input id="wfFilterInput" class="search-input" style="padding:6px 10px;" placeholder="Filter workflows (e.g. Art. 36, Bigamy)..." value="${esc(state.wfFilterText)}"/>
      `;
      const wfInp = $("wfFilterInput");
      wfInp.oninput = () => { state.wfFilterText = wfInp.value; renderWorkflowList(); };
      renderWorkflowList();
    }
  }

  function renderWorkflowList() {
    const q = state.wfFilterText.trim().toLowerCase();
    const byPillar = {};
    WORKFLOWS.forEach(w => {
      if (q && !(w.title + " " + w.subtitle + " " + w.pillar).toLowerCase().includes(q)) return;
      (byPillar[w.pillar] = byPillar[w.pillar] || []).push(w);
    });
    let html = "";
    Object.entries(byPillar).forEach(([pillar, list]) => {
      html += `<div class="pillar-group"><div class="pillar-label"><span>${esc(pillar)}</span></div>`;
      list.forEach(w => {
        const active = w.id === state.activeWorkflowId;
        const done = state.tracedWorkflows.has(w.id);
        html += `
          <div class="wf-item ${active ? "active" : ""}" data-wf="${w.id}">
            <div class="wf-item-top">
              <div class="wf-item-title">${esc(w.title)}</div>
              ${done ? `<span class="wf-done-badge">✓ Traced</span>` : ""}
            </div>
            <div class="wf-item-sub">${esc(w.subtitle)}</div>
          </div>`;
      });
      html += `</div>`;
    });
    elSidebarBody.innerHTML = html || `<div style="padding:12px;color:var(--text-muted)">No matching workflows.</div>`;
    elSidebarBody.querySelectorAll(".wf-item").forEach(el => {
      el.onclick = () => selectWorkflow(el.dataset.wf);
    });
  }

  function applyPreset(name) {
    const map = {
      void_prop: ["M05", "M06", "M10", "M11"],
      divorce: ["M04", "M07", "M10", "M16"],
      filiation: ["M13", "M14", "M15", "M16"],
      prelim: ["M01", "M02", "M03", "M04"]
    };
    state.checkedModules = new Set(map[name] || ["M05", "M06", "M10", "M11"]);
    state.selectedEdge = null;
    renderAll();
    fitToView();
  }

  // ---------------- TOOLBAR ----------------
  function renderToolbar() {
    if (state.mode === "flowchart") {
      elToolbar.innerHTML = `
        <div class="toolbar-group">
          <button class="tb-btn ${state.routing === "elbow" ? "active" : ""}" id="tbElbow">⤴ Elbow / Metro</button>
          <button class="tb-btn ${state.routing === "curved" ? "active" : ""}" id="tbCurved">〰 Curved</button>
          <span class="tb-sep"></span>
          <button class="tb-btn ${state.bridgeFilter === "all" ? "active" : ""}" id="tbBrAll">Bridges: All</button>
          <button class="tb-btn ${state.bridgeFilter === "selected" ? "active" : ""}" id="tbBrSel">Selected</button>
          <button class="tb-btn ${state.bridgeFilter === "off" ? "active" : ""}" id="tbBrOff">Off</button>
          <span class="tb-sep"></span>
          <button class="tb-btn ${state.showLabels === "always" ? "active" : ""}" id="tbLblToggle">🏷 Labels: ${state.showLabels === "always" ? "Always" : "Hover"}</button>
          <button class="tb-btn ${state.traceFullChain ? "active" : ""}" id="tbChainToggle">⚡ Trace Full Chain: ${state.traceFullChain ? "ON" : "OFF"}</button>
        </div>
        <div class="toolbar-group">
          <button class="tb-btn" id="tbZoomOut">−</button>
          <button class="tb-btn" id="tbFit">Fit</button>
          <button class="tb-btn" id="tbZoomIn">+</button>
        </div>`;
      $("tbElbow").onclick = () => { state.routing = "elbow"; renderCanvas(); renderToolbar(); };
      $("tbCurved").onclick = () => { state.routing = "curved"; renderCanvas(); renderToolbar(); };
      $("tbBrAll").onclick = () => { state.bridgeFilter = "all"; renderCanvas(); renderToolbar(); };
      $("tbBrSel").onclick = () => { state.bridgeFilter = "selected"; renderCanvas(); renderToolbar(); };
      $("tbBrOff").onclick = () => { state.bridgeFilter = "off"; renderCanvas(); renderToolbar(); };
      $("tbLblToggle").onclick = () => { state.showLabels = state.showLabels === "always" ? "hover" : "always"; renderCanvas(); renderToolbar(); };
      $("tbChainToggle").onclick = () => { state.traceFullChain = !state.traceFullChain; renderCanvas(); renderToolbar(); };
      elLegend.style.display = "flex";
    } else {
      elToolbar.innerHTML = `
        <div class="toolbar-group">
          <button class="tb-btn ${state.wfFullTree ? "active" : ""}" id="tbFullTree">🌳 Full Tree: ${state.wfFullTree ? "ON" : "OFF"}</button>
          <button class="tb-btn" id="tbWfUndo">↶ Undo (Backspace)</button>
          <button class="tb-btn" id="tbWfReset">↺ Reset</button>
        </div>
        <div class="toolbar-group">
          <button class="tb-btn" id="tbZoomOut">−</button>
          <button class="tb-btn" id="tbFit">Fit</button>
          <button class="tb-btn" id="tbZoomIn">+</button>
        </div>`;
      $("tbFullTree").onclick = () => { state.wfFullTree = !state.wfFullTree; renderCanvas(); renderToolbar(); fitToView(); };
      $("tbWfUndo").onclick = wfUndo;
      $("tbWfReset").onclick = wfReset;
      elLegend.style.display = "none";
    }
    $("tbZoomIn").onclick = () => zoomBy(1.16);
    $("tbZoomOut").onclick = () => zoomBy(0.86);
    $("tbFit").onclick = fitToView;
  }

  // ---------------- FLOWCHART LAYOUT & RENDERING ----------------
  function computeFlowchartLayout() {
    layoutNodes = {};
    layoutFrames = [];
    const activeMods = MODULES.filter(m => state.checkedModules.has(m.id));
    if (!activeMods.length) return;

    const NODE_W = 236, NODE_H = 112, COL_GAP = 64, ROW_GAP = 54, PAD_X = 24, PAD_TOP = 54, PAD_BOT = 24;
    const MOD_GAP_X = 96, MOD_GAP_Y = 86;
    const COLS_PER_ROW = activeMods.length <= 2 ? activeMods.length : 2;

    // Precompute each module box size
    const modSizes = activeMods.map(m => {
      const maxCol = Math.max(...m.nodes.map(n => n.col));
      const maxRow = Math.max(...m.nodes.map(n => n.row));
      const w = PAD_X * 2 + (maxCol + 1) * NODE_W + maxCol * COL_GAP;
      const h = PAD_TOP + PAD_BOT + (maxRow + 1) * NODE_H + maxRow * ROW_GAP;
      return { mod: m, w, h };
    });

    // Arrange in 2-column grid with dynamic row heights
    let curY = 20;
    for (let i = 0; i < modSizes.length; i += COLS_PER_ROW) {
      const rowSlice = modSizes.slice(i, i + COLS_PER_ROW);
      const rowH = Math.max(...rowSlice.map(r => r.h));
      let curX = 20;
      rowSlice.forEach(item => {
        layoutFrames.push({ mod: item.mod, x: curX, y: curY, w: item.w, h: item.h });
        item.mod.nodes.forEach(n => {
          const nx = curX + PAD_X + n.col * (NODE_W + COL_GAP);
          const ny = curY + PAD_TOP + n.row * (NODE_H + ROW_GAP);
          layoutNodes[n.id] = { x: nx, y: ny, w: NODE_W, h: NODE_H, node: n, mod: item.mod };
        });
        curX += item.w + MOD_GAP_X;
      });
      curY += rowH + MOD_GAP_Y;
    }
  }

  function getActiveEdges() {
    const edges = [];
    const activeIds = state.checkedModules;
    // Internal edges
    MODULES.forEach(m => {
      if (!activeIds.has(m.id)) return;
      m.edges.forEach((e, idx) => {
        edges.push({ id: `${m.id}_E${idx}`, from: e.from, to: e.to, type: e.type || "rule", label: e.label || "", detail: `Internal link inside ${m.title}: ${e.label}`, isBridge: false });
      });
    });
    // Cross-module bridges
    if (state.bridgeFilter !== "off") {
      BRIDGES.forEach(b => {
        const fromMod = NODE_MAP[b.from].moduleId;
        const toMod = NODE_MAP[b.to].moduleId;
        if (!activeIds.has(fromMod) || !activeIds.has(toMod)) return;
        if (state.bridgeFilter === "selected" && state.selectedNodeId && b.from !== state.selectedNodeId && b.to !== state.selectedNodeId) return;
        edges.push({ id: b.id, from: b.from, to: b.to, type: "bridge", label: b.label, detail: b.detail, isBridge: true });
      });
    }
    return edges;
  }

  function computeChainHighlight(anchorId, edges) {
    if (!anchorId) return { upNodes: new Set(), downNodes: new Set(), upEdges: new Set(), downEdges: new Set() };
    const upNodes = new Set(), downNodes = new Set(), upEdges = new Set(), downEdges = new Set();

    if (state.traceFullChain) {
      // Transitive BFS upstream & downstream
      const qDown = [anchorId];
      while (qDown.length) {
        const cur = qDown.shift();
        edges.forEach(e => {
          if (e.from === cur && !downEdges.has(e.id)) {
            downEdges.add(e.id);
            if (!downNodes.has(e.to) && e.to !== anchorId) { downNodes.add(e.to); qDown.push(e.to); }
          }
        });
      }
      const qUp = [anchorId];
      while (qUp.length) {
        const cur = qUp.shift();
        edges.forEach(e => {
          if (e.to === cur && !upEdges.has(e.id)) {
            upEdges.add(e.id);
            if (!upNodes.has(e.from) && e.from !== anchorId) { upNodes.add(e.from); qUp.push(e.from); }
          }
        });
      }
    } else {
      edges.forEach(e => {
        if (e.from === anchorId) { downEdges.add(e.id); downNodes.add(e.to); }
        if (e.to === anchorId) { upEdges.add(e.id); upNodes.add(e.from); }
      });
    }
    return { upNodes, downNodes, upEdges, downEdges };
  }

  // Compute smart anchor points with port distribution so parallel lines never stack!
  function buildEdgePath(e, idx, outCounts, inCounts, outSeen, inSeen) {
    const a = layoutNodes[e.from];
    const b = layoutNodes[e.to];
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2;
    const bx = b.x + b.w / 2, by = b.y + b.h / 2;
    const dx = bx - ax, dy = by - ay;

    // Choose exit/entry sides
    let sx, sy, ex, ey, horizontal = Math.abs(dx) >= Math.abs(dy);
    const oi = (outSeen[e.from] = (outSeen[e.from] || 0) + 1);
    const oc = outCounts[e.from] || 1;
    const ii = (inSeen[e.to] = (inSeen[e.to] || 0) + 1);
    const ic = inCounts[e.to] || 1;
    const oRatio = oi / (oc + 1);
    const iRatio = ii / (ic + 1);

    if (horizontal) {
      if (dx >= 0) {
        sx = a.x + a.w; sy = a.y + a.h * oRatio;
        ex = b.x;       ey = b.y + b.h * iRatio;
      } else {
        sx = a.x;       sy = a.y + a.h * oRatio;
        ex = b.x + b.w; ey = b.y + b.h * iRatio;
      }
    } else {
      if (dy >= 0) {
        sx = a.x + a.w * oRatio; sy = a.y + a.h;
        ex = b.x + b.w * iRatio; ey = b.y;
      } else {
        sx = a.x + a.w * oRatio; sy = a.y;
        ex = b.x + b.w * iRatio; ey = b.y + b.h;
      }
    }

    let d, lx, ly;
    const laneOffset = ((idx % 5) - 2) * 14;

    if (state.routing === "curved") {
      if (horizontal) {
        const cx = (sx + ex) / 2;
        d = `M ${sx} ${sy} C ${cx} ${sy + laneOffset}, ${cx} ${ey + laneOffset}, ${ex} ${ey}`;
        lx = cx; ly = (sy + ey) / 2 + laneOffset * 0.7;
      } else {
        const cy = (sy + ey) / 2;
        d = `M ${sx} ${sy} C ${sx + laneOffset} ${cy}, ${ex + laneOffset} ${cy}, ${ex} ${ey}`;
        lx = (sx + ex) / 2 + laneOffset * 0.7; ly = cy;
      }
    } else {
      // Rounded Elbow / Metro orthogonal routing
      const r = 10;
      if (horizontal) {
        const midX = (sx + ex) / 2 + (e.isBridge ? laneOffset : 0);
        if (Math.abs(ey - sy) < 6) {
          d = `M ${sx} ${sy} L ${ex} ${ey}`;
        } else {
          const dirX1 = midX >= sx ? 1 : -1;
          const dirY = ey >= sy ? 1 : -1;
          const dirX2 = ex >= midX ? 1 : -1;
          const rr = Math.min(r, Math.abs(ey - sy) / 2, Math.abs(midX - sx) / 2, Math.abs(ex - midX) / 2);
          d = `M ${sx} ${sy} L ${midX - dirX1 * rr} ${sy} Q ${midX} ${sy} ${midX} ${sy + dirY * rr} L ${midX} ${ey - dirY * rr} Q ${midX} ${ey} ${midX + dirX2 * rr} ${ey} L ${ex} ${ey}`;
        }
        lx = midX; ly = (sy + ey) / 2;
      } else {
        const midY = (sy + ey) / 2 + (e.isBridge ? laneOffset : 0);
        if (Math.abs(ex - sx) < 6) {
          d = `M ${sx} ${sy} L ${ex} ${ey}`;
        } else {
          const dirY1 = midY >= sy ? 1 : -1;
          const dirX = ex >= sx ? 1 : -1;
          const dirY2 = ey >= midY ? 1 : -1;
          const rr = Math.min(r, Math.abs(ex - sx) / 2, Math.abs(midY - sy) / 2, Math.abs(ey - midY) / 2);
          d = `M ${sx} ${sy} L ${sx} ${midY - dirY1 * rr} Q ${sx} ${midY} ${sx + dirX * rr} ${midY} L ${ex - dirX * rr} ${midY} Q ${ex} ${midY} ${ex} ${midY + dirY2 * rr} L ${ex} ${ey}`;
        }
        lx = (sx + ex) / 2; ly = midY;
      }
    }
    return { d, sx, sy, ex, ey, lx, ly };
  }

  function svgDefs() {
    const mk = (id, color) => `
      <marker id="${id}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 11 6 L 1 10.5 z" fill="${color}" />
      </marker>`;
    return `<defs>
      ${mk("arr-rule", "#60a5fa")}
      ${mk("arr-yes", "#34d399")}
      ${mk("arr-exception", "#fb7185")}
      ${mk("arr-bridge", "#22d3ee")}
      ${mk("arr-up", "#fbbf24")}
      ${mk("arr-down", "#34d399")}
      ${mk("arr-sel", "#f8fafc")}
      ${mk("arr-wf", "#38bdf8")}
      ${mk("arr-wf-dim", "#475569")}
    </defs>`;
  }

  function renderFlowchartCanvas() {
    elWfDock.classList.remove("open");
    computeFlowchartLayout();
    renderedEdges = getActiveEdges();

    if (!layoutFrames.length) {
      elSvg.innerHTML = "";
      elNodesLayer.innerHTML = `<div style="padding:120px 60px;color:var(--text-dim);font-size:15px;">Check one or more syllabus modules in the left sidebar to render the flowchart.</div>`;
      return;
    }

    const spotlightAnchor = state.hoveredNodeId || (state.traceFullChain ? state.selectedNodeId : null);
    const hl = computeChainHighlight(spotlightAnchor, renderedEdges);
    const hasSpotlight = Boolean(spotlightAnchor);

    // 1. Render Module Frames & Nodes
    let nodesHtml = "";
    layoutFrames.forEach(f => {
      nodesHtml += `
        <div class="mod-frame" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;border-color:${f.mod.color}55;">
          <div class="mod-frame-head" style="background:linear-gradient(90deg, ${f.mod.color}22, transparent);">
            <div class="mod-frame-title"><span class="mod-dot" style="background:${f.mod.color};margin:0"></span>${esc(f.mod.title)}</div>
            <div class="mod-frame-prov">${esc(f.mod.provisions)}</div>
          </div>
        </div>`;
    });

    Object.values(layoutNodes).forEach(item => {
      const n = item.node;
      const bridgeCount = BRIDGES.filter(b => b.from === n.id || b.to === n.id).length;
      const cls = ["fc-node", `type-${n.type}`];
      if (n.id === state.selectedNodeId) cls.push("selected");
      if (hasSpotlight && n.id !== spotlightAnchor) {
        if (hl.upNodes.has(n.id)) cls.push("spotlight-up");
        else if (hl.downNodes.has(n.id)) cls.push("spotlight-down");
        else cls.push("dimmed");
      }
      nodesHtml += `
        <div class="${cls.join(" ")}" data-node="${n.id}" style="left:${item.x}px;top:${item.y}px;">
          <div class="node-top">
            <span class="node-badge">${esc(n.badge)}</span>
            <span class="node-code">${esc(n.code)}</span>
          </div>
          <div class="node-title">${esc(n.title)}</div>
          <div class="node-sum">${esc(n.summary)}</div>
          <div class="node-foot">
            <span>${n.cases.length} cases · ${n.exceptions.length} notes</span>
            ${bridgeCount ? `<span class="bridge-chip">↗ ${bridgeCount} link${bridgeCount > 1 ? "s" : ""}</span>` : ""}
          </div>
        </div>`;
    });
    elNodesLayer.innerHTML = nodesHtml;

    // 2. Render 2-Layer Haloed SVG Arrows + Port Dots + Pill Labels
    const outCounts = {}, inCounts = {}, outSeen = {}, inSeen = {};
    renderedEdges.forEach(e => {
      outCounts[e.from] = (outCounts[e.from] || 0) + 1;
      inCounts[e.to] = (inCounts[e.to] || 0) + 1;
    });

    let svgHtml = svgDefs();
    let pillsHtml = "";
    renderedEdges.forEach((e, idx) => {
      const geo = buildEdgePath(e, idx, outCounts, inCounts, outSeen, inSeen);
      const isUp = hl.upEdges.has(e.id);
      const isDown = hl.downEdges.has(e.id);
      const isSel = state.selectedEdge && state.selectedEdge.id === e.id;
      const dimmed = hasSpotlight && !isUp && !isDown && !isSel;

      let strokeCls = `edge-stroke type-${e.type}`;
      let marker = `url(#arr-${e.type})`;
      let dotColor = e.type === "yes" ? "#34d399" : e.type === "exception" ? "#fb7185" : e.type === "bridge" ? "#22d3ee" : "#60a5fa";
      if (isSel) { strokeCls += " highlight-selected"; marker = "url(#arr-sel)"; dotColor = "#f8fafc"; }
      else if (isUp) { strokeCls += " highlight-up"; marker = "url(#arr-up)"; dotColor = "#fbbf24"; }
      else if (isDown) { strokeCls += " highlight-down"; marker = "url(#arr-down)"; dotColor = "#34d399"; }
      else if (dimmed) strokeCls += " dimmed";

      svgHtml += `
        <g data-edge-id="${e.id}">
          <path class="edge-halo" d="${geo.d}" style="opacity:${dimmed ? 0.15 : 0.94}"></path>
          <path class="${strokeCls}" d="${geo.d}" marker-end="${marker}"></path>
          <path class="edge-hit" data-edge-id="${e.id}" d="${geo.d}" fill="none" stroke="transparent" stroke-width="14"></path>
          <circle cx="${geo.sx}" cy="${geo.sy}" r="3.6" fill="${dotColor}" opacity="${dimmed ? 0.18 : 1}"></circle>
        </g>`;

      const showPill = e.label && (state.showLabels === "always" || isUp || isDown || isSel);
      if (showPill) {
        const text = e.label.length > 30 ? e.label.slice(0, 29) + "…" : e.label;
        const pw = Math.max(54, text.length * 6.3 + 14);
        const pillStroke = isSel ? "#f8fafc" : isUp ? "#fbbf24" : isDown ? "#34d399" : dotColor;
        pillsHtml += `
          <g class="edge-pill-g" data-edge-id="${e.id}" opacity="${dimmed ? 0.14 : 1}">
            <rect class="edge-pill-bg" x="${geo.lx - pw / 2}" y="${geo.ly - 10}" width="${pw}" height="20" stroke="${pillStroke}"></rect>
            <text class="edge-pill-text" x="${geo.lx}" y="${geo.ly}">${esc(text)}</text>
          </g>`;
      }
    });
    elSvg.innerHTML = svgHtml + pillsHtml;

    // Wire node events
    elNodesLayer.querySelectorAll(".fc-node").forEach(el => {
      const nid = el.dataset.node;
      el.onclick = ev => {
        ev.stopPropagation();
        state.selectedNodeId = nid;
        state.selectedEdge = null;
        renderCanvas();
        renderInspector();
      };
      el.onmouseenter = () => {
        if (state.hoveredNodeId !== nid) {
          state.hoveredNodeId = nid;
          updateFlowchartSpotlightOnly();
        }
      };
      el.onmouseleave = () => {
        if (state.hoveredNodeId === nid) {
          state.hoveredNodeId = null;
          updateFlowchartSpotlightOnly();
        }
      };
    });

    // Wire edge click events
    elSvg.querySelectorAll("[data-edge-id]").forEach(el => {
      el.onclick = ev => {
        ev.stopPropagation();
        const edgeObj = renderedEdges.find(x => x.id === el.dataset.edgeId);
        if (edgeObj) {
          state.selectedEdge = edgeObj;
          renderCanvas();
          renderInspector();
        }
      };
    });
  }

  function updateFlowchartSpotlightOnly() {
    // Fast re-render on hover without re-laying out frames
    renderFlowchartCanvas();
  }

  // ---------------- EXHAUSTIVE THINKING WORKFLOW ENGINE ----------------
  function selectWorkflow(wfId) {
    const wf = WORKFLOW_BY_ID[wfId];
    if (!wf) return;
    state.activeWorkflowId = wfId;
    state.wfPath = [wf.start];
    state.wfChoices = [];
    renderAll();
    setTimeout(fitToView, 25);
  }

  function wfChooseOption(optIndex) {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
    const curId = state.wfPath[state.wfPath.length - 1];
    const curStep = wf.steps[curId];
    if (!curStep || curStep.type !== "question" || !curStep.options[optIndex]) return;
    const opt = curStep.options[optIndex];
    state.wfChoices.push({ from: curId, to: opt.next, label: opt.label, tag: opt.tag || "" });
    state.wfPath.push(opt.next);
    if (wf.steps[opt.next].type === "outcome") {
      state.tracedWorkflows.add(wf.id);
      saveTraced();
    }
    renderAll();
    panToWorkflowCurrent();
  }

  function wfUndo() {
    if (state.wfPath.length <= 1) return;
    state.wfPath.pop();
    state.wfChoices.pop();
    renderAll();
  }

  function wfReset() {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
    if (!wf) return;
    state.wfPath = [wf.start];
    state.wfChoices = [];
    renderAll();
    fitToView();
  }

  // Jump to ANY node in the tree (supports counterfactual exploration!)
  function wfJumpToNode(targetId) {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
    // BFS shortest path from wf.start to targetId
    const queue = [[wf.start, []]];
    const seen = new Set([wf.start]);
    while (queue.length) {
      const [id, choices] = queue.shift();
      if (id === targetId) {
        state.wfPath = [wf.start, ...choices.map(c => c.to)];
        state.wfChoices = choices;
        if (wf.steps[targetId].type === "outcome") {
          state.tracedWorkflows.add(wf.id);
          saveTraced();
        }
        renderAll();
        return;
      }
      const st = wf.steps[id];
      if (st && st.options) {
        st.options.forEach(opt => {
          if (!seen.has(opt.next)) {
            seen.add(opt.next);
            queue.push([opt.next, [...choices, { from: id, to: opt.next, label: opt.label, tag: opt.tag || "" }]]);
          }
        });
      }
    }
  }

  // Automatic non-overlapping tree layout for workflow DAG/tree
  let wfNodePositions = {};
  function renderWorkflowCanvas() {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
    if (!wf) return;

    const visitedSet = new Set(state.wfPath);
    const curId = state.wfPath[state.wfPath.length - 1];
    const activeEdgeKeys = new Set(state.wfChoices.map(c => `${c.from}->${c.to}`));

    // Build visible tree structure (avoid cycles if DAG shares an outcome)
    const visibleNodes = new Set();
    const treeChildren = {};
    const depths = {};
    const parents = {};

    function collectTree(id, depth) {
      if (!visibleNodes.has(id)) {
        visibleNodes.add(id);
        depths[id] = depth;
        treeChildren[id] = [];
      }
      const st = wf.steps[id];
      if (!st || !st.options) return;
      const showKids = state.wfFullTree || visitedSet.has(id);
      if (!showKids) return;
      st.options.forEach(opt => {
        if (!state.wfFullTree && !visitedSet.has(opt.next) && id !== curId) return;
        if (!visibleNodes.has(opt.next)) {
          parents[opt.next] = id;
          treeChildren[id].push(opt.next);
          collectTree(opt.next, depth + 1);
        }
      });
    }
    collectTree(wf.start, 0);

    // Leaf-based X positioning for zero overlap
    const NW = 248, NH = 96, X_GAP = 42, Y_GAP = 74;
    let leafCursor = 0;
    wfNodePositions = {};

    function assignPos(id) {
      const kids = treeChildren[id] || [];
      let cx;
      if (!kids.length) {
        cx = leafCursor * (NW + X_GAP) + NW / 2;
        leafCursor++;
      } else {
        kids.forEach(assignPos);
        const first = wfNodePositions[kids[0]];
        const last = wfNodePositions[kids[kids.length - 1]];
        cx = (first.x + last.x) / 2 + NW / 2;
      }
      wfNodePositions[id] = {
        x: cx - NW / 2 + 40,
        y: depths[id] * (NH + Y_GAP) + 34,
        w: NW, h: NH
      };
    }
    assignPos(wf.start);

    // Render Workflow Nodes
    let nodesHtml = "";
    visibleNodes.forEach(id => {
      const st = wf.steps[id];
      const pos = wfNodePositions[id];
      const isCur = id === curId;
      const isVis = visitedSet.has(id);
      const cls = ["wf-node", st.type === "outcome" ? "wf-outcome" : ""];
      if (isCur) cls.push("wf-current");
      else if (isVis) cls.push("wf-visited");
      else cls.push("wf-dim");

      nodesHtml += `
        <div class="${cls.join(" ")}" data-wf-node="${id}" style="left:${pos.x}px;top:${pos.y}px;">
          <div class="node-top">
            <span class="node-badge">${esc(st.badge)}</span>
            <span class="node-code">${esc(st.code)}</span>
          </div>
          <div class="node-title">${esc(st.title)}</div>
          <div class="node-sum">${esc(st.prompt)}</div>
        </div>`;
    });
    elNodesLayer.innerHTML = nodesHtml;

    // Render Workflow Edges (with Haloed SVG)
    let svgHtml = svgDefs();
    let pillsHtml = "";
    visibleNodes.forEach(id => {
      const st = wf.steps[id];
      if (!st.options) return;
      st.options.forEach(opt => {
        if (!visibleNodes.has(opt.next)) return;
        const a = wfNodePositions[id];
        const b = wfNodePositions[opt.next];
        const sx = a.x + a.w / 2, sy = a.y + a.h;
        const ex = b.x + b.w / 2, ey = b.y;
        const midY = (sy + ey) / 2;
        const d = `M ${sx} ${sy} C ${sx} ${midY}, ${ex} ${midY}, ${ex} ${ey}`;
        const active = activeEdgeKeys.has(`${id}->${opt.next}`);
        const isNextOpt = id === curId;
        const strokeCls = active ? "edge-stroke type-wf-active" : (isNextOpt ? "edge-stroke type-yes" : "edge-stroke type-wf-dim");
        const marker = active ? "url(#arr-wf)" : (isNextOpt ? "url(#arr-yes)" : "url(#arr-wf-dim)");

        svgHtml += `
          <g>
            <path class="edge-halo" d="${d}" style="opacity:${active || isNextOpt ? 0.92 : 0.25}"></path>
            <path class="${strokeCls}" d="${d}" marker-end="${marker}"></path>
          </g>`;

        const pillText = (opt.tag || opt.label).slice(0, 26);
        const pw = Math.max(58, pillText.length * 6.2 + 14);
        const lx = (sx + ex) / 2, ly = midY;
        pillsHtml += `
          <g opacity="${active || isNextOpt ? 1 : 0.45}">
            <rect class="edge-pill-bg" x="${lx - pw / 2}" y="${ly - 9}" width="${pw}" height="18" stroke="${active ? "#38bdf8" : (isNextOpt ? "#34d399" : "#475569")}"></rect>
            <text class="edge-pill-text" x="${lx}" y="${ly}">${esc(pillText)}</text>
          </g>`;
      });
    });
    elSvg.innerHTML = svgHtml + pillsHtml;

    elNodesLayer.querySelectorAll(".wf-node").forEach(el => {
      el.onclick = ev => { ev.stopPropagation(); wfJumpToNode(el.dataset.wfNode); };
    });

    // Render Docked Decision Prompt Card
    const curStep = wf.steps[curId];
    elWfDock.classList.add("open");
    if (curStep.type === "question") {
      elWfDock.innerHTML = `
        <div class="wf-prompt-head">
          <span class="ins-code">${esc(curStep.badge)} · ${esc(curStep.code)}</span>
          <span style="font-size:11px;color:var(--text-muted)">Press keys <strong>1–${curStep.options.length}</strong> to answer · <strong>Backspace</strong> to undo</span>
        </div>
        <div class="wf-prompt-q">${esc(curStep.title)}</div>
        <div class="wf-prompt-desc">${esc(curStep.prompt)}</div>
        <div class="wf-options-grid">
          ${curStep.options.map((o, i) => `
            <button class="wf-opt-btn" data-opt="${i}">
              <span class="wf-opt-key">${i + 1}</span>
              <div>
                <div class="wf-opt-text">${esc(o.label)}</div>
                ${o.tag ? `<span class="wf-opt-tag">${esc(o.tag)}</span>` : ""}
              </div>
            </button>`).join("")}
        </div>`;
      elWfDock.querySelectorAll(".wf-opt-btn").forEach(btn => {
        btn.onclick = () => wfChooseOption(Number(btn.dataset.opt));
      });
    } else {
      elWfDock.innerHTML = `
        <div class="wf-prompt-head">
          <span class="ins-code" style="background:rgba(52,211,153,.2);color:#6ee7b7">${esc(curStep.badge)} · ${esc(curStep.code)}</span>
          <div style="display:flex;gap:6px;">
            <button class="mini-btn" id="dockUndo">↶ Test Another Branch</button>
            <button class="mini-btn" id="dockReset">↺ Start Over</button>
          </div>
        </div>
        <div class="wf-prompt-q" style="color:#6ee7b7">${esc(curStep.title)}</div>
        <div class="wf-prompt-desc" style="margin-bottom:0">${esc(curStep.prompt)}</div>`;
      $("dockUndo").onclick = wfUndo;
      $("dockReset").onclick = wfReset;
    }
  }

  function panToWorkflowCurrent() {
    const curId = state.wfPath[state.wfPath.length - 1];
    const pos = wfNodePositions[curId];
    if (!pos) return;
    const rect = elStage.getBoundingClientRect();
    state.tx = rect.width / 2 - (pos.x + pos.w / 2) * state.scale;
    state.ty = (rect.height - 190) / 2 - (pos.y + pos.h / 2) * state.scale;
    applyTransform();
  }

  // ---------------- RIGHT INSPECTOR / ALAC DOSSIER ----------------
  function renderInspector() {
    if (state.mode === "flowchart") {
      if (state.selectedEdge) {
        const e = state.selectedEdge;
        const fromN = NODE_MAP[e.from];
        const toN = NODE_MAP[e.to];
        elInsHead.innerHTML = `<span class="sidebar-title">${e.isBridge ? "⚡ Cross-Module Bridge" : "→ Provision Link"}</span>`;
        elInsBody.innerHTML = `
          <div class="ins-badge-row"><span class="ins-code">${esc(fromN.moduleId)} → ${esc(toN.moduleId)}</span></div>
          <div class="ins-title">${esc(e.label || "Doctrinal Connection")}</div>
          <div class="ins-summary">${esc(e.detail)}</div>
          <div>
            <div class="ins-sec-title">Connected Provisions</div>
            <div class="portal-card" id="jumpFrom"><div class="portal-card-top">From: ${esc(fromN.code)} · ${esc(fromN.title)}</div><div class="portal-card-sub">${esc(fromN.module.title)}</div></div>
            <div class="portal-card" id="jumpTo"><div class="portal-card-top">To: ${esc(toN.code)} · ${esc(toN.title)}</div><div class="portal-card-sub">${esc(toN.module.title)}</div></div>
          </div>`;
        $("jumpFrom").onclick = () => focusNode(fromN.id);
        $("jumpTo").onclick = () => focusNode(toN.id);
        return;
      }

      const n = NODE_MAP[state.selectedNodeId];
      if (!n) {
        elInsHead.innerHTML = `<span class="sidebar-title">Provision Inspector</span>`;
        elInsBody.innerHTML = `<div style="color:var(--text-dim);line-height:1.5">Click any <strong>★ START</strong> provision, rule node, or glowing arrow on the canvas to inspect its statutory rules, exceptions, cases, and cross-module interactions.</div>`;
        return;
      }

      const bridges = BRIDGES.filter(b => b.from === n.id || b.to === n.id);
      elInsHead.innerHTML = `<span class="sidebar-title">${esc(n.moduleId)} · Provision Inspector</span>`;
      elInsBody.innerHTML = `
        <div class="ins-badge-row">
          <span class="ins-code">${esc(n.code)}</span>
          <span class="node-badge">${esc(n.badge)}</span>
        </div>
        <div class="ins-title">${esc(n.title)}</div>
        <div class="ins-summary">${esc(n.summary)}</div>
        <div>
          <div class="ins-sec-title">Exceptions & Exam Traps (${n.exceptions.length})</div>
          <ul class="exc-list">${n.exceptions.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div>
          <div class="ins-sec-title">Controlling Jurisprudence (${n.cases.length})</div>
          <div class="case-chips">${n.cases.map(c => `<span class="case-chip">${esc(c)}</span>`).join("")}</div>
        </div>
        ${bridges.length ? `
          <div>
            <div class="ins-sec-title">Cross-Module Interactions (${bridges.length})</div>
            ${bridges.map(b => {
              const targetId = b.from === n.id ? b.to : b.from;
              const target = NODE_MAP[targetId];
              const dir = b.from === n.id ? "↗ Leads to" : "↙ Triggered by";
              return `<div class="portal-card" data-jump="${targetId}">
                <div class="portal-card-top">${dir} ${esc(target.moduleId)}: ${esc(b.label)}</div>
                <div class="portal-card-sub">${esc(b.detail)}</div>
              </div>`;
            }).join("")}
          </div>` : ""}`;

      elInsBody.querySelectorAll("[data-jump]").forEach(el => {
        el.onclick = () => focusNode(el.dataset.jump);
      });
    } else {
      // WORKFLOW MODE: Live ALAC & Issue-Spotting Dossier
      const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
      const curId = state.wfPath[state.wfPath.length - 1];
      const curStep = wf.steps[curId];

      // Aggregate unique provisions & cases across current reasoning trail
      const provSet = new Set();
      const caseSet = new Set();
      state.wfPath.forEach(pid => {
        const s = wf.steps[pid];
        (s.provisions || []).forEach(p => provSet.add(p));
        (s.cases || []).forEach(c => caseSet.add(c));
      });

      elInsHead.innerHTML = `<span class="sidebar-title">Live ALAC Dossier</span><span class="ins-code">${wf.id}</span>`;
      elInsBody.innerHTML = `
        <div class="ins-title">${esc(wf.title)}</div>
        <div>
          <div class="ins-sec-title">Reasoning Trail (${state.wfPath.length} step${state.wfPath.length > 1 ? "s" : ""})</div>
          ${state.wfPath.map((pid, idx) => {
            const st = wf.steps[pid];
            const choice = state.wfChoices[idx];
            return `<div class="trail-item">
              <div style="font-weight:700;color:#f1f5f9">${idx + 1}. ${esc(st.title)}</div>
              ${choice ? `<div class="trail-choice">↳ ${esc(choice.label)}</div>` : ""}
            </div>`;
          }).join("")}
        </div>
        ${curStep.trap ? `<div class="trap-box"><strong>⚠️ Exam / Bar Trap:</strong> ${esc(curStep.trap)}</div>` : ""}
        <div>
          <div class="ins-sec-title">★ Applicable Provisions (${provSet.size})</div>
          <div class="case-chips">${[...provSet].map(p => `<span class="prov-chip">${esc(p)}</span>`).join("")}</div>
        </div>
        <div>
          <div class="ins-sec-title">Controlling Jurisprudence (${caseSet.size})</div>
          <div class="case-chips">${[...caseSet].map(c => `<span class="case-chip">${esc(c)}</span>`).join("")}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;margin-top:4px;">
          <button class="action-btn primary" id="btnOpenLinkedMods">🔗 Open Linked Modules (${wf.linkedModules.join(", ")})</button>
          <button class="action-btn secondary" id="btnCopyAlac">📋 Copy ALAC Outline</button>
        </div>`;

      $("btnOpenLinkedMods").onclick = () => {
        state.checkedModules = new Set(wf.linkedModules);
        state.selectedNodeId = MODULE_BY_ID[wf.linkedModules[0]].nodes[0].id;
        setMode("flowchart");
      };
      $("btnCopyAlac").onclick = () => {
        const lines = [
          `ALAC OUTLINE — ${wf.title}`,
          `========================================`,
          `ANSWER / CONCLUSION: ${curStep.title}`,
          ``,
          `LEGAL BASIS:`,
          `• Provisions: ${[...provSet].join("; ")}`,
          `• Jurisprudence: ${[...caseSet].join("; ")}`,
          ``,
          `APPLICATION / REASONING PATH:`,
          ...state.wfPath.map((pid, i) => {
            const s = wf.steps[pid];
            const ch = state.wfChoices[i];
            return `${i + 1}. ${s.title}${ch ? " => " + ch.label : ""}`;
          }),
          ``,
          `ANALYSIS: ${curStep.prompt}`,
          curStep.trap ? `\nEXAM TRAP: ${curStep.trap}` : ""
        ].join("\n");
        navigator.clipboard.writeText(lines).then(() => {
          $("btnCopyAlac").textContent = "✓ Copied ALAC to Clipboard!";
          setTimeout(() => { if ($("btnCopyAlac")) $("btnCopyAlac").textContent = "📋 Copy ALAC Outline"; }, 1800);
        });
      };
    }
  }

  // ---------------- DYNAMIC JURISPRUDENCE TIMELINE ----------------
  function getTimelineItems() {
    const modIds = state.mode === "flowchart"
      ? [...state.checkedModules]
      : (WORKFLOW_BY_ID[state.activeWorkflowId]?.linkedModules || []);
    const items = [];
    modIds.forEach(mid => {
      const m = MODULE_BY_ID[mid];
      if (!m) return;
      m.timeline.forEach(t => items.push({ ...t, moduleId: m.id, color: m.color }));
    });
    items.sort((a, b) => a.year - b.year);
    return items;
  }

  function renderTimeline() {
    const items = getTimelineItems();
    elTlCount.textContent = `${items.length} landmark cases (${items.length ? items[0].year + "–" + items[items.length - 1].year : "none"})`;
    elTlTrack.innerHTML = items.map((t, i) => `
      <div class="tl-card ${i === state.tlIndex ? "active" : ""}" data-tl-idx="${i}" data-tl-node="${t.node}">
        <div class="tl-top">
          <span class="tl-year">${t.year} · ${t.moduleId}</span>
        </div>
        <div class="tl-case" title="${esc(t.case)}">${esc(t.case)}</div>
        <div class="tl-doc" title="${esc(t.doctrine)}">${esc(t.doctrine)}</div>
      </div>`).join("") || `<div style="color:var(--text-muted);font-size:12px;">Select modules to view chronological jurisprudence evolution.</div>`;

    elTlTrack.querySelectorAll(".tl-card").forEach(card => {
      card.onclick = () => {
        state.tlIndex = Number(card.dataset.tlIdx);
        focusNode(card.dataset.tlNode, true);
        renderTimeline();
      };
    });
  }

  function stopTimelinePlay() {
    if (state.tlTimer) { clearInterval(state.tlTimer); state.tlTimer = null; }
    state.tlPlaying = false;
    const btn = $("btnTlPlay");
    if (btn) btn.textContent = "▶ Play Evolution";
  }

  function toggleTimelinePlay() {
    if (state.tlPlaying) { stopTimelinePlay(); return; }
    const items = getTimelineItems();
    if (!items.length) return;
    if (state.mode !== "flowchart") setMode("flowchart");
    state.tlPlaying = true;
    $("btnTlPlay").textContent = "⏸ Pause";
    const step = () => {
      const list = getTimelineItems();
      if (!list.length) { stopTimelinePlay(); return; }
      state.tlIndex = (state.tlIndex + 1) % list.length;
      const cur = list[state.tlIndex];
      focusNode(cur.node, true);
      renderTimeline();
      const card = elTlTrack.querySelector(`[data-tl-idx="${state.tlIndex}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    };
    step();
    state.tlTimer = setInterval(step, 2600);
  }

  // ---------------- FOCUS / PAN / ZOOM ----------------
  function focusNode(nodeId, pulse = true) {
    const info = NODE_MAP[nodeId];
    if (!info) return;
    if (state.mode !== "flowchart") state.mode = "flowchart";
    state.checkedModules.add(info.moduleId);
    state.selectedNodeId = nodeId;
    state.selectedEdge = null;
    document.querySelectorAll(".mode-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === "flowchart"));
    renderAll();

    const pos = layoutNodes[nodeId];
    if (pos) {
      const rect = elStage.getBoundingClientRect();
      state.scale = Math.max(0.82, Math.min(1.05, state.scale));
      state.tx = rect.width / 2 - (pos.x + pos.w / 2) * state.scale;
      state.ty = rect.height / 2 - (pos.y + pos.h / 2) * state.scale;
      applyTransform();
      if (pulse) {
        const el = elNodesLayer.querySelector(`[data-node="${nodeId}"]`);
        if (el) { el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); }
      }
    }
  }

  function fitToView() {
    const rect = elStage.getBoundingClientRect();
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    if (state.mode === "flowchart") {
      if (!layoutFrames.length) return;
      layoutFrames.forEach(f => {
        minX = Math.min(minX, f.x); minY = Math.min(minY, f.y);
        maxX = Math.max(maxX, f.x + f.w); maxY = Math.max(maxY, f.y + f.h);
      });
    } else {
      const vals = Object.values(wfNodePositions);
      if (!vals.length) return;
      vals.forEach(p => {
        minX = Math.min(minX, p.x); minY = Math.min(minY, p.y);
        maxX = Math.max(maxX, p.x + p.w); maxY = Math.max(maxY, p.y + p.h);
      });
    }
    const contentW = Math.max(300, maxX - minX + 60);
    const availH = state.mode === "workflow" ? Math.max(240, rect.height - 230) : rect.height - 90;
    const contentH = Math.max(200, maxY - minY + 60);
    state.scale = Math.max(0.32, Math.min(1.0, Math.min((rect.width - 40) / contentW, availH / contentH)));
    state.tx = (rect.width - (maxX - minX) * state.scale) / 2 - minX * state.scale;
    state.ty = 56 + (availH - (maxY - minY) * state.scale) / 2 - minY * state.scale;
    applyTransform();
  }

  function zoomBy(factor) {
    const rect = elStage.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height / 2;
    const next = Math.max(0.28, Math.min(1.8, state.scale * factor));
    const ratio = next / state.scale;
    state.tx = cx - (cx - state.tx) * ratio;
    state.ty = cy - (cy - state.ty) * ratio;
    state.scale = next;
    applyTransform();
  }

  // Drag-to-pan & Wheel zoom
  let dragStart = null;
  elStage.addEventListener("mousedown", ev => {
    if (ev.target.closest(".fc-node, .wf-node, .canvas-toolbar, .wf-prompt-dock, .edge-pill-g, .edge-hit")) return;
    dragStart = { x: ev.clientX - state.tx, y: ev.clientY - state.ty };
    elStage.classList.add("dragging");
  });
  window.addEventListener("mousemove", ev => {
    if (!dragStart) return;
    state.tx = ev.clientX - dragStart.x;
    state.ty = ev.clientY - dragStart.y;
    applyTransform();
  });
  window.addEventListener("mouseup", () => {
    dragStart = null;
    elStage.classList.remove("dragging");
  });
  elStage.addEventListener("wheel", ev => {
    ev.preventDefault();
    const rect = elStage.getBoundingClientRect();
    const mx = ev.clientX - rect.left, my = ev.clientY - rect.top;
    const factor = ev.deltaY < 0 ? 1.1 : 0.91;
    const next = Math.max(0.28, Math.min(1.8, state.scale * factor));
    const ratio = next / state.scale;
    state.tx = mx - (mx - state.tx) * ratio;
    state.ty = my - (my - state.ty) * ratio;
    state.scale = next;
    applyTransform();
  }, { passive: false });

  // ---------------- GLOBAL SEARCH ----------------
  function runSearch(q) {
    const term = q.trim().toLowerCase();
    if (!term) { elSearchRes.classList.remove("open"); return; }
    const hits = [];
    // Nodes & cases
    Object.values(NODE_MAP).forEach(n => {
      const hay = `${n.code} ${n.title} ${n.summary} ${n.cases.join(" ")} ${n.exceptions.join(" ")}`.toLowerCase();
      if (hay.includes(term)) {
        hits.push({ kind: "node", id: n.id, tag: n.moduleId, title: `${n.code} — ${n.title}`, sub: n.cases.slice(0, 3).join(" · ") });
      }
    });
    // Workflows
    WORKFLOWS.forEach(w => {
      const hay = `${w.id} ${w.title} ${w.subtitle} ${JSON.stringify(w.steps)}`.toLowerCase();
      if (hay.includes(term)) {
        hits.push({ kind: "wf", id: w.id, tag: "WORKFLOW", title: w.title, sub: w.subtitle });
      }
    });

    elSearchRes.innerHTML = hits.slice(0, 14).map(h => `
      <div class="search-item" data-kind="${h.kind}" data-id="${h.id}">
        <div class="search-item-top">
          <span class="search-item-title">${esc(h.title)}</span>
          <span class="search-item-tag">${esc(h.tag)}</span>
        </div>
        <div class="search-item-sub">${esc(h.sub)}</div>
      </div>`).join("") || `<div class="search-item"><span class="search-item-sub">No matching provision, case, or workflow.</span></div>`;
    elSearchRes.classList.add("open");

    elSearchRes.querySelectorAll(".search-item[data-id]").forEach(el => {
      el.onclick = () => {
        elSearchRes.classList.remove("open");
        elSearch.value = "";
        if (el.dataset.kind === "node") focusNode(el.dataset.id, true);
        else { state.activeWorkflowId = el.dataset.id; state.wfPath = [WORKFLOW_BY_ID[el.dataset.id].start]; state.wfChoices = []; setMode("workflow"); }
      };
    });
  }

  elSearch.addEventListener("input", () => runSearch(elSearch.value));
  document.addEventListener("click", ev => {
    if (!ev.target.closest(".search-wrap")) elSearchRes.classList.remove("open");
  });

  // ---------------- KEYBOARD SHORTCUTS ----------------
  document.addEventListener("keydown", ev => {
    if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (ev.key === "/") { ev.preventDefault(); elSearch.focus(); return; }
    if (state.mode === "workflow") {
      if (["1", "2", "3", "4"].includes(ev.key)) { wfChooseOption(Number(ev.key) - 1); }
      else if (ev.key === "Backspace") { ev.preventDefault(); wfUndo(); }
    }
  });

  // ---------------- MASTER RENDER ----------------
  function renderCanvas() {
    if (state.mode === "flowchart") renderFlowchartCanvas();
    else renderWorkflowCanvas();
    applyTransform();
  }

  function renderAll() {
    renderSidebar();
    renderToolbar();
    renderCanvas();
    renderInspector();
    renderTimeline();
  }

  // Wire static topbar & timeline buttons
  document.querySelectorAll(".mode-tab").forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.mode);
  });
  $("btnTlPlay").onclick = toggleTimelinePlay;
  $("btnTlCollapse").onclick = () => {
    state.tlCollapsed = !state.tlCollapsed;
    elTlDock.classList.toggle("collapsed", state.tlCollapsed);
    elWorkspace.classList.toggle("timeline-collapsed", state.tlCollapsed);
    $("btnTlCollapse").textContent = state.tlCollapsed ? "▲ Expand" : "▼ Collapse";
  };

  // Init
  renderAll();
  setTimeout(fitToView, 60);
})();
