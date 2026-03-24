/* ===========================================================
   ISO 42001 Compliance Readiness — Project Tracker  (app.js)
   =========================================================== */

(() => {
  'use strict';

  // ── Project start date: Monday 2026-03-23 ──
  const PROJECT_START = new Date(2026, 2, 23); // March 23, 2026
  const TOTAL_WEEKS = 8;
  const PROJECT_END = addWeekDays(PROJECT_START, TOTAL_WEEKS * 5);

  // ── Helpers ──
  function addWeekDays(start, days) {
    const d = new Date(start);
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) added++;
    }
    return d;
  }

  function weekDay(week, day) {
    // week 1 day 1 = PROJECT_START
    const totalDays = (week - 1) * 5 + (day - 1);
    return addWeekDays(PROJECT_START, totalDays);
  }

  function fmtDate(d) {
    const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${m[d.getMonth()]} ${d.getDate()}`;
  }

  function fmtDateISO(d) {
    return d.toISOString().slice(0, 10);
  }

  function businessDays(a, b) {
    let count = 0;
    const d = new Date(a);
    while (d < b) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) count++;
    }
    return count || 1;
  }

  // ── Phase definitions ──
  const PHASES = [
    { id: 1, name: 'Phase 1 – Initiation & Scoping', color: '#006262', colorDark: '#004D4D' },
    { id: 2, name: 'Phase 2 – Discovery & Governance Review', color: '#0E7490', colorDark: '#0A5C73' },
    { id: 3, name: 'Phase 3 – Risk & Technical Assessment', color: '#1E75EE', colorDark: '#1560C7' },
    { id: 4, name: 'Phase 4 – Monitoring & Gap Analysis', color: '#6366F1', colorDark: '#4F46E5' },
    { id: 5, name: 'Phase 5 – Reporting & Remediation', color: '#0A0A0A', colorDark: '#000000' },
  ];

  // ── Task data ──
  const DEFAULT_TASKS = [
    { id: '1.1', phase: 1, name: 'Project Kick-off', owner: 'Joint', start: weekDay(1, 1), end: weekDay(1, 2), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '1.2', phase: 1, name: 'Scope Definition', owner: 'Consultant', start: weekDay(1, 2), end: weekDay(1, 3), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '1.3', phase: 1, name: 'Evidence Request (PBC List)', owner: 'Consultant', start: weekDay(1, 3), end: weekDay(1, 4), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },
    { id: '1.4', phase: 1, name: 'Schedule Baseline', owner: 'Joint', start: weekDay(1, 4), end: weekDay(1, 5), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },

    { id: '2.1', phase: 2, name: 'Context & Stakeholder Review', owner: 'Consultant', start: weekDay(2, 1), end: weekDay(2, 3), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '2.2', phase: 2, name: 'Leadership & Policy Assessment', owner: 'Consultant', start: weekDay(2, 3), end: weekDay(2, 5), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '2.3', phase: 2, name: 'Resource & Competency Check', owner: 'Joint', start: weekDay(3, 1), end: weekDay(3, 3), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },
    { id: '2.4', phase: 2, name: 'Vendor & BAA Review', owner: 'Client', start: weekDay(3, 3), end: weekDay(3, 5), status: 'Not Started', pct: 0, priority: 'High', notes: '' },

    { id: '3.1', phase: 3, name: 'AI Risk & Impact Assessment', owner: 'Consultant', start: weekDay(4, 1), end: weekDay(4, 3), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '3.2', phase: 3, name: 'Data Governance & Privacy', owner: 'Joint', start: weekDay(4, 3), end: weekDay(4, 5), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '3.3', phase: 3, name: 'Testing & Validation Controls', owner: 'Consultant', start: weekDay(5, 1), end: weekDay(5, 3), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },
    { id: '3.4', phase: 3, name: 'Human Oversight Mechanisms', owner: 'Joint', start: weekDay(5, 3), end: weekDay(5, 5), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },

    { id: '4.1', phase: 4, name: 'Continuous Monitoring Review', owner: 'Consultant', start: weekDay(6, 1), end: weekDay(6, 2), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },
    { id: '4.2', phase: 4, name: 'Incident Management Audit', owner: 'Consultant', start: weekDay(6, 2), end: weekDay(6, 3), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '4.3', phase: 4, name: 'Gap Mapping vs ISO 42001', owner: 'Joint', start: weekDay(6, 3), end: weekDay(6, 4), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '4.4', phase: 4, name: 'Risk Quantification (Crit/High/Med/Low)', owner: 'Consultant', start: weekDay(6, 4), end: weekDay(6, 5), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },

    { id: '5.1', phase: 5, name: 'Draft Report Generation', owner: 'Consultant', start: weekDay(7, 1), end: weekDay(7, 3), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '5.2', phase: 5, name: 'Technical Validation with Client', owner: 'Joint', start: weekDay(7, 3), end: weekDay(7, 5), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
    { id: '5.3', phase: 5, name: 'Remediation Roadmap', owner: 'Joint', start: weekDay(8, 1), end: weekDay(8, 3), status: 'Not Started', pct: 0, priority: 'Medium', notes: '' },
    { id: '5.4', phase: 5, name: 'Executive Readout & Presentation', owner: 'Joint', start: weekDay(8, 4), end: weekDay(8, 5), status: 'Not Started', pct: 0, priority: 'High', notes: '' },
  ];

  // Milestones: End of Phase 2 (Week 3 Day 5), End of Phase 4 (Week 6 Day 5), Final Report (Week 8 Day 5)
  const MILESTONES = [
    { date: weekDay(3, 5), label: 'End Phase 2 — Governance Review Complete' },
    { date: weekDay(6, 5), label: 'End Phase 4 — Gap Analysis Complete' },
    { date: weekDay(8, 5), label: 'Final Report Delivered' },
  ];

  // ── State ──
  let tasks = loadTasks();
  let findings = loadFindings();
  let collapsedPhases = new Set();
  let findingsCollapsed = false;

  // ── Persistence ──
  function saveTasks() { try { localStorage.setItem('iso42001_tasks', JSON.stringify(tasks)); } catch (e) { } }
  function loadTasks() {
    try {
      const raw = localStorage.getItem('iso42001_tasks');
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.map(t => ({ ...t, start: new Date(t.start), end: new Date(t.end) }));
      }
    } catch (e) { }
    return DEFAULT_TASKS.map(t => ({ ...t, start: new Date(t.start), end: new Date(t.end) }));
  }
  function saveFindings() { try { localStorage.setItem('iso42001_findings', JSON.stringify(findings)); } catch (e) { } }
  function loadFindings() {
    try {
      const raw = localStorage.getItem('iso42001_findings');
      if (raw) return JSON.parse(raw);
    } catch (e) { }
    return [];
  }

  // ── DOM refs ──
  const $ = id => document.getElementById(id);
  const taskTableBody = $('taskTableBody');
  const ganttChart = $('ganttChart');
  const findingsTableBody = $('findingsTableBody');
  const tooltip = $('ganttTooltip');

  // ── Init ──
  document.addEventListener('DOMContentLoaded', () => {
    $('headerDate').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    populatePhaseFilter();
    renderAll();
    bindEvents();
  });

  // ── Render everything ──
  function renderAll() {
    renderKPIs();
    renderTaskTable();
    renderGantt();
    renderFindings();
  }

  // ── KPIs ──
  function renderKPIs() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pct = total ? Math.round(completed / total * 100) : 0;

    const today = new Date();
    const remaining = Math.max(0, Math.ceil((PROJECT_END - today) / (1000 * 60 * 60 * 24)));

    const openRisks = findings.filter(f => f.status !== 'Closed').length;

    $('kpiTotal').textContent = total;
    $('kpiCompleted').textContent = pct + '%';
    $('kpiProgressFill').style.width = pct + '%';
    $('kpiDays').textContent = remaining;
    $('kpiRisks').textContent = openRisks;

    const badge = $('kpiRiskBadge');
    if (openRisks > 0) { badge.classList.remove('hidden'); badge.textContent = openRisks; }
    else badge.classList.add('hidden');

    $('taskCount').textContent = total + ' tasks';
  }

  // ── Task Table ──
  function renderTaskTable() {
    const filterPhase = $('filterPhase').value;
    const filterStatus = $('filterStatus').value;
    const filterOwner = $('filterOwner').value;
    const search = $('filterSearch').value.toLowerCase();

    taskTableBody.innerHTML = '';

    PHASES.forEach(phase => {
      const phaseTasks = tasks.filter(t => t.phase === phase.id);
      const visibleTasks = phaseTasks.filter(t => {
        if (filterPhase && t.phase !== parseInt(filterPhase)) return false;
        if (filterStatus && t.status !== filterStatus) return false;
        if (filterOwner && t.owner !== filterOwner) return false;
        if (search && !t.name.toLowerCase().includes(search) && !t.id.toLowerCase().includes(search)) return false;
        return true;
      });

      if (filterPhase && parseInt(filterPhase) !== phase.id) return;
      if (visibleTasks.length === 0 && (filterStatus || filterOwner || search)) return;

      // Phase header row
      const phaseRow = document.createElement('tr');
      phaseRow.className = 'phase-row' + (collapsedPhases.has(phase.id) ? ' collapsed' : '');
      phaseRow.innerHTML = `<td colspan="11">
        <svg class="phase-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 6l3 3 3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${phase.name} <span style="font-weight:400;color:#8896A6;margin-left:8px">${phaseTasks.length} tasks</span>
      </td>`;
      phaseRow.addEventListener('click', () => {
        if (collapsedPhases.has(phase.id)) collapsedPhases.delete(phase.id);
        else collapsedPhases.add(phase.id);
        renderTaskTable();
        renderGantt();
      });
      taskTableBody.appendChild(phaseRow);

      if (collapsedPhases.has(phase.id)) return;

      visibleTasks.forEach(task => {
        const dur = businessDays(task.start, task.end);
        const isCompleted = task.status === 'Completed';
        const isBlocked = task.status === 'Blocked';

        const tr = document.createElement('tr');
        tr.className = 'task-row' + (isCompleted ? ' completed-row' : '') + (isBlocked ? ' blocked-row' : '');

        tr.innerHTML = `
          <td class="col-num" style="color:#8896A6;font-weight:600">${task.id}</td>
          <td class="col-task-name">${task.name}</td>
          <td>${ownerSelect(task)}</td>
          <td style="font-size:0.75rem;color:#4A5568">${fmtDate(task.start)}</td>
          <td style="font-size:0.75rem;color:#4A5568">${fmtDate(task.end)}</td>
          <td style="text-align:center;font-weight:600;color:#4A5568">${dur}</td>
          <td>${statusSelect(task)}</td>
          <td><input class="inline-input inline-input-sm" type="number" min="0" max="100" value="${task.pct}" data-id="${task.id}" data-field="pct"></td>
          <td>${prioritySelect(task)}</td>
          <td><input class="inline-input inline-input-notes" type="text" value="${escHtml(task.notes)}" placeholder="—" data-id="${task.id}" data-field="notes"></td>
          <td>${completeBtn(task)}</td>
        `;
        taskTableBody.appendChild(tr);
      });
    });

    // Bind inline editors
    taskTableBody.querySelectorAll('.inline-select').forEach(sel => {
      sel.addEventListener('change', e => {
        const id = e.target.dataset.id;
        const field = e.target.dataset.field;
        const t = tasks.find(t => t.id === id);
        if (t) { t[field] = e.target.value; if (field === 'status' && e.target.value === 'Completed') t.pct = 100; saveTasks(); renderAll(); }
      });
    });
    taskTableBody.querySelectorAll('.inline-input').forEach(inp => {
      inp.addEventListener('change', e => {
        const id = e.target.dataset.id;
        const field = e.target.dataset.field;
        const t = tasks.find(t => t.id === id);
        if (t) {
          t[field] = field === 'pct' ? Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) : e.target.value;
          if (field === 'pct' && t.pct === 100) t.status = 'Completed';
          saveTasks(); renderAll();
        }
      });
    });
    taskTableBody.querySelectorAll('.btn-complete').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.currentTarget.dataset.id;
        const t = tasks.find(t => t.id === id);
        if (t) {
          if (t.status === 'Completed') { t.status = 'Not Started'; t.pct = 0; }
          else { t.status = 'Completed'; t.pct = 100; }
          saveTasks(); renderAll();
        }
      });
    });
  }

  function ownerSelect(t) {
    const opts = ['Consultant', 'Client', 'Joint'];
    return `<select class="inline-select" data-id="${t.id}" data-field="owner">${opts.map(o => `<option${o === t.owner ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
  }

  function statusSelect(t) {
    const opts = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Under Review'];
    const cls = { 'Not Started': 'status-not-started', 'In Progress': 'status-in-progress', 'Completed': 'status-completed', 'Blocked': 'status-blocked', 'Under Review': 'status-under-review' };
    return `<select class="inline-select status-badge ${cls[t.status] || ''}" data-id="${t.id}" data-field="status">${opts.map(o => `<option${o === t.status ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
  }

  function prioritySelect(t) {
    const opts = ['High', 'Medium', 'Low'];
    const cls = { High: 'priority-high', Medium: 'priority-medium', Low: 'priority-low' };
    return `<select class="inline-select priority-dot ${cls[t.priority] || ''}" data-id="${t.id}" data-field="priority">${opts.map(o => `<option${o === t.priority ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
  }

  function completeBtn(t) {
    const done = t.status === 'Completed';
    return `<button class="btn-complete${done ? ' is-completed' : ''}" data-id="${t.id}" title="${done ? 'Mark Incomplete' : 'Mark Complete'}">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>`;
  }

  function escHtml(s) { return (s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  // ── GANTT CHART ──
  function renderGantt() {
    ganttChart.innerHTML = '';

    // Header row
    const hdr = document.createElement('div');
    hdr.className = 'gantt-header-row';
    hdr.innerHTML = '<div class="gantt-header-cell">Task</div>' +
      Array.from({ length: 8 }, (_, i) => `<div class="gantt-header-cell">Week ${i + 1}</div>`).join('');
    ganttChart.appendChild(hdr);

    // Body
    const body = document.createElement('div');
    body.className = 'gantt-body';

    const filterPhase = $('filterPhase').value;
    const filterStatus = $('filterStatus').value;
    const filterOwner = $('filterOwner').value;
    const search = $('filterSearch').value.toLowerCase();

    PHASES.forEach(phase => {
      const phaseTasks = tasks.filter(t => t.phase === phase.id);
      const visibleTasks = phaseTasks.filter(t => {
        if (filterPhase && t.phase !== parseInt(filterPhase)) return false;
        if (filterStatus && t.status !== filterStatus) return false;
        if (filterOwner && t.owner !== filterOwner) return false;
        if (search && !t.name.toLowerCase().includes(search) && !t.id.toLowerCase().includes(search)) return false;
        return true;
      });

      if (filterPhase && parseInt(filterPhase) !== phase.id) return;
      if (visibleTasks.length === 0 && (filterStatus || filterOwner || search)) return;

      // Phase header
      const pr = document.createElement('div');
      pr.className = 'gantt-row gantt-phase-row';
      pr.innerHTML = `<div class="gantt-label">${phase.name.split('–')[0].trim()}</div>` +
        Array.from({ length: 8 }, () => '<div class="gantt-cell"></div>').join('');
      body.appendChild(pr);

      if (collapsedPhases.has(phase.id)) return;

      visibleTasks.forEach(task => {
        const row = document.createElement('div');
        row.className = 'gantt-row';
        row.innerHTML = `<div class="gantt-label">${task.id} ${task.name}</div>` +
          Array.from({ length: 8 }, () => '<div class="gantt-cell"></div>').join('');
        body.appendChild(row);

        // Compute bar position
        requestAnimationFrame(() => {
          const cells = row.querySelectorAll('.gantt-cell');
          if (!cells.length) return;

          const totalProjectDays = TOTAL_WEEKS * 5;
          const taskStartDay = daysSinceStart(task.start);
          const taskEndDay = daysSinceStart(task.end);

          const startWeek = Math.floor(taskStartDay / 5);
          const endWeek = Math.floor(taskEndDay / 5);

          const chartStartX = cells[0].offsetLeft;
          const chartWidth = cells[7].offsetLeft + cells[7].offsetWidth - chartStartX;
          const dayWidth = chartWidth / totalProjectDays;

          const barLeft = chartStartX + taskStartDay * dayWidth;
          const barWidth = Math.max(dayWidth, (taskEndDay - taskStartDay) * dayWidth);

          const bar = document.createElement('div');
          bar.className = 'gantt-bar-container';
          bar.style.left = barLeft + 'px';
          bar.style.width = barWidth + 'px';

          const bg = document.createElement('div');
          bg.className = 'gantt-bar-bg';
          bg.style.background = phase.color;

          const fill = document.createElement('div');
          fill.className = 'gantt-bar-fill';
          fill.style.background = phase.colorDark;
          fill.style.width = (task.pct || 0) + '%';

          bar.appendChild(bg);
          bar.appendChild(fill);
          row.appendChild(bar);

          // Tooltip
          bar.addEventListener('mouseenter', e => {
            tooltip.innerHTML = `<strong>${task.id} ${task.name}</strong><br>
              <span class="tt-label">Owner:</span> ${task.owner}<br>
              <span class="tt-label">Start:</span> ${fmtDate(task.start)}<br>
              <span class="tt-label">End:</span> ${fmtDate(task.end)}<br>
              <span class="tt-label">Status:</span> ${task.status}<br>
              <span class="tt-label">Progress:</span> ${task.pct}%`;
            tooltip.classList.add('visible');
          });
          bar.addEventListener('mousemove', e => {
            tooltip.style.left = (e.clientX + 14) + 'px';
            tooltip.style.top = (e.clientY - 10) + 'px';
          });
          bar.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
        });
      });
    });

    // Milestones
    requestAnimationFrame(() => {
      const allCells = body.querySelectorAll('.gantt-row:not(.gantt-phase-row) .gantt-cell');
      if (allCells.length < 8) return;

      // Get first data row for reference
      const firstDataRow = body.querySelector('.gantt-row:not(.gantt-phase-row)');
      if (!firstDataRow) return;
      const refCells = firstDataRow.querySelectorAll('.gantt-cell');
      if (refCells.length < 8) return;

      const chartStartX = refCells[0].offsetLeft;
      const chartWidth = refCells[7].offsetLeft + refCells[7].offsetWidth - chartStartX;
      const totalProjectDays = TOTAL_WEEKS * 5;
      const dayWidth = chartWidth / totalProjectDays;

      MILESTONES.forEach(ms => {
        const msDay = daysSinceStart(ms.date);
        const xPos = chartStartX + msDay * dayWidth;

        // Place milestone on each data row at x position
        const rows = body.querySelectorAll('.gantt-row:not(.gantt-phase-row)');
        if (rows.length === 0) return;
        const lastRow = rows[rows.length - 1];

        const diamond = document.createElement('div');
        diamond.className = 'gantt-milestone';
        diamond.style.left = (xPos - 6) + 'px';
        diamond.title = ms.label;
        lastRow.appendChild(diamond);
      });
    });

    ganttChart.appendChild(body);
  }

  function daysSinceStart(date) {
    let count = 0;
    const d = new Date(PROJECT_START);
    const target = new Date(date);
    while (d < target) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) count++;
    }
    return count;
  }

  // ── Findings Log ──
  function renderFindings() {
    findingsTableBody.innerHTML = '';

    const empty = $('findingsEmpty');
    if (findings.length === 0) {
      empty.style.display = '';
      $('findingsCount').textContent = '0 findings';
      return;
    }
    empty.style.display = 'none';
    $('findingsCount').textContent = findings.length + ' finding' + (findings.length > 1 ? 's' : '');

    findings.forEach((f, i) => {
      const tr = document.createElement('tr');
      const sevCls = { Critical: 'severity-critical', High: 'severity-high', Medium: 'severity-medium', Low: 'severity-low' };
      const stCls = { Open: 'finding-status-open', 'In Remediation': 'finding-status-remediation', Closed: 'finding-status-closed' };
      tr.innerHTML = `
        <td style="font-weight:600;color:#4A5568">F-${String(i + 1).padStart(3, '0')}</td>
        <td>${escHtml(f.clause)}</td>
        <td>${escHtml(f.description)}</td>
        <td><span class="severity-badge ${sevCls[f.severity] || ''}">${f.severity}</span></td>
        <td>${escHtml(f.action)}</td>
        <td>${f.owner}</td>
        <td style="font-size:0.75rem">${f.due || '—'}</td>
        <td><span class="finding-status-badge ${stCls[f.status] || ''}">${f.status}</span></td>
        <td><button class="btn-delete-finding" data-idx="${i}" title="Delete">✕</button></td>
      `;
      findingsTableBody.appendChild(tr);
    });

    findingsTableBody.querySelectorAll('.btn-delete-finding').forEach(btn => {
      btn.addEventListener('click', e => {
        const idx = parseInt(e.currentTarget.dataset.idx);
        if (confirm('Delete this finding?')) {
          findings.splice(idx, 1);
          saveFindings(); renderAll();
        }
      });
    });
  }

  // ── Findings modal ──
  function openFindingModal() {
    $('findingModal').classList.remove('hidden');
    $('fClause').value = '';
    $('fDesc').value = '';
    $('fAction').value = '';
    $('fSeverity').value = 'Medium';
    $('fOwner').value = 'Consultant';
    $('fDue').value = '';
    $('fStatus').value = 'Open';
    $('fClause').focus();
  }
  function closeFindingModal() { $('findingModal').classList.add('hidden'); }

  // ── Filters ──
  function populatePhaseFilter() {
    const sel = $('filterPhase');
    PHASES.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name.split('–')[0].trim();
      sel.appendChild(opt);
    });
  }

  // ── Events ──
  function bindEvents() {
    $('filterPhase').addEventListener('change', renderAll);
    $('filterStatus').addEventListener('change', renderAll);
    $('filterOwner').addEventListener('change', renderAll);
    $('filterSearch').addEventListener('input', renderAll);

    $('btnExport').addEventListener('click', () => window.print());

    // Findings toggle
    $('findingsToggle').addEventListener('click', e => {
      if (e.target.closest('.btn-add-finding')) return;
      const sec = $('findingsSection');
      sec.classList.toggle('collapsed');
      findingsCollapsed = sec.classList.contains('collapsed');
    });

    $('btnAddFinding').addEventListener('click', e => { e.stopPropagation(); openFindingModal(); });
    $('modalClose').addEventListener('click', closeFindingModal);
    $('modalCancel').addEventListener('click', closeFindingModal);
    $('findingModal').addEventListener('click', e => { if (e.target === $('findingModal')) closeFindingModal(); });

    $('findingForm').addEventListener('submit', e => {
      e.preventDefault();
      findings.push({
        clause: $('fClause').value,
        description: $('fDesc').value,
        action: $('fAction').value,
        severity: $('fSeverity').value,
        owner: $('fOwner').value,
        due: $('fDue').value,
        status: $('fStatus').value
      });
      saveFindings();
      closeFindingModal();
      renderAll();
    });

    // Re-render Gantt on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderGantt, 200);
    });
  }

})();
