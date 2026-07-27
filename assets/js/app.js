(function(){
  'use strict';

  const FACT_ICON = {
    'no-food':'check', 'clock':'clock', 'shirt':'shirt', 'drop':'drop',
    'companion':'companion', 'pill':'pill', 'warning':'warning', 'check':'check',
    'id':'id', 'home':'home'
  };

  function parseFact(f){
    const i = f.indexOf(':');
    const key = i > -1 ? f.slice(0,i) : 'check';
    const label = i > -1 ? f.slice(i+1) : f;
    return { icon: FACT_ICON[key] || 'check', label };
  }

  function el(tag, attrs, html){
    const node = document.createElement(tag);
    if (attrs) for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function catMeta(id){ return CATEGORIES.find(c => c.id === id); }

  /* ---------------- Render: fichas de procedimientos ---------------- */
  function renderRecord(p, idx){
    const c = catMeta(p.cat);
    const factsHtml = (p.facts || []).map(f => {
      const {icon:ic, label} = parseFact(f);
      return `<span class="fact-badge">${icon(ic)}<span>${label}</span></span>`;
    }).join('');

    const sectionsHtml = (p.sections || []).map(s => `
      <section>
        <h4>${icon('list')}${s.heading}</h4>
        <ul>${s.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
      </section>`).join('');

    const warningHtml = p.warning ? `
      <div class="record-warning">
        <h4>${icon('warning')}${p.warning.heading}</h4>
        <ul>${p.warning.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
      </div>` : '';

    const details = el('details', { class: 'record', id: 'rec-' + p.id, 'data-cat': p.cat });
    details.innerHTML = `
      <summary>
        <span class="record-index">${String(idx+1).padStart(2,'0')}</span>
        <span class="record-main">
          ${p.sub ? `<div class="record-sub">${p.sub}</div>` : ''}
          <h3>${p.title}</h3>
          <p class="record-summary-text">${p.summary}</p>
          <div class="fact-row">${factsHtml}</div>
        </span>
        <span class="record-chevron">${icon('chevron')}</span>
      </summary>
      <div class="record-body">
        ${sectionsHtml}
        ${warningHtml}
        <div class="record-actions">
          <button type="button" class="btn-ghost js-print">${icon('printer')}Imprimir esta preparación</button>
        </div>
      </div>
    `;
    details.querySelector('.js-print').addEventListener('click', (e) => {
      e.preventDefault();
      printRecord(p);
    });
    return details;
  }

  function printRecord(p){
    const c = catMeta(p.cat);
    const w = window.open('', '_blank');
    const sections = (p.sections||[]).map(s => `<h3>${s.heading}</h3><ul>${s.points.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('');
    const warn = p.warning ? `<h3 style="color:#b4402c">${p.warning.heading}</h3><ul>${p.warning.points.map(x=>`<li>${x}</li>`).join('')}</ul>` : '';
    w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${p.title} — Hospital San Rafael de Tunja</title>
      <style>body{font-family:Arial,sans-serif;max-width:720px;margin:32px auto;color:#1b2030;padding:0 20px}
      h1{font-size:1.3rem}h3{font-size:.95rem;text-transform:uppercase;letter-spacing:.03em;color:#241454}
      li{margin-bottom:6px}small{color:#5b6472}</style></head><body>
      <small>${c ? c.name : ''} — Hospital Universitario San Rafael de Tunja</small>
      <h1>${p.title}</h1><p>${p.summary}</p>${sections}${warn}
      <hr><small>Manual CE-M-03 · Impreso desde el manual interactivo de preparaciones.</small>
      </body></html>`);
    w.document.close();
    w.focus();
    setTimeout(()=>w.print(), 300);
  }

  /* ---------------- Render: tabs de categoría ---------------- */
  const catNav = document.getElementById('catNav');
  const mainEl = document.getElementById('main');

  function buildTabs(){
    CATEGORIES.forEach(c => {
      const count = c.id === 'laboratorio' ? LABS.length : PROCEDURES.filter(p => p.cat === c.id).length;
      const tab = el('button', { class: 'tab', role: 'tab', 'data-cat': c.id, 'aria-selected': 'false' },
        `${icon(c.icon)}<span>${c.short}</span><span class="count">${count}</span>`);
      tab.addEventListener('click', () => activateCategory(c.id));
      catNav.appendChild(tab);
    });
  }

  function buildPanels(){
    CATEGORIES.forEach(c => {
      const panel = el('div', { class: 'cat-panel', 'data-cat': c.id, role: 'tabpanel' });

      if (c.id === 'laboratorio'){
        panel.appendChild(buildLabPanel(c));
      } else {
        const items = PROCEDURES.filter(p => p.cat === c.id);
        const head = el('div', { class: 'cat-panel-head' }, `
          <div>
            <h2>${icon(c.icon)}${c.name}</h2>
            <p>${c.description}</p>
          </div>
          <div class="mode-toggle" role="group" aria-label="Modo de visualización">
            <button type="button" data-mode="list" aria-pressed="true">${icon('list')}Lista</button>
            <button type="button" data-mode="flash" aria-pressed="false">${icon('cards')}Modo repaso</button>
          </div>
        `);
        panel.appendChild(head);

        const list = el('div', { class: 'record-list' });
        let lastSub = null;
        items.forEach((p, i) => {
          if (p.sub && p.sub !== lastSub){
            list.appendChild(el('div', { class: 'sub-heading' }, `Cardiología · ${p.sub}`));
            lastSub = p.sub;
          }
          list.appendChild(renderRecord(p, i));
        });
        panel.appendChild(list);

        const deck = buildFlashDeck(c, items);
        panel.appendChild(deck);

        head.querySelectorAll('.mode-toggle button').forEach(btn => {
          btn.addEventListener('click', () => {
            head.querySelectorAll('.mode-toggle button').forEach(b => b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
            const mode = btn.dataset.mode;
            list.style.display = mode === 'list' ? 'flex' : 'none';
            deck.classList.toggle('active', mode === 'flash');
            if (mode === 'flash') resetDeck(deck);
          });
        });
      }
      mainEl.appendChild(panel);
    });
  }

  /* ---------------- Modo repaso (flashcards) ---------------- */
  function buildFlashDeck(c, items){
    const deck = el('div', { class: 'flash-deck' }, `
      <p class="flash-progress"></p>
      <div class="flash-card">
        <div class="flash-card-inner">
          <div class="flash-face flash-front">
            <span class="flash-tag"></span>
            <h3></h3>
            <span class="flash-hint">Toque la tarjeta para ver los datos clave</span>
          </div>
          <div class="flash-face flash-back">
            <h4>Datos clave para recordar</h4>
            <ul></ul>
          </div>
        </div>
      </div>
      <div class="flash-controls">
        <button type="button" class="flash-prev" aria-label="Anterior">${icon('arrowLeft')}</button>
        <button type="button" class="flash-shuffle">${icon('shuffle')}Mezclar</button>
        <button type="button" class="flash-next" aria-label="Siguiente">${icon('arrowRight')}</button>
      </div>
    `);
    let order = items.map((_, i) => i);
    let pos = 0;

    const cardEl = deck.querySelector('.flash-card');
    const progressEl = deck.querySelector('.flash-progress');
    const tagEl = deck.querySelector('.flash-tag');
    const titleEl = deck.querySelector('h3');
    const ulEl = deck.querySelector('.flash-back ul');

    function renderCard(){
      const p = items[order[pos]];
      cardEl.classList.remove('flipped');
      tagEl.textContent = c.short;
      titleEl.textContent = p.title;
      const keyPoints = [];
      (p.facts||[]).forEach(f => keyPoints.push(parseFact(f).label));
      if (p.sections && p.sections[0]) keyPoints.push(p.sections[0].points[0]);
      ulEl.innerHTML = keyPoints.slice(0,4).map(k => `<li>${k}</li>`).join('');
      progressEl.textContent = `${pos+1} / ${items.length}`;
    }
    function resetOrder(){ order = items.map((_,i)=>i); pos = 0; renderCard(); }
    cardEl.addEventListener('click', () => cardEl.classList.toggle('flipped'));
    deck.querySelector('.flash-next').addEventListener('click', () => { pos = (pos+1) % items.length; renderCard(); });
    deck.querySelector('.flash-prev').addEventListener('click', () => { pos = (pos-1+items.length) % items.length; renderCard(); });
    deck.querySelector('.flash-shuffle').addEventListener('click', () => {
      for (let i = order.length -1; i>0; i--){ const j = Math.floor(Math.random()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; }
      pos = 0; renderCard();
    });
    deck._reset = resetOrder;
    renderCard();
    return deck;
  }
  function resetDeck(deck){ if (deck._reset) deck._reset(); }

  /* ---------------- Laboratorio ---------------- */
  function buildLabPanel(c){
    const wrap = el('div', {}, `
      <div class="cat-panel-head">
        <div>
          <h2>${icon(c.icon)}${c.name}</h2>
          <p>${c.description} Busque por nombre o código interno.</p>
        </div>
      </div>
      <div class="lab-toolbar">
        <div class="lab-search">${icon('search')}<input id="labSearch" type="search" placeholder="Ej: creatinina, ADA, cortisol, VD25…" aria-label="Buscar prueba de laboratorio"></div>
        <span class="lab-count" id="labCount"></span>
      </div>
      <div class="lab-list" id="labList"></div>
    `);
    setTimeout(() => {
      const input = wrap.querySelector('#labSearch');
      const list = wrap.querySelector('#labList');
      const countEl = wrap.querySelector('#labCount');

      function renderLabs(items){
        list.innerHTML = '';
        countEl.textContent = items.length + ' / ' + LABS.length + ' pruebas';
        if (!items.length){
          list.appendChild(el('div', { class: 'empty-state' }, `${icon('empty')}<p>No encontramos esa prueba. Intente con otro nombre o el código interno.</p>`));
          return;
        }
        const frag = document.createDocumentFragment();
        items.slice(0, 400).forEach(r => {
          const row = el('details', { class: 'lab-row' });
          row.innerHTML = `<summary><span class="lab-code">${r.code || '—'}</span><span class="lab-name">${r.name}</span><span class="record-chevron">${icon('chevron')}</span></summary>
            <div class="lab-prep">${r.prep}</div>`;
          frag.appendChild(row);
        });
        list.appendChild(frag);
      }
      let t;
      input.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          const q = norm(input.value.trim());
          const filtered = !q ? LABS : LABS.filter(r => norm(r.name).includes(q) || norm(r.code).includes(q));
          renderLabs(filtered);
        }, 120);
      });
      renderLabs(LABS);
    }, 0);
    return wrap;
  }

  /* ---------------- Navegación entre categorías ---------------- */
  function activateCategory(id, focusRecord){
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.cat === id)));
    document.querySelectorAll('.cat-panel').forEach(p => p.classList.toggle('active', p.dataset.cat === id));
    location.hash = id;
    if (focusRecord){
      const target = document.getElementById('rec-' + focusRecord);
      if (target){
        target.setAttribute('open','');
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
      }
    }
  }

  /* ---------------- Búsqueda global ---------------- */
  function norm(s){ return (s||'').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }

  function buildSearchIndex(){
    const idx = PROCEDURES.map(p => {
      const chunks = [p.title, p.summary, p.sub || ''];
      (p.sections || []).forEach(s => { chunks.push(s.heading); chunks.push(s.points.join(' ')); });
      if (p.warning) { chunks.push(p.warning.heading); chunks.push(p.warning.points.join(' ')); }
      return { type:'proc', id:p.id, cat:p.cat, title:p.title, text: norm(chunks.join(' ')) };
    });
    LABS.forEach(r => idx.push({ type:'lab', id:r.code, cat:'laboratorio', title:r.name, text: norm(r.name + ' ' + r.code + ' ' + r.prep) }));
    return idx;
  }

  function initGlobalSearch(){
    const idx = buildSearchIndex();
    const input = document.getElementById('globalSearch');
    const results = document.getElementById('searchResults');

    function renderResults(items, q){
      if (!q){ results.classList.remove('open'); results.innerHTML=''; return; }
      if (!items.length){
        results.innerHTML = `<div class="sr-empty">Sin resultados para “${q}”. Intente con otro término.</div>`;
      } else {
        results.innerHTML = items.slice(0,10).map(r => {
          const c = catMeta(r.cat);
          return `<button type="button" data-type="${r.type}" data-id="${r.id}" data-cat="${r.cat}">
            <div class="sr-cat">${c ? c.short : ''}</div>${r.title}</button>`;
        }).join('');
      }
      results.classList.add('open');
    }

    input.addEventListener('input', () => {
      const q = norm(input.value.trim());
      if (!q){ renderResults([], ''); return; }
      const items = idx.filter(i => i.text.includes(q));
      renderResults(items, input.value.trim());
    });
    input.addEventListener('focus', () => { if (input.value.trim()) results.classList.add('open'); });
    document.addEventListener('click', (e) => {
      if (!results.contains(e.target) && e.target !== input) results.classList.remove('open');
    });
    results.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const cat = btn.dataset.cat, type = btn.dataset.type, id = btn.dataset.id;
      activateCategory(cat, type === 'proc' ? id : null);
      if (type === 'lab'){
        setTimeout(() => {
          const labInput = document.getElementById('labSearch');
          if (labInput){ labInput.value = btn.textContent.trim(); labInput.dispatchEvent(new Event('input')); }
        }, 80);
      }
      results.classList.remove('open');
      input.blur();
    });
  }

  /* ---------------- Tema claro/oscuro ---------------- */
  function safeStorage(){
    try { localStorage.setItem('__sr_test__','1'); localStorage.removeItem('__sr_test__'); return localStorage; }
    catch (e) { return null; }
  }
  function initTheme(){
    const btn = document.getElementById('themeToggle');
    const store = safeStorage();
    const saved = store && store.getItem('sr-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      if (store) store.setItem('sr-theme', next);
    });
  }

  /* ---------------- Glosario ---------------- */
  function buildGlossary(){
    const dl = document.getElementById('glossaryList');
    GLOSSARY.forEach(g => {
      dl.appendChild(el('dt', {}, g.term));
      dl.appendChild(el('dd', {}, g.def));
    });
  }

  /* ---------------- Init ---------------- */
  function init(){
    document.getElementById('statProcedures').textContent = PROCEDURES.length;
    document.getElementById('statLabs').textContent = LABS.length;
    document.getElementById('statCats').textContent = CATEGORIES.length;

    buildTabs();
    buildPanels();
    buildGlossary();
    initGlobalSearch();
    initTheme();

    const startCat = (location.hash || '').replace('#','') || 'resonancia';
    activateCategory(CATEGORIES.some(c=>c.id===startCat) ? startCat : 'resonancia');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
