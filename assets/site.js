// Maximus v3, rodada 5 (10/12). Abertura com um texto só; formulários de visita e de sistema sob medida.
(() => {
  'use strict';

  // ---------- WhatsApp: as duas portas ----------
  const WHATSAPP = '5554999450868';
  const WA = {
    visita: 'Oi, vim pelo site da Maximus e quero agendar uma visita.\n\nEmpresa:\nSetor:\nPessoas no time:',
    orcamento: 'Oi, vim pelo site da Maximus. Quero um sistema sob medida para a minha empresa.\n\nEmpresa:\nO que o sistema precisa fazer:'
  };
  const waLink = t => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t);
  const dlg = { visita: document.getElementById('dlg-visita'), orcamento: document.getElementById('dlg-orcamento') };
  function wire(sel, kind) {
    document.querySelectorAll(sel).forEach(a => {
      a.href = waLink(WA[kind]); a.target = '_blank'; a.rel = 'noopener';
      const d = dlg[kind];
      if (d && d.showModal) a.addEventListener('click', e => { e.preventDefault(); d.showModal(); d.querySelector('input').focus(); });
    });
  }
  wire('a.wa', 'visita');
  wire('a.wa-orc', 'orcamento');
  document.querySelectorAll('.lead-form').forEach(f => {
    f.addEventListener('submit', e => {
      if (e.submitter && e.submitter.value === 'cancel') return;
      const v = n => (f.elements[n] ? f.elements[n].value.trim() : '');
      const tipos = [...f.querySelectorAll('input[name="tipo"]:checked')].map(c => c.value).join(', ');
      const text = f.dataset.kind === 'visita'
        ? 'Oi, vim pelo site da Maximus e quero agendar uma visita.\n\nNome: ' + v('nome') + '\nWhatsApp: ' + v('telefone') + '\nEmpresa: ' + v('empresa')
        : 'Oi, vim pelo site da Maximus e quero um sistema sob medida.\n\nNome: ' + v('nome') + '\nWhatsApp: ' + v('telefone') + '\nEmpresa: ' + v('empresa') + (tipos ? '\nPreciso de: ' + tipos : '') + '\nO que o sistema precisa fazer: ' + v('dor');
      const origem = v('origem');
      window.open(waLink(text + (origem ? '\nComo conheci: ' + origem : '')), '_blank', 'noopener');
      f.reset();
    });
  });
  document.querySelectorAll('.form-dlg').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  // ---------- utilitários ----------
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- divisão do texto (uma vez, no load) ----------
  const hero = document.querySelector('.hero');

  // cabeçalho escuro enquanto a abertura está na tela
  const nav = document.querySelector('.nav');
  if (hero && nav) {
    const setDark = () => {
      const r = hero.getBoundingClientRect();
      nav.classList.toggle('on-dark', r.bottom > nav.offsetHeight + 4);
    };
    addEventListener('scroll', setDark, { passive: true });
    addEventListener('resize', setDark, { passive: true });
    setDark();
  }

  // ---------- régua de progresso ----------
  const ruler = document.querySelector('.ruler span');
  let rulerP = -1, rulerRaf = null;
  function updateRuler() {
    rulerRaf = null;
    if (!ruler) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    if (Math.abs(p - rulerP) > 0.002) { rulerP = p; ruler.style.setProperty('--p', p.toFixed(4)); }
  }
  addEventListener('scroll', () => { if (rulerRaf === null) rulerRaf = requestAnimationFrame(updateRuler); }, { passive: true });
  updateRuler();

  // ---------- entradas das seções ----------
  const pinAll = () => document.querySelectorAll('.reveal').forEach(s => s.classList.add('in', 'done'));
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add('done'), 1300);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(s => io.observe(s));
  if (RM.matches) pinAll();
  RM.addEventListener('change', e => { if (e.matches) pinAll(); });
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  // ---------- como funciona: a linha acende com a rolagem ----------
  const road = document.querySelector('.road');
  if (road) {
    const pts = [...road.children];
    let roadRaf = null;
    const paint = () => {
      roadRaf = null;
      const r = road.getBoundingClientRect();
      const fill = clamp(innerHeight * 0.62 - r.top, 0, r.height);
      road.style.setProperty('--fill', (fill / r.height).toFixed(4));
      pts.forEach(li => li.classList.toggle('on', li.offsetTop + 18 <= fill));
    };
    addEventListener('scroll', () => { if (roadRaf === null) roadRaf = requestAnimationFrame(paint); }, { passive: true });
    addEventListener('resize', paint, { passive: true });
    paint();
  }

  // ---------- o sistema no seu setor ----------
  const DATA = window.SETORES || [];
  const app = document.getElementById('app');
  const tabsBox = document.querySelector('.hero .tabs');
  if (app && tabsBox && DATA.length) {
    const view = app.querySelector('.app-view');
    const navBox = app.querySelector('.app-nav');
    const crumb = app.querySelector('[data-app-crumb]');
    const setorLabel = app.querySelector('[data-app-setor]');
    const ICONS = {
      painel: '<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"/>',
      comercial: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
      financeiro: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
      operacao: '<rect x="3" y="4" width="6" height="16" rx="1.5"/><rect x="11" y="4" width="10" height="7" rx="1.5"/><rect x="11" y="13" width="10" height="7" rx="1.5"/>',
      assistente: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>'
    };
    let cur = DATA[0], curView = 'painel';

    const tone = t => (t === 'ok' || t === 'warn' || t === 'alert') ? ' t-' + t : '';

    const VIEWS = {
      painel(s) {
        const w = el('div', 'v-painel');
        const h = el('div', 'v-head');
        h.append(el('h4', null, 'Olá, Usuário'), el('p', null, 'Quarta-feira, 9 de dezembro'));
        const k = el('div', 'v-kpis');
        s.painel.kpis.forEach(x => {
          const c = el('div', 'v-kpi' + tone(x.tone));
          c.append(el('span', null, x.l), el('b', null, x.v), el('small', null, x.s));
          k.appendChild(c);
        });
        const row = el('div', 'v-row');
        const al = el('div', 'v-alert');
        al.append(el('em', null, 'Alerta da IA'), el('strong', null, s.painel.alerta.titulo), el('p', null, s.painel.alerta.detalhe));
        const go = el('button', 'v-link', 'Pedir ao assistente');
        go.type = 'button';
        go.addEventListener('click', () => show('assistente'));
        al.appendChild(go);
        const li = el('div', 'v-list');
        li.appendChild(el('p', 'v-list-h', s.painel.lista.titulo));
        s.painel.lista.itens.forEach(x => {
          const r = el('div', 'v-li' + tone(x.tone));
          r.append(el('i'), el('span', null, x.t), el('small', null, x.m));
          li.appendChild(r);
        });
        row.append(al, li);
        w.append(h, k, row);
        return w;
      },
      comercial(s) {
        const w = el('div', 'v-kanban');
        s.comercial.colunas.forEach(col => {
          const c = el('div', 'v-col');
          const hd = el('p', 'v-col-h');
          hd.append(el('span', null, col.nome), el('small', null, String(col.cards.length)));
          c.appendChild(hd);
          col.cards.forEach(x => {
            const card = el('button', 'v-card');
            card.type = 'button';
            card.append(el('b', null, x.t), el('strong', null, x.v), el('small', null, x.m));
            card.addEventListener('click', () => card.classList.toggle('picked'));
            c.appendChild(card);
          });
          w.appendChild(c);
        });
        return w;
      },
      financeiro(s) {
        const w = el('div', 'v-fin');
        const k = el('div', 'v-kpis v-kpis-3');
        s.financeiro.kpis.forEach(x => { const c = el('div', 'v-kpi'); c.append(el('span', null, x.l), el('b', null, x.v)); k.appendChild(c); });
        const t = el('table', 'v-table');
        const th = el('tr');
        ['Lançamento', 'Vencimento', 'Valor', 'Status'].forEach(x => th.appendChild(el('th', null, x)));
        t.appendChild(th);
        s.financeiro.linhas.forEach(x => {
          const r = el('tr');
          const st = el('td');
          st.appendChild(el('span', 'v-pill v-' + x.st, x.st));
          r.append(el('td', null, x.t), el('td', null, x.d), el('td', 'num', x.v), st);
          t.appendChild(r);
        });
        w.append(k, t);
        return w;
      },
      operacao(s) {
        const w = el('div', 'v-op');
        w.appendChild(el('p', 'v-list-h', s.operacao.titulo));
        const t = el('table', 'v-table');
        const th = el('tr');
        s.operacao.colunas.forEach(x => th.appendChild(el('th', null, x)));
        t.appendChild(th);
        s.operacao.linhas.forEach(line => {
          const r = el('tr');
          line.forEach(cell => {
            const td = el('td');
            if (cell && typeof cell === 'object') td.appendChild(el('span', 'v-pill' + tone(cell.tone), cell.txt));
            else td.textContent = cell;
            r.appendChild(td);
          });
          t.appendChild(r);
        });
        w.appendChild(t);
        return w;
      },
      assistente(s) {
        const w = el('div', 'v-chat');
        w.appendChild(el('p', 'v-q', s.assistente.pergunta));
        const a = el('div', 'v-a');
        s.assistente.resposta.forEach(p => a.appendChild(el('p', null, p)));
        w.appendChild(a);
        const ap = el('div', 'v-approve');
        const txt = el('div');
        txt.append(el('em', null, 'O assistente quer fazer isto'), el('b', null, s.assistente.tarefa.titulo), el('small', null, 'Responsável: ' + s.assistente.tarefa.quem));
        const btns = el('div', 'v-approve-b');
        const ok = el('button', 'v-ok', 'Permitir');
        const no = el('button', 'v-no', 'Não permitir');
        ok.type = no.type = 'button';
        ok.addEventListener('click', () => { ap.classList.add('done'); btns.replaceChildren(el('span', 'v-done', 'Aprovado. Tarefa criada e registrada no histórico.')); });
        no.addEventListener('click', () => { ap.classList.add('done'); btns.replaceChildren(el('span', 'v-done v-done-no', 'Recusado. Nada foi feito.')); });
        btns.append(ok, no);
        ap.append(txt, btns);
        w.appendChild(ap);
        return w;
      }
    };

    const LABEL = s => ({ painel: 'Painel', comercial: 'Comercial', financeiro: 'Financeiro', operacao: s.opNome, assistente: 'Assistente' });

    function buildNav() {
      navBox.textContent = '';
      const lab = LABEL(cur);
      Object.keys(VIEWS).forEach(k => {
        const b = el('button');
        b.type = 'button';
        b.dataset.v = k;
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + '</svg>';
        b.appendChild(document.createTextNode(lab[k]));
        if (k === curView) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => show(k));
        navBox.appendChild(b);
      });
    }
    function show(k) {
      curView = k;
      navBox.querySelectorAll('button').forEach(b => b.toggleAttribute('aria-current', b.dataset.v === k));
      navBox.querySelectorAll('button[aria-current]').forEach(b => b.setAttribute('aria-current', 'page'));
      crumb.textContent = LABEL(cur)[k];
      const next = VIEWS[k](cur);
      if (RM.matches) { view.replaceChildren(next); return; }
      view.classList.add('swap');
      setTimeout(() => { view.replaceChildren(next); view.classList.remove('swap'); }, 160);
    }
    const tabs = DATA.map((s, i) => {
      const t = el('button', null, s.nome);
      t.type = 'button';
      t.setAttribute('role', 'tab');
      t.id = 'tab-' + s.id;
      t.setAttribute('aria-controls', 'app');
      t.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      t.tabIndex = i === 0 ? 0 : -1;
      tabsBox.appendChild(t);
      return t;
    });
    function pick(i, focus) {
      cur = DATA[i];
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      app.setAttribute('aria-labelledby', tabs[i].id);
      setorLabel.textContent = cur.nome;
      curView = 'painel';
      buildNav();
      show('painel');
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(i, false));
      t.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); pick(n, true); }
      });
    });
    setorLabel.textContent = cur.nome;
    buildNav();
    crumb.textContent = 'Painel';
    view.replaceChildren(VIEWS.painel(cur));
    app.setAttribute('aria-labelledby', tabs[0].id);
  }


})();
