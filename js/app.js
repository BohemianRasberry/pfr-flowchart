/* PFR Premise-Driven Flowchart & Exhaustive Thinking Workflow Atlas Engine (v3)
   - Every Flowchart starts at a Root Premise Question -> Intermediate Sub-Questions -> Terminal Answer Leaves ONLY
   - Automatic Non-Overlapping Tree Layout (Top-Down or Left-Right) inside Checkbox-Selected Module Frames
   - Interactive Step-Through Branch Buttons + Optional Drill Mode (Hide Terminal Answers Until Reached)
   - 2-Layer Haloed SVG Arrows (Elbow/Metro & Curved), Hover Spotlight & Transitive Full-Chain Tracer
   - 12 Exhaustive Multi-Layer Thinking Workflows + Dynamic Chronological Jurisprudence Timeline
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

  const isAnswerNode = n => n && n.type && n.type.startsWith("answer-");
  const isQuestionNode = n => n && (n.type === "root-question" || n.type === "question");

  // ---------------- STATE ----------------
  const state = {
    mode: "flowchart", // "flowchart" | "workflow"
    checkedModules: new Set(["M07", "M10"]), // Default showcase: "Is there absolute divorce in the PH?" × Property
    selectedNodeId: "M07_Q1",
    selectedEdge: null,
    orientation: "TD", // "TD" (Top-Down) | "LR" (Left-Right)
    routing: "elbow",  // "elbow" | "curved"
    bridgeFilter: "all", // "all" | "selected" | "off"
    showLabels: "always", // "always" | "hover"
    traceFullChain: true,
    drillMode: false, // Hide terminal answer leaves until stepped into!
    revealedLeaves: new Set(),
    hoveredNodeId: null,
    // Pan & Zoom
    scale: 0.85,
    tx: 40,
    ty: 56,
    // Workflow mode state
    activeWorkflowId: "W06",
    wfPath: ["s1"],
    wfChoices: [],
    wfFullTree: true,
    wfFilterText: "",
    tracedWorkflows: new Set(JSON.parse(localStorage.getItem("pfr_traced_wf") || "[]")),
    // Timeline
    tlCollapsed: false,
    tlPlaying: false,
    tlIndex: -1,
    tlTimer: null
  };

  let layoutNodes = {};   // id -> {x, y, w, h, node, mod}
  let layoutFrames = [];  // [{mod, x, y, w, h}]
  let renderedEdges = []; // [{id, from, to, type, label, detail, isBridge}]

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
          <span class="sidebar-title">Premise Flowcharts (${state.checkedModules.size}/16)</span>
          <div style="display:flex;gap:4px;">
            <button class="mini-btn" id="btnAllMods">All</button>
            <button class="mini-btn" id="btnClearMods">Clear</button>
          </div>
        </div>
        <div class="preset-row">
          <button class="preset-pill" data-preset="divorce">Divorce × Property &amp; Registry</button>
          <button class="preset-pill" data-preset="void_prop">Void/Voidable × Property</button>
          <button class="preset-pill" data-preset="filiation">Filiation × PA &amp; Support</button>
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
                <div class="mod-premise">“${esc(m.premise)}”</div>
                <div class="mod-prov">${esc(m.provisions)}</div>
              </div>
            </label>`;
        });
        html += `</div>`;
      });
      elSidebarBody.innerHTML = html;
      elSidebarBody.querySelectorAll("input[data-mod]").forEach(cb => {
        cb.onchange = () => {
          if (cb.checked) {
            state.checkedModules.add(cb.dataset.mod);
            // Select the newly checked module's root question if nothing selected
            const root = MODULE_BY_ID[cb.dataset.mod]?.nodes.find(n => n.type === "root-question");
            if (root) state.selectedNodeId = root.id;
          } else {
            state.checkedModules.delete(cb.dataset.mod);
          }
          state.selectedEdge = null;
          renderAll();
          fitToView();
        };
      });
    } else {
      elSidebarHead.innerHTML = `
        <div class="sidebar-head-row">
          <span class="sidebar-title">Thinking Workflows (${state.tracedWorkflows.size}/${WORKFLOWS.length} Traced)</span>
        </div>
        <input id="wfFilterInput" class="search-input" style="padding:6px 10px;" placeholder="Filter workflows (e.g. Divorce, Art. 36)..." value="${esc(state.wfFilterText)}"/>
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
      divorce: { mods: ["M07", "M10", "M16"], focus: "M07_Q1" },
      void_prop: { mods: ["M05", "M06", "M10", "M11"], focus: "M05_Q1" },
      filiation: { mods: ["M13", "M14", "M15"], focus: "M13_Q1" },
      prelim: { mods: ["M01", "M02", "M04"], focus: "M01_Q1" }
    };
    const cfg = map[name] || map.divorce;
    state.checkedModules = new Set(cfg.mods);
    state.selectedNodeId = cfg.focus;
    state.selectedEdge = null;
    renderAll();
    fitToView();
  }

  // ---------------- TOOLBAR ----------------
  function renderToolbar() {
    if (state.mode === "flowchart") {
      elToolbar.innerHTML = `
        <div class="toolbar-group">
          <button class="tb-btn ${state.orientation === "TD" ? "active" : ""}" id="tbTD">⬇ Top-Down</button>
          <button class="tb-btn ${state.orientation === "LR" ? "active" : ""}" id="tbLR">➡ Left-Right</button>
          <span class="tb-sep"></span>
          <button class="tb-btn ${state.routing === "elbow" ? "active" : ""}" id="tbElbow">⤴ Elbow</button>
          <button class="tb-btn ${state.routing === "curved" ? "active" : ""}" id="tbCurved">〰 Curved</button>
          <span class="tb-sep"></span>
          <button class="tb-btn ${state.bridgeFilter === "all" ? "active" : ""}" id="tbBrAll">Bridges: All</button>
          <button class="tb-btn ${state.bridgeFilter === "selected" ? "active" : ""}" id="tbBrSel">Sel</button>
          <button class="tb-btn ${state.bridgeFilter === "off" ? "active" : ""}" id="tbBrOff">Off</button>
          <span class="tb-sep"></span>
          <button class="tb-btn ${state.showLabels === "always" ? "active" : ""}" id="tbLblToggle">🏷 ${state.showLabels === "always" ? "Labels: On" : "Hover"}</button>
          <button class="tb-btn ${state.traceFullChain ? "active" : ""}" id="tbChainToggle">⚡ Chain: ${state.traceFullChain ? "ON" : "OFF"}</button>
          <button class="tb-btn ${state.drillMode ? "warn-active" : ""}" id="tbDrillToggle">🙈 Drill Mode: ${state.drillMode ? "ON" : "OFF"}</button>
        </div>
        <div class="toolbar-group">
          <button class="tb-btn" id="tbZoomOut">−</button>
          <button class="tb-btn" id="tbFit">Fit</button>
          <button class="tb-btn" id="tbZoomIn">+</button>
        </div>`;
      $("tbTD").onclick = () => { state.orientation = "TD"; renderCanvas(); renderToolbar(); fitToView(); };
      $("tbLR").onclick = () => { state.orientation = "LR"; renderCanvas(); renderToolbar(); fitToView(); };
      $("tbElbow").onclick = () => { state.routing = "elbow"; renderCanvas(); renderToolbar(); };
      $("tbCurved").onclick = () => { state.routing = "curved"; renderCanvas(); renderToolbar(); };
      $("tbBrAll").onclick = () => { state.bridgeFilter = "all"; renderCanvas(); renderToolbar(); };
      $("tbBrSel").onclick = () => { state.bridgeFilter = "selected"; renderCanvas(); renderToolbar(); };
      $("tbBrOff").onclick = () => { state.bridgeFilter = "off"; renderCanvas(); renderToolbar(); };
      $("tbLblToggle").onclick = () => { state.showLabels = state.showLabels === "always" ? "hover" : "always"; renderCanvas(); renderToolbar(); };
      $("tbChainToggle").onclick = () => { state.traceFullChain = !state.traceFullChain; renderCanvas(); renderToolbar(); };
      $("tbDrillToggle").onclick = () => {
        state.drillMode = !state.drillMode;
        if (state.drillMode) state.revealedLeaves.clear();
        renderCanvas(); renderInspector(); renderToolbar();
      };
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

  // ---------------- AUTOMATIC QUESTION-TREE LAYOUT PER MODULE ----------------
  function layoutModuleTree(mod) {
    const NW = 256, NH = 118;
    const GAP_X = state.orientation === "TD" ? 36 : 84;
    const GAP_Y = state.orientation === "TD" ? 72 : 30;
    const PAD_X = 28, PAD_TOP = 60, PAD_BOT = 28;

    const root = mod.nodes.find(n => n.type === "root-question") || mod.nodes[0];
    const adj = {};
    mod.nodes.forEach(n => { adj[n.id] = []; });
    mod.edges.forEach(e => { if (adj[e.from]) adj[e.from].push(e.to); });

    // Compute longest-path depth from root (handles DAG diamonds gracefully) + spanning tree for leaf centering
    const depth = { [root.id]: 0 };
    const treeKids = {};
    const visited = new Set([root.id]);
    const queue = [root.id];

    while (queue.length) {
      const u = queue.shift();
      treeKids[u] = [];
      (adj[u] || []).forEach(v => {
        depth[v] = Math.max(depth[v] || 0, depth[u] + 1);
        if (!visited.has(v)) {
          visited.add(v);
          treeKids[u].push(v);
          queue.push(v);
        }
      });
    }

    // Assign primary-axis / cross-axis coordinates via leaf-slot centering
    let leafSlot = 0;
    const localPos = {}; // id -> {x, y}

    function place(u) {
      const kids = treeKids[u] || [];
      let centerSlot;
      if (!kids.length) {
        centerSlot = leafSlot;
        leafSlot += 1;
      } else {
        kids.forEach(place);
        const first = localPos[kids[0]].slot;
        const last = localPos[kids[kids.length - 1]].slot;
        centerSlot = (first + last) / 2;
      }
      localPos[u] = { slot: centerSlot, depth: depth[u] || 0 };
    }
    place(root.id);

    // Convert (slot, depth) to (x, y) in TD or LR orientation
    let maxX = 0, maxY = 0;
    const relCoords = {};
    mod.nodes.forEach(n => {
      const p = localPos[n.id] || { slot: 0, depth: 0 };
      let rx, ry;
      if (state.orientation === "TD") {
        rx = PAD_X + p.slot * (NW + GAP_X);
        ry = PAD_TOP + p.depth * (NH + GAP_Y);
      } else {
        rx = PAD_X + p.depth * (NW + GAP_X);
        ry = PAD_TOP + p.slot * (NH + GAP_Y);
      }
      relCoords[n.id] = { rx, ry };
      maxX = Math.max(maxX, rx + NW);
      maxY = Math.max(maxY, ry + NH);
    });

    return {
      mod,
      w: maxX + PAD_X,
      h: maxY + PAD_BOT,
      nw: NW,
      nh: NH,
      relCoords
    };
  }

  function computeFlowchartLayout() {
    layoutNodes = {};
    layoutFrames = [];
    const activeMods = MODULES.filter(m => state.checkedModules.has(m.id));
    if (!activeMods.length) return;

    const built = activeMods.map(layoutModuleTree);
    const MOD_GAP_X = 98, MOD_GAP_Y = 86;
    const COLS_PER_ROW = activeMods.length <= 2 ? activeMods.length : 2;

    let curY = 24;
    for (let i = 0; i < built.length; i += COLS_PER_ROW) {
      const rowSlice = built.slice(i, i + COLS_PER_ROW);
      const rowH = Math.max(...rowSlice.map(r => r.h));
      let curX = 24;
      rowSlice.forEach(item => {
        layoutFrames.push({ mod: item.mod, x: curX, y: curY, w: item.w, h: item.h });
        item.mod.nodes.forEach(n => {
          const rc = item.relCoords[n.id];
          layoutNodes[n.id] = {
            x: curX + rc.rx,
            y: curY + rc.ry,
            w: item.nw,
            h: item.nh,
            node: n,
            mod: item.mod
          };
        });
        curX += item.w + MOD_GAP_X;
      });
      curY += rowH + MOD_GAP_Y;
    }
  }

  function getActiveEdges() {
    const edges = [];
    const activeIds = state.checkedModules;
    MODULES.forEach(m => {
      if (!activeIds.has(m.id)) return;
      m.edges.forEach((e, idx) => {
        edges.push({
          id: `${m.id}_E${idx}`,
          from: e.from,
          to: e.to,
          type: e.type || "rule",
          label: e.label || "",
          detail: `Decision branch inside ${m.title}: ${e.label}`,
          isBridge: false
        });
      });
    });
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

  function buildEdgePath(e, idx, outCounts, inCounts, outSeen, inSeen) {
    const a = layoutNodes[e.from];
    const b = layoutNodes[e.to];
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2;
    const bx = b.x + b.w / 2, by = b.y + b.h / 2;
    const dx = bx - ax, dy = by - ay;

    // For internal tree edges, prefer orientation axis (vertical for TD, horizontal for LR)
    let horizontal = e.isBridge ? (Math.abs(dx) >= Math.abs(dy)) : (state.orientation === "LR");
    const oi = (outSeen[e.from] = (outSeen[e.from] || 0) + 1);
    const oc = outCounts[e.from] || 1;
    const ii = (inSeen[e.to] = (inSeen[e.to] || 0) + 1);
    const ic = inCounts[e.to] || 1;
    const oRatio = oi / (oc + 1);
    const iRatio = ii / (ic + 1);

    let sx, sy, ex, ey;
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
    const laneOffset = e.isBridge ? (((idx % 5) - 2) * 16) : 0;

    if (state.routing === "curved") {
      if (horizontal) {
        const cx = (sx + ex) / 2;
        d = `M ${sx} ${sy} C ${cx} ${sy + laneOffset}, ${cx} ${ey + laneOffset}, ${ex} ${ey}`;
        lx = cx; ly = (sy + ey) / 2 + laneOffset * 0.65;
      } else {
        const cy = (sy + ey) / 2;
        d = `M ${sx} ${sy} C ${sx + laneOffset} ${cy}, ${ex + laneOffset} ${cy}, ${ex} ${ey}`;
        lx = (sx + ex) / 2 + laneOffset * 0.65; ly = cy;
      }
    } else {
      const r = 10;
      if (horizontal) {
        const midX = (sx + ex) / 2 + laneOffset;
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
        const midY = (sy + ey) / 2 + laneOffset;
        if (Math.abs(ex - sx) < 6) {
          d = `M ${sx} ${sy} L ${ex} ${ey}`;
        } else {
          const dirY1 = midY >= sy ? 1 : -1;
          const dirX = ex >= sx ? 1 : -1;
          const dirY2 = ey >= midY ? 1 : -1;
          const rr = Math.min(r, Math.abs(ex - sx) / 2, Math.abs(midY - sy) / 2, Math.abs(ey - midY) / 2);
          d = `M ${sx} ${sy} L ${sx} ${midY - dirY1 * rr} Q ${sx} ${midY} ${sx + dirX * rr} ${midY} L ${ex - dirX * rr} ${midY} Q ${ex} ${midY} ${ex} ${midY + dirY2 * rr} L ${ex} ${ey}`;
        }
        // Position pill cleanly on the destination vertical leg when branching widely so sibling labels never overlap!
        lx = e.isBridge ? (sx + ex) / 2 : ex;
        ly = e.isBridge ? midY : (midY + ey) / 2;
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
      elNodesLayer.innerHTML = `<div style="padding:120px 60px;color:var(--text-dim);font-size:15px;">Check one or more Premise Flowcharts in the left sidebar to render the decision tree.</div>`;
      return;
    }

    const spotlightAnchor = state.hoveredNodeId || (state.traceFullChain ? state.selectedNodeId : null);
    const hl = computeChainHighlight(spotlightAnchor, renderedEdges);
    const hasSpotlight = Boolean(spotlightAnchor);

    // 1. Module Frames
    let nodesHtml = "";
    layoutFrames.forEach(f => {
      nodesHtml += `
        <div class="mod-frame" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;border-color:${f.mod.color}55;">
          <div class="mod-frame-head" style="background:linear-gradient(90deg, ${f.mod.color}24, transparent);">
            <div class="mod-frame-title"><span class="mod-dot" style="background:${f.mod.color};margin:0"></span>${esc(f.mod.title)}</div>
            <div class="mod-frame-prov">${esc(f.mod.provisions)}</div>
          </div>
        </div>`;
    });

    // 2. Question & Terminal Answer Nodes
    Object.values(layoutNodes).forEach(item => {
      const n = item.node;
      const bridgeCount = BRIDGES.filter(b => b.from === n.id || b.to === n.id).length;
      const outBranches = item.mod.edges.filter(e => e.from === n.id).length;
      const masked = state.drillMode && isAnswerNode(n) && !state.revealedLeaves.has(n.id);

      const cls = ["fc-node", `type-${n.type}`];
      if (n.id === state.selectedNodeId) cls.push("selected");
      if (masked) cls.push("leaf-masked");
      if (hasSpotlight && n.id !== spotlightAnchor) {
        if (hl.upNodes.has(n.id)) cls.push("spotlight-up");
        else if (hl.downNodes.has(n.id)) cls.push("spotlight-down");
        else cls.push("dimmed");
      }

      const footLeft = isQuestionNode(n)
        ? `↳ ${outBranches} branch${outBranches > 1 ? "es" : ""} · click to step`
        : `✦ Terminal Answer · ${n.cases.length} cases`;

      nodesHtml += `
        <div class="${cls.join(" ")}" data-node="${n.id}" style="left:${item.x}px;top:${item.y}px;">
          <div class="node-top">
            <span class="node-badge">${esc(n.badge)}</span>
            <span class="node-code">${esc(n.code)}</span>
          </div>
          <div class="node-title">${esc(n.title)}</div>
          <div class="node-sum">${esc(n.summary)}</div>
          <div class="node-foot">
            <span>${esc(footLeft)}</span>
            ${bridgeCount ? `<span class="bridge-chip">↗ ${bridgeCount} link${bridgeCount > 1 ? "s" : ""}</span>` : ""}
          </div>
          ${masked ? `<div class="leaf-lock-banner">🔒 Answer Hidden<br/>Step through questions to reveal</div>` : ""}
        </div>`;
    });
    elNodesLayer.innerHTML = nodesHtml;

    // 3. 2-Layer Haloed SVG Arrows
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
        const text = e.label.length > 28 ? e.label.slice(0, 27) + "…" : e.label;
        const pw = Math.max(52, text.length * 6.1 + 14);
        const pillStroke = isSel ? "#f8fafc" : isUp ? "#fbbf24" : isDown ? "#34d399" : dotColor;
        pillsHtml += `
          <g class="edge-pill-g" data-edge-id="${e.id}" opacity="${dimmed ? 0.14 : 1}">
            <rect class="edge-pill-bg" x="${geo.lx - pw / 2}" y="${geo.ly - 10}" width="${pw}" height="20" stroke="${pillStroke}"></rect>
            <text class="edge-pill-text" x="${geo.lx}" y="${geo.ly}">${esc(text)}</text>
          </g>`;
      }
    });
    elSvg.innerHTML = svgHtml + pillsHtml;

    // Wire Node & Edge events
    elNodesLayer.querySelectorAll(".fc-node").forEach(el => {
      const nid = el.dataset.node;
      el.onclick = ev => {
        ev.stopPropagation();
        if (state.drillMode && isAnswerNode(NODE_MAP[nid])) {
          state.revealedLeaves.add(nid);
        }
        state.selectedNodeId = nid;
        state.selectedEdge = null;
        renderCanvas();
        renderInspector();
      };
      el.onmouseenter = () => {
        if (state.hoveredNodeId !== nid) {
          state.hoveredNodeId = nid;
          renderFlowchartCanvas();
        }
      };
      el.onmouseleave = () => {
        if (state.hoveredNodeId === nid) {
          state.hoveredNodeId = null;
          renderFlowchartCanvas();
        }
      };
    });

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

  function wfJumpToNode(targetId) {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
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

  let wfNodePositions = {};
  function renderWorkflowCanvas() {
    const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
    if (!wf) return;

    const visitedSet = new Set(state.wfPath);
    const curId = state.wfPath[state.wfPath.length - 1];
    const activeEdgeKeys = new Set(state.wfChoices.map(c => `${c.from}->${c.to}`));

    const visibleNodes = new Set();
    const treeChildren = {};
    const depths = {};

    function collectTree(id, depth) {
      if (!visibleNodes.has(id)) {
        visibleNodes.add(id);
        depths[id] = depth;
        treeChildren[id] = [];
      }
      const st = wf.steps[id];
      if (!st || !st.options) return;
      if (!state.wfFullTree && !visitedSet.has(id)) return;
      st.options.forEach(opt => {
        if (!state.wfFullTree && !visitedSet.has(opt.next) && id !== curId) return;
        if (!visibleNodes.has(opt.next)) {
          treeChildren[id].push(opt.next);
          collectTree(opt.next, depth + 1);
        }
      });
    }
    collectTree(wf.start, 0);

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
      wfNodePositions[id] = { x: cx - NW / 2 + 40, y: depths[id] * (NH + Y_GAP) + 34, w: NW, h: NH };
    }
    assignPos(wf.start);

    let nodesHtml = "";
    visibleNodes.forEach(id => {
      const st = wf.steps[id];
      const pos = wfNodePositions[id];
      const cls = ["wf-node", st.type === "outcome" ? "wf-outcome" : ""];
      if (id === curId) cls.push("wf-current");
      else if (visitedSet.has(id)) cls.push("wf-visited");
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
        pillsHtml += `
          <g opacity="${active || isNextOpt ? 1 : 0.45}">
            <rect class="edge-pill-bg" x="${(sx + ex) / 2 - pw / 2}" y="${midY - 9}" width="${pw}" height="18" stroke="${active ? "#38bdf8" : (isNextOpt ? "#34d399" : "#475569")}"></rect>
            <text class="edge-pill-text" x="${(sx + ex) / 2}" y="${midY}">${esc(pillText)}</text>
          </g>`;
      });
    });
    elSvg.innerHTML = svgHtml + pillsHtml;

    elNodesLayer.querySelectorAll(".wf-node").forEach(el => {
      el.onclick = ev => { ev.stopPropagation(); wfJumpToNode(el.dataset.wfNode); };
    });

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

  // ---------------- RIGHT INSPECTOR / INTERACTIVE QUESTION STEPPER ----------------
  function renderInspector() {
    if (state.mode === "flowchart") {
      if (state.selectedEdge) {
        const e = state.selectedEdge;
        const fromN = NODE_MAP[e.from];
        const toN = NODE_MAP[e.to];
        elInsHead.innerHTML = `<span class="sidebar-title">${e.isBridge ? "⚡ Cross-Module Bridge" : "→ Decision Branch"}</span>`;
        elInsBody.innerHTML = `
          <div class="ins-badge-row"><span class="ins-code">${esc(fromN.moduleId)} → ${esc(toN.moduleId)}</span></div>
          <div class="ins-title">${esc(e.label || "Doctrinal Branch")}</div>
          <div class="ins-summary">${esc(e.detail)}</div>
          <div>
            <div class="ins-sec-title">Connected Nodes</div>
            <div class="portal-card" id="jumpFrom"><div class="portal-card-top">From: ${esc(fromN.title)}</div><div class="portal-card-sub">${esc(fromN.module.title)}</div></div>
            <div class="portal-card" id="jumpTo"><div class="portal-card-top">To: ${esc(toN.title)}</div><div class="portal-card-sub">${esc(toN.module.title)}</div></div>
          </div>`;
        $("jumpFrom").onclick = () => focusNode(fromN.id);
        $("jumpTo").onclick = () => focusNode(toN.id);
        return;
      }

      const n = NODE_MAP[state.selectedNodeId];
      if (!n) {
        elInsHead.innerHTML = `<span class="sidebar-title">Question &amp; Answer Inspector</span>`;
        elInsBody.innerHTML = `<div style="color:var(--text-dim);line-height:1.5">Click any <strong>❓ ROOT PREMISE</strong> question to step down its YES/NO branches toward the final leaf answers.</div>`;
        return;
      }

      // Compute outgoing branches inside this module (for stepping down questions!)
      const mod = n.module;
      const outEdges = mod.edges.filter(e => e.from === n.id);
      const inEdges = mod.edges.filter(e => e.to === n.id);
      const bridges = BRIDGES.filter(b => b.from === n.id || b.to === n.id);
      const kindLabel = n.type === "root-question" ? "Root Premise Question"
        : n.type === "question" ? "Intermediate Sub-Question"
        : "Terminal Answer Leaf";

      elInsHead.innerHTML = `<span class="sidebar-title">${esc(n.moduleId)} · ${kindLabel}</span>`;
      elInsBody.innerHTML = `
        <div class="ins-badge-row">
          <span class="ins-code">${esc(n.code)}</span>
          <span class="node-badge">${esc(n.badge)}</span>
        </div>
        <div class="ins-title">${esc(n.title)}</div>
        <div class="ins-summary">${esc(n.summary)}</div>

        ${outEdges.length ? `
          <div>
            <div class="ins-sec-title">Answer This Question to Step Forward (${outEdges.length} branches)</div>
            ${outEdges.map((e, i) => {
              const tgt = NODE_MAP[e.to];
              const bCls = e.type === "yes" ? "b-yes" : e.type === "exception" ? "b-no" : "b-rule";
              const hiddenTarget = state.drillMode && isAnswerNode(tgt) && !state.revealedLeaves.has(tgt.id);
              const preview = hiddenTarget ? "🔒 Click to reveal terminal answer" : tgt.title;
              return `<button class="branch-btn ${bCls}" data-step-to="${tgt.id}">
                <span class="branch-btn-lbl">${i + 1}. ${esc(e.label)}</span>
                <span class="branch-btn-target">${esc(preview)}</span>
              </button>`;
            }).join("")}
          </div>` : ""}

        ${inEdges.length ? `
          <div>
            <button class="mini-btn" id="btnStepParent">↑ Back to Parent Question</button>
          </div>` : ""}

        <div>
          <div class="ins-sec-title">Exceptions &amp; Exam Traps (${n.exceptions.length})</div>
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

      elInsBody.querySelectorAll("[data-step-to]").forEach(btn => {
        btn.onclick = () => {
          const tid = btn.dataset.stepTo;
          if (state.drillMode && isAnswerNode(NODE_MAP[tid])) state.revealedLeaves.add(tid);
          focusNode(tid, true);
        };
      });
      if ($("btnStepParent")) {
        $("btnStepParent").onclick = () => focusNode(inEdges[0].from, false);
      }
      elInsBody.querySelectorAll("[data-jump]").forEach(el => {
        el.onclick = () => focusNode(el.dataset.jump, true);
      });
    } else {
      // WORKFLOW MODE: Live ALAC Dossier
      const wf = WORKFLOW_BY_ID[state.activeWorkflowId];
      const curId = state.wfPath[state.wfPath.length - 1];
      const curStep = wf.steps[curId];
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
          <button class="action-btn primary" id="btnOpenLinkedMods">🔗 Open Linked Flowcharts (${wf.linkedModules.join(", ")})</button>
          <button class="action-btn secondary" id="btnCopyAlac">📋 Copy ALAC Outline</button>
        </div>`;

      $("btnOpenLinkedMods").onclick = () => {
        state.checkedModules = new Set(wf.linkedModules);
        const firstMod = MODULE_BY_ID[wf.linkedModules[0]];
        const root = firstMod.nodes.find(n => n.type === "root-question") || firstMod.nodes[0];
        state.selectedNodeId = root.id;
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
        <div class="tl-top"><span class="tl-year">${t.year} · ${t.moduleId}</span></div>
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
    if (state.drillMode && isAnswerNode(info)) state.revealedLeaves.add(nodeId);
    state.selectedNodeId = nodeId;
    state.selectedEdge = null;
    document.querySelectorAll(".mode-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === "flowchart"));
    renderAll();

    const pos = layoutNodes[nodeId];
    if (pos) {
      const rect = elStage.getBoundingClientRect();
      state.scale = Math.max(0.75, Math.min(1.02, state.scale));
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
    const availH = state.mode === "workflow" ? Math.max(240, rect.height - 230) : rect.height - 95;
    const contentH = Math.max(200, maxY - minY + 60);
    state.scale = Math.max(0.28, Math.min(0.96, Math.min((rect.width - 40) / contentW, availH / contentH)));
    state.tx = (rect.width - (maxX - minX) * state.scale) / 2 - minX * state.scale;
    state.ty = 56 + (availH - (maxY - minY) * state.scale) / 2 - minY * state.scale;
    applyTransform();
  }

  function zoomBy(factor) {
    const rect = elStage.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height / 2;
    const next = Math.max(0.24, Math.min(1.8, state.scale * factor));
    const ratio = next / state.scale;
    state.tx = cx - (cx - state.tx) * ratio;
    state.ty = cy - (cy - state.ty) * ratio;
    state.scale = next;
    applyTransform();
  }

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
    const next = Math.max(0.24, Math.min(1.8, state.scale * factor));
    const ratio = next / state.scale;
    state.tx = mx - (mx - state.tx) * ratio;
    state.ty = my - (my - state.ty) * ratio;
    state.scale = next;
    applyTransform();
  }, { passive: false });
  window.addEventListener("keydown", ev => {
    const el = document.activeElement;
    if (el && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && !["checkbox", "radio"].includes(el.type)))) return;
    if (ev.key === "/") { ev.preventDefault(); elSearch.focus(); return; }
    const isBack = ev.key === "Backspace" || ev.code === "Backspace";
    if (state.mode === "workflow") {
      if (["1", "2", "3", "4"].includes(ev.key)) { wfChooseOption(Number(ev.key) - 1); }
      else if (isBack) { ev.preventDefault(); wfUndo(); panToWorkflowCurrent(); }
    } else if (state.mode === "flowchart" && state.selectedNodeId) {
      const n = NODE_MAP[state.selectedNodeId];
      if (n && ["1", "2", "3", "4"].includes(ev.key)) {
        const out = n.module.edges.filter(e => e.from === n.id);
        const targetEdge = out[Number(ev.key) - 1];
        if (targetEdge) focusNode(targetEdge.to, true);
      } else if (n && isBack) {
        const inc = n.module.edges.filter(e => e.to === n.id);
        if (inc.length) { ev.preventDefault(); focusNode(inc[0].from, false); }
      }
    }
  }, true);

  // ---------------- GLOBAL SEARCH ----------------
  function runSearch(q) {
    const term = q.trim().toLowerCase();
    if (!term) { elSearchRes.classList.remove("open"); return; }
    const hits = [];
    Object.values(NODE_MAP).forEach(n => {
      const hay = `${n.code} ${n.title} ${n.summary} ${n.cases.join(" ")} ${n.exceptions.join(" ")} ${n.module.premise}`.toLowerCase();
      if (hay.includes(term)) {
        const prefix = n.type === "root-question" ? "❓ " : n.type === "question" ? "? " : "✦ ";
        hits.push({ kind: "node", id: n.id, tag: n.moduleId, title: `${prefix}${n.title}`, sub: `${n.code} · ${n.cases.slice(0, 2).join(" · ")}` });
      }
    });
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
      </div>`).join("") || `<div class="search-item"><span class="search-item-sub">No matching question, provision, case, or workflow.</span></div>`;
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
    } else if (state.mode === "flowchart" && state.selectedNodeId) {
      // Keys 1-4 also step down Question branches right inside Flowchart mode!
      const n = NODE_MAP[state.selectedNodeId];
      if (n && ["1", "2", "3", "4"].includes(ev.key)) {
        const out = n.module.edges.filter(e => e.from === n.id);
        const targetEdge = out[Number(ev.key) - 1];
        if (targetEdge) focusNode(targetEdge.to, true);
      } else if (n && ev.key === "Backspace") {
        const inc = n.module.edges.filter(e => e.to === n.id);
        if (inc.length) { ev.preventDefault(); focusNode(inc[0].from, false); }
      }
    }
  });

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

  renderAll();
  setTimeout(fitToView, 60);
})();
