// Interactive project demos (Chief of Staff check-in + team diagram, Research Agent click-through).
// All content here is sample / anonymized. No network calls.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let uid = 0;

  // =====================================================================
  //  1. AI CHIEF OF STAFF
  // =====================================================================
  const CHECKINS = [
    {
      time: '8am',
      lines: [
        'Morning check-in. 2 emails need you: a recruiter about an operations program role (draft reply ready) and a calendar conflict this afternoon.',
        'One bill is due this week. No new security alerts.',
        'Everything else is promos and newsletters.',
        'Routed: job alerts to Career, a bill reminder to Money, a family appointment to Home.',
      ],
    },
    {
      time: '12pm',
      lines: [
        'Noon check-in. 1 email needs you: a recruiter for a Deal Desk role (draft reply ready).',
        'Payments cleared on 2 cards. New sign-in alert, so confirm it was you.',
        'Everything else is promos.',
        'Routed: receipt to Spending, interview prep to Career.',
      ],
    },
    {
      time: '4pm',
      lines: [
        'Afternoon check-in. Nothing urgent. 1 email needs a reply by tomorrow: a scheduling request for next week (draft ready).',
        'No new payments or security alerts.',
        'Everything else is promos.',
        "Routed: tonight's dinner plan to Home, a draft cover letter to Writer.",
      ],
    },
  ];

  // Specialists around the hub. 6 named + 1 "+3 more" node.
  const TEAM = [
    { name: 'Career', role: 'Covers the job search.' },
    { name: 'Money', role: 'Covers bills, accounts, and investing.' },
    { name: 'Spending', role: 'Covers receipts and invoices.' },
    { name: 'Home', role: 'Covers family and household.' },
    { name: 'Writer', role: 'Covers drafts in my voice.' },
    { name: 'Research', role: 'Covers deep dives.' },
    { name: '+3 more', role: 'Includes AI Tech Brief, Books, and Food &amp; Coffee.', more: true },
  ];

  function chatHTML(compact, id) {
    const tabs = CHECKINS.map((c, i) => `
      <button type="button" class="cos-tab" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}" data-i="${i}">${c.time}</button>`).join('');
    return `
      <div class="cos-chat">
        <div class="demo-head">
          <span class="demo-label">Sample (anonymized)</span>
          <div class="cos-tabs" role="tablist" aria-label="Sample check-in time">${tabs}</div>
        </div>
        <div class="cos-panel" role="tabpanel" id="${id}-panel" aria-labelledby="${id}-tab-1" tabindex="0">
          <div class="cos-msg">
            <div class="cos-avatar" aria-hidden="true">CoS</div>
            <div class="cos-bubble">
              <div class="cos-from">Chief of Staff <span class="cos-time" data-cos-time></span></div>
              <div class="cos-body" data-cos-body></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderCheckin(root, i) {
    const c = CHECKINS[i];
    root.querySelector('[data-cos-time]').textContent = `· ${c.time}`;
    root.querySelector('[data-cos-body]').innerHTML = c.lines.map((l) => `<p>${esc(l)}</p>`).join('');
    root.querySelectorAll('.cos-tab').forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i ? 0 : -1;
    });
    root.querySelector('.cos-panel').setAttribute('aria-labelledby', root.querySelectorAll('.cos-tab')[i].id);
  }

  function initChat(root) {
    const tabs = [...root.querySelectorAll('.cos-tab')];
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => renderCheckin(root, i));
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); renderCheckin(root, n); tabs[n].focus(); }
      });
    });
    renderCheckin(root, 1); // noon
  }

  function hubHTML(id) {
    const W = 640, H = 520, cx = 320, cy = 262, R = 190;
    const n = TEAM.length;
    const nodes = TEAM.map((t, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return { ...t, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), i };
    });
    const lines = nodes.map((nd) => `
      <line class="hub-line${nd.more ? ' is-more' : ''}" data-node="${nd.i}" x1="${cx}" y1="${cy}" x2="${nd.x.toFixed(1)}" y2="${nd.y.toFixed(1)}" />`).join('');
    const circles = nodes.map((nd) => {
      const r = nd.more ? 46 : 52;
      return `
      <g class="hub-node${nd.more ? ' is-more' : ''}" data-node="${nd.i}" tabindex="0" role="button" aria-pressed="false"
         aria-describedby="${id}-tip" aria-label="${nd.name}: ${nd.role}">
        <circle cx="${nd.x.toFixed(1)}" cy="${nd.y.toFixed(1)}" r="${r}" />
        <text x="${nd.x.toFixed(1)}" y="${(nd.y + 5).toFixed(1)}">${nd.name}</text>
      </g>`;
    }).join('');
    return `
      <div class="cos-hub">
        <div class="demo-head">
          <span class="demo-label">How the team is organized</span>
        </div>
        <svg class="hub-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Chief of Staff at the center, connected to specialist agents">
          <g class="hub-lines">${lines}</g>
          ${circles}
          <g class="hub-center">
            <circle cx="${cx}" cy="${cy}" r="74" />
            <text x="${cx}" y="${cy - 6}">Chief of</text>
            <text x="${cx}" y="${cy + 18}">Staff</text>
          </g>
        </svg>
        <p class="hub-tip" id="${id}-tip" aria-live="polite"><span class="hub-tip-hint">Hover, tap, or focus an agent to see what it covers.</span></p>
      </div>`;
  }

  function initHub(root) {
    const tip = root.querySelector('.hub-tip');
    const nodes = [...root.querySelectorAll('.hub-node')];
    const lines = [...root.querySelectorAll('.hub-line')];
    const hint = tip.innerHTML;
    let pinned = null;

    const show = (i) => {
      const t = TEAM[i];
      tip.innerHTML = `<strong>${t.name}</strong> ${t.role}`;
      nodes.forEach((nd) => nd.classList.toggle('is-hot', Number(nd.dataset.node) === i));
      lines.forEach((ln) => ln.classList.toggle('is-hot', Number(ln.dataset.node) === i));
      root.querySelector('.cos-hub').classList.add('has-hot');
    };
    const clear = () => {
      if (pinned !== null) { show(pinned); return; }
      tip.innerHTML = hint;
      nodes.forEach((nd) => nd.classList.remove('is-hot'));
      lines.forEach((ln) => ln.classList.remove('is-hot'));
      root.querySelector('.cos-hub').classList.remove('has-hot');
    };
    nodes.forEach((nd) => {
      const i = Number(nd.dataset.node);
      nd.addEventListener('mouseenter', () => show(i));
      nd.addEventListener('mouseleave', clear);
      nd.addEventListener('focus', () => show(i));
      nd.addEventListener('blur', clear);
      const toggle = () => {
        pinned = pinned === i ? null : i;
        nodes.forEach((o) => o.setAttribute('aria-pressed', String(Number(o.dataset.node) === pinned)));
        if (pinned === null) clear(); else show(i);
      };
      nd.addEventListener('click', toggle);
      nd.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }

  function buildCos(slot, compact) {
    const id = `cos${++uid}`;
    slot.innerHTML = `
      <div class="demo-box cos-demo${compact ? ' is-compact' : ''}">
        <div class="demo-title">${compact ? 'Try it: a sample check-in and the team map' : 'Inside the team'}</div>
        <div class="cos-grid">
          ${chatHTML(compact, id)}
          ${hubHTML(id + 'h')}
        </div>
      </div>`;
    initChat(slot);
    initHub(slot);
  }

  // =====================================================================
  //  2. RESEARCH AGENT PIPELINE
  // =====================================================================
  // Sample topics. The repo's tests use "Dark Pool Trading" as their example topic;
  // the others follow the suggested interests. All output below is illustrative.
  const TOPICS = [
    {
      name: 'Dark Pool Trading',
      domain: 'Finance',
      sources: ['Dark Pools Explained', 'How Dark Pools Affect Price Discovery', 'Institutional Order Flow and Hidden Liquidity'],
      summary: 'Dark pools are private trading venues where large orders are matched without showing up in the public order book, which can reduce market impact for big trades.',
      concepts: ['Hidden liquidity', 'Institutional trading', 'Price impact'],
      tags: ['finance', 'trading', 'markets'],
    },
    {
      name: 'How Agentic AI Changes Quote-to-Cash',
      domain: 'Technology',
      sources: ['AI Agents in Revenue Operations', 'Automating Quote Approvals with AI', 'From CPQ to Contract: Where Deals Slow Down'],
      summary: 'Agentic AI can take on repetitive quote-to-cash steps — checking deal qualification, drafting quotes, and chasing approvals — so deal desk teams spend more time on exceptions and strategy.',
      concepts: ['Agentic workflows', 'Deal qualification', 'Approval automation'],
      tags: ['ai', 'quote-to-cash', 'deal-desk'],
    },
    {
      name: 'Sleep Science for New Parents',
      domain: 'Health',
      sources: ['Infant Sleep Cycles Explained', 'Sleep Deprivation and New Parents', 'Evidence-Based Bedtime Routines'],
      summary: 'Newborn sleep is split into short cycles across day and night. Consistent routines and shared night shifts help parents protect their own rest while babies gradually consolidate sleep.',
      concepts: ['Sleep cycles', 'Circadian rhythm', 'Sleep consolidation'],
      tags: ['health', 'sleep', 'parenting'],
    },
  ];

  const STEPS = [
    { title: 'Multi-source web research', desc: 'Searches several angles and curates the best sources.' },
    { title: 'NotebookLM notebook created', desc: 'Sources are added to a new notebook for the topic.' },
    { title: 'Audio overview + slides + study guide', desc: 'NotebookLM generates the briefing outputs.' },
    { title: 'Structured Obsidian note', desc: 'A summary, key concepts, and links are written to the vault.' },
  ];

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/[\s-]+/g, '-').replace(/^-|-$/g, '');

  function researchHTML(compact, id) {
    const topics = TOPICS.map((t, i) => `
      <button type="button" class="ra-topic" data-i="${i}" aria-pressed="false">${esc(t.name)}</button>`).join('');
    const steps = STEPS.map((s, i) => `
      <li class="ra-step" data-step="${i}">
        <div class="ra-step-num" aria-hidden="true">${i + 1}</div>
        <div class="ra-step-body">
          <div class="ra-step-title">${s.title}</div>
          <div class="ra-step-desc">${s.desc}</div>
          <div class="ra-step-out" data-step-out></div>
        </div>
      </li>`).join('');
    return `
      <div class="demo-box ra-demo${compact ? ' is-compact' : ''}">
        <div class="demo-head">
          <div class="demo-title">Try the pipeline</div>
          <span class="demo-label">Interactive demo, sample output. The real agent runs locally.</span>
        </div>
        <p class="ra-prompt" id="${id}-prompt">Pick a topic to run the demo:</p>
        <div class="ra-topics" role="group" aria-labelledby="${id}-prompt">${topics}</div>
        <ol class="ra-steps" aria-live="polite">${steps}</ol>
        <div class="ra-foot">
          <button type="button" class="ra-reset" hidden>Reset</button>
        </div>
      </div>`;
  }

  function stepOutput(step, t) {
    if (step === 0) {
      return `<ul class="ra-sources">${t.sources.map((s) => `<li><span aria-hidden="true">↗</span> ${esc(s)}</li>`).join('')}</ul>
        <div class="ra-meta">${t.sources.length} sample sources curated</div>`;
    }
    if (step === 1) {
      return `<div class="ra-notebook">Notebook: <strong>${esc(t.name)}</strong> <span class="ra-ok">✓ created</span></div>`;
    }
    if (step === 2) {
      return `<div class="ra-outputs">
        <span class="ra-out"><span aria-hidden="true">🎙️</span> Audio overview</span>
        <span class="ra-out"><span aria-hidden="true">📊</span> Slides</span>
        <span class="ra-out"><span aria-hidden="true">📖</span> Study guide</span>
      </div>`;
    }
    const s = slug(t.name);
    return `<pre class="ra-note"><code>---
tags: [${t.tags.join(', ')}]
date: 2026-05-09
notebooklm: (sample notebook link)
---

# ${esc(t.name)}

## Summary
${esc(t.summary)}

## Key Concepts
${t.concepts.map((c) => `- ${esc(c)}`).join('\n')}

## Sources
${t.sources.map((x) => `- ${esc(x)}`).join('\n')}

## NotebookLM Outputs
🎙️ Audio Overview · 📊 Slides · 📖 Study Guide</code></pre>
      <div class="ra-meta">Saved to Research/${esc(t.domain)}/${esc(s)}.md</div>`;
  }

  function initResearch(root) {
    const topics = [...root.querySelectorAll('.ra-topic')];
    const steps = [...root.querySelectorAll('.ra-step')];
    const reset = root.querySelector('.ra-reset');
    let timers = [];
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    const resetAll = () => {
      clearTimers();
      steps.forEach((s) => { s.classList.remove('is-active', 'is-done'); s.querySelector('[data-step-out]').innerHTML = ''; });
      topics.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      reset.hidden = true;
    };

    const run = (i) => {
      resetAll();
      topics[i].setAttribute('aria-pressed', 'true');
      reset.hidden = false;
      const t = TOPICS[i];
      const show = (k) => {
        steps.forEach((o, j) => { if (j < k) { o.classList.remove('is-active'); o.classList.add('is-done'); } });
        s_mark(k);
      };
      const s_mark = (k) => {
        const s = steps[k];
        s.classList.add('is-active');
        s.querySelector('[data-step-out]').innerHTML = stepOutput(k, t);
        if (k === steps.length - 1) { s.classList.remove('is-active'); s.classList.add('is-done'); }
      };
      steps.forEach((s, k) => {
        if (reduceMotion) { show(k); return; }
        timers.push(setTimeout(() => show(k), 350 + 1200 * k));
      });
    };

    topics.forEach((b, i) => b.addEventListener('click', () => run(i)));
    reset.addEventListener('click', resetAll);
  }

  function buildResearch(slot, compact) {
    const id = `ra${++uid}`;
    slot.innerHTML = researchHTML(compact, id);
    initResearch(slot);
  }

  // =====================================================================
  //  3. DEALPAL — sample Q&A chat
  // =====================================================================
  const DEALPAL_QA = [
    {
      q: 'What discount needs Finance approval?',
      a: 'Discounts above the pre-approved threshold need Finance review before the quote can move forward. In this sample, that threshold is 15%. Standard discounts at or below it can stay on the seller-led path.',
      source: 'Source: Deal Policy Guide §3.2',
    },
    {
      q: 'Which contract template do I use for a reseller?',
      a: 'Use the standard reseller template for the customer’s region. If the deal has non-standard clauses, send the template to Legal before you circulate it.',
      source: 'Source: Contract Playbook §2.1',
    },
    {
      q: 'How long does approval take?',
      a: 'On the seller-led path, standard approvals typically complete in about 2 business days. Deals routed for extra Finance or Legal review take longer.',
      source: 'Source: Deal Operations FAQ §1.4',
    },
  ];

  function buildDealPal(slot) {
    const id = `dp${++uid}`;
    const chips = DEALPAL_QA.map((item, i) => `
      <button type="button" class="dp-q" data-i="${i}">${esc(item.q)}</button>`).join('');
    slot.innerHTML = `
      <div class="demo-box dp-demo">
        <div class="demo-head">
          <div class="demo-title">Ask DealPal</div>
          <span class="demo-label">Sample (anonymized)</span>
        </div>
        <p class="dp-prompt" id="${id}-prompt">Pick a sample question:</p>
        <div class="dp-qs" role="group" aria-labelledby="${id}-prompt">${chips}</div>
        <div class="dp-thread" aria-live="polite" data-dp-thread>
          <p class="dp-hint">Answers are canned examples with a source citation. This is not a live chatbot.</p>
        </div>
      </div>`;
    const thread = slot.querySelector('[data-dp-thread]');
    const buttons = [...slot.querySelectorAll('.dp-q')];
    let timer = null;

    const addMsg = (cls, html) => {
      const el = document.createElement('div');
      el.className = `dp-msg ${cls}`;
      el.innerHTML = html;
      thread.appendChild(el);
      return el;
    };

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        if (timer) clearTimeout(timer);
        thread.querySelector('.dp-hint')?.remove();
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        const item = DEALPAL_QA[i];
        addMsg('is-user', `<div class="dp-bubble"><div class="dp-from">You</div><p>${esc(item.q)}</p></div>`);
        const typing = addMsg('is-bot is-typing', `
          <div class="dp-avatar" aria-hidden="true">DP</div>
          <div class="dp-bubble">
            <div class="dp-from">DealPal</div>
            <p class="dp-dots" aria-label="DealPal is typing"><span></span><span></span><span></span></p>
          </div>`);
        const show = () => {
          typing.classList.remove('is-typing');
          typing.querySelector('.dp-bubble').innerHTML = `
            <div class="dp-from">DealPal</div>
            <p>${esc(item.a)}</p>
            <p class="dp-cite">${esc(item.source)}</p>`;
        };
        if (reduceMotion) show();
        else timer = setTimeout(show, 700);
      });
    });
  }

  // =====================================================================
  //  4. DEAL QUALIFICATION — sample checklist
  // =====================================================================
  // Thresholds are illustrative only (labeled in the UI).
  const Q_RULES = {
    discountOk: 15,
    discountMax: 25,
    termMax: 36,
    netOk: 45,
  };

  function qualifyDeal(vals) {
    const flags = [];
    const discount = Number(vals.discount);
    const term = Number(vals.term);
    const net = Number(vals.net);
    const clauses = vals.clauses === true || vals.clauses === 'on';

    const checks = [
      {
        label: `Discount ${discount}%`,
        pass: discount <= Q_RULES.discountOk,
        note: discount <= Q_RULES.discountOk
          ? `At or below the ${Q_RULES.discountOk}% pre-approved threshold.`
          : discount <= Q_RULES.discountMax
            ? `Above the ${Q_RULES.discountOk}% threshold — Finance review.`
            : `Above ${Q_RULES.discountMax}% — exception path.`,
        route: discount <= Q_RULES.discountOk ? null : 'finance',
      },
      {
        label: `Term ${term} months`,
        pass: term <= Q_RULES.termMax,
        note: term <= Q_RULES.termMax
          ? `Within the ${Q_RULES.termMax}-month standard term.`
          : `Longer than ${Q_RULES.termMax} months — term exception.`,
        route: term <= Q_RULES.termMax ? null : 'desk',
      },
      {
        label: `Payment terms Net ${net}`,
        pass: net <= Q_RULES.netOk,
        note: net <= Q_RULES.netOk
          ? `Within standard payment terms (Net ${Q_RULES.netOk} or faster).`
          : `Net ${net} is slower than the Net ${Q_RULES.netOk} standard — Finance review.`,
        route: net <= Q_RULES.netOk ? null : 'finance',
      },
      {
        label: clauses ? 'Non-standard clauses: yes' : 'Non-standard clauses: none',
        pass: !clauses,
        note: clauses ? 'Non-standard language needs Legal review.' : 'Standard language only.',
        route: clauses ? 'legal' : null,
      },
      {
        label: `Region: ${vals.region}`,
        pass: true,
        note: 'Region is in the sample coverage (AMER, EMEA, APAC).',
        route: null,
      },
    ];

    const routes = new Set(checks.map((c) => c.route).filter(Boolean));
    let routing, why;
    if (routes.size === 0) {
      routing = 'Seller-led path: eligible';
      why = 'All sample checks passed.';
    } else if (routes.size === 1 && routes.has('finance')) {
      routing = discount > Q_RULES.discountOk
        ? 'Route to Finance review: discount above threshold'
        : 'Route to Finance review: payment terms above threshold';
      why = 'One Finance flag in this sample.';
    } else if (routes.size === 1 && routes.has('legal')) {
      routing = 'Route to Legal review: non-standard clauses';
      why = 'Legal flag in this sample.';
    } else {
      routing = 'Route to Deal Desk: multiple flags';
      why = 'More than one review is needed.';
    }
    return { checks, routing, why };
  }

  function buildQualify(slot) {
    const id = `dq${++uid}`;
    slot.innerHTML = `
      <div class="demo-box dq-demo">
        <div class="demo-head">
          <div class="demo-title">Run a sample check</div>
          <span class="demo-label">Sample (anonymized)</span>
        </div>
        <p class="dq-note">Customer A. Thresholds below are illustrative, for this demo only.</p>
        <form class="dq-form" id="${id}-form">
          <label>Term (months)
            <select name="term">
              <option value="12">12</option>
              <option value="24" selected>24</option>
              <option value="36">36</option>
              <option value="48">48</option>
            </select>
          </label>
          <label>Discount %
            <input name="discount" type="number" min="0" max="40" step="1" value="12">
          </label>
          <label>Region
            <select name="region">
              <option>AMER</option>
              <option selected>EMEA</option>
              <option>APAC</option>
            </select>
          </label>
          <label>Payment terms
            <select name="net">
              <option value="30" selected>Net 30</option>
              <option value="45">Net 45</option>
              <option value="60">Net 60</option>
              <option value="90">Net 90</option>
            </select>
          </label>
          <label class="dq-toggle">
            <input name="clauses" type="checkbox">
            Non-standard clauses
          </label>
          <button type="submit" class="dq-run">Run check</button>
        </form>
        <div class="dq-out" data-dq-out hidden></div>
      </div>`;
    const form = slot.querySelector('form');
    const out = slot.querySelector('[data-dq-out]');
    const run = () => {
      const data = new FormData(form);
      const result = qualifyDeal({
        term: data.get('term'),
        discount: data.get('discount'),
        region: data.get('region'),
        net: data.get('net'),
        clauses: data.get('clauses') === 'on',
      });
      out.hidden = false;
      out.innerHTML = `
        <ul class="dq-list">
          ${result.checks.map((c) => `
            <li class="${c.pass ? 'is-pass' : 'is-flag'}">
              <span class="dq-mark">${c.pass ? 'Pass' : 'Flag'}</span>
              <span><strong>${esc(c.label)}</strong> ${esc(c.note)}</span>
            </li>`).join('')}
        </ul>
        <p class="dq-route"><strong>${esc(result.routing)}</strong> ${esc(result.why)}</p>`;
    };
    form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  }

  // =====================================================================
  //  5. CLOSE DEAL TRACKER — sample dashboard + table
  // =====================================================================
  const TRACKER_MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const TRACKER_DEALS = [
    { customer: 'Customer A', channel: 'Seller-led', geo: 'EMEA', value: '$250K', terms: '24 mo · Net 30 · 10% disc', cycle: 14, month: 'Jul' },
    { customer: 'Customer B', channel: 'Seller-led', geo: 'NA',   value: '$1.2M', terms: '36 mo · Net 30 · 8% disc',  cycle: 16, month: 'Aug' },
    { customer: 'Customer C', channel: 'Direct',     geo: 'APJ',  value: '$800K', terms: '36 mo · Net 45 · 12% disc', cycle: 28, month: 'Aug' },
    { customer: 'Customer D', channel: 'Seller-led', geo: 'LATAM',value: '$400K', terms: '12 mo · Net 30 · 5% disc',  cycle: 12, month: 'Sep' },
    { customer: 'Customer E', channel: 'Reseller',   geo: 'EMEA', value: '$2.0M', terms: '48 mo · Net 60 · 15% disc', cycle: 32, month: 'Sep' },
    { customer: 'Customer F', channel: 'Seller-led', geo: 'NA',   value: '$600K', terms: '24 mo · Net 30 · 10% disc', cycle: 18, month: 'Oct' },
    { customer: 'Customer G', channel: 'Direct',     geo: 'APJ',  value: '$350K', terms: '36 mo · Net 30 · 8% disc',  cycle: 25, month: 'Nov' },
    { customer: 'Customer H', channel: 'Seller-led', geo: 'EMEA', value: '$1.5M', terms: '36 mo · Net 30 · 12% disc', cycle: 15, month: 'Dec' },
  ];

  function trackerRows(k) {
    if (k === 'seller') return TRACKER_DEALS.filter((d) => d.channel === 'Seller-led');
    if (k === 'standard') return TRACKER_DEALS.filter((d) => d.channel !== 'Seller-led');
    return TRACKER_DEALS;
  }

  function trackerStats(rows) {
    const closed = rows.length;
    const cycle = closed ? Math.round(rows.reduce((s, d) => s + d.cycle, 0) / closed) : 0;
    const mix = closed ? Math.round((100 * rows.filter((d) => d.channel === 'Seller-led').length) / closed) : 0;
    const bars = TRACKER_MONTHS.map((m) => rows.filter((d) => d.month === m).length);
    return { closed, cycle, mix, bars };
  }

  function trackerChart(bars) {
    const max = Math.max(...bars, 1);
    const W = 360, H = 150, padL = 28, padB = 24, padT = 18, padR = 8;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const gap = 10;
    const bw = (innerW - gap * (bars.length - 1)) / bars.length;
    const cols = bars.map((n, i) => {
      const h = (n / max) * innerH;
      const x = padL + i * (bw + gap);
      const y = padT + innerH - h;
      const val = n ? `<text class="tr-val" x="${(x + bw / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}">${n}</text>` : '';
      return `<g>
        <rect class="tr-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, n ? 2 : 0).toFixed(1)}" rx="3"/>
        ${val}
        <text class="tr-lbl" x="${(x + bw / 2).toFixed(1)}" y="${(H - 6).toFixed(1)}">${TRACKER_MONTHS[i]}</text>
      </g>`;
    }).join('');
    return `<svg class="tr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly closed deals, sample data">${cols}</svg>`;
  }

  function trackerTable(rows) {
    const body = rows.map((d) => `
      <tr>
        <td>${esc(d.customer)}</td>
        <td>${esc(d.channel)}</td>
        <td>${esc(d.geo)}</td>
        <td>${esc(d.value)}</td>
        <td>${esc(d.terms)}</td>
        <td>${d.cycle} days</td>
        <td><a class="tr-approve" href="#" title="Sample link, approvals live in an internal system.">View approval ↗</a></td>
      </tr>`).join('');
    return `
      <div class="tr-table-wrap" tabindex="0" aria-label="Sample closed deals. Scroll sideways on a small screen.">
        <table class="tr-table">
          <thead>
            <tr>
              <th scope="col">Customer</th>
              <th scope="col">Channel</th>
              <th scope="col">Geo</th>
              <th scope="col">Commitment value</th>
              <th scope="col">Deal terms</th>
              <th scope="col">Deal cycle time</th>
              <th scope="col">Approval</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>`;
  }

  function buildTracker(slot) {
    const id = `tr${++uid}`;
    slot.innerHTML = `
      <div class="demo-box tr-demo">
        <div class="demo-head">
          <div class="demo-title">Sample close-deal view</div>
          <span class="demo-label">Sample (anonymized)</span>
        </div>
        <div class="tr-tabs" role="tablist" aria-label="Deal path filter">
          <button type="button" class="tr-tab" role="tab" data-k="all" aria-selected="true">All</button>
          <button type="button" class="tr-tab" role="tab" data-k="seller" aria-selected="false">Seller-led</button>
          <button type="button" class="tr-tab" role="tab" data-k="standard" aria-selected="false">Standard</button>
        </div>
        <div class="tr-kpis">
          <div class="tr-kpi"><div class="tr-num" data-tr="closed"></div><div class="tr-cap">Deals closed</div></div>
          <div class="tr-kpi"><div class="tr-num" data-tr="cycle"></div><div class="tr-cap">Avg cycle time</div></div>
          <div class="tr-kpi"><div class="tr-num" data-tr="mix"></div><div class="tr-cap">Seller-led mix</div></div>
        </div>
        <p class="tr-chart-label">Monthly closed deals</p>
        <div data-tr-chart></div>
        <p class="tr-chart-label">Closed deals</p>
        <div data-tr-table></div>
        <p class="tr-toast" data-tr-toast role="status" hidden></p>
        <p class="dq-note">Illustrative sample only. Figures are rounded and not from a live system.</p>
      </div>`;
    const toast = slot.querySelector('[data-tr-toast]');
    let toastTimer = null;
    const showToast = (msg) => {
      toast.hidden = false;
      toast.textContent = msg;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.hidden = true; toast.textContent = ''; }, 4000);
    };
    const paint = (k) => {
      const rows = trackerRows(k);
      const d = trackerStats(rows);
      slot.querySelector('[data-tr="closed"]').textContent = d.closed;
      slot.querySelector('[data-tr="cycle"]').textContent = `${d.cycle} days`;
      slot.querySelector('[data-tr="mix"]').textContent = `${d.mix}%`;
      slot.querySelector('[data-tr-chart]').innerHTML = trackerChart(d.bars);
      slot.querySelector('[data-tr-table]').innerHTML = trackerTable(rows);
      slot.querySelectorAll('.tr-tab').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.k === k)));
    };
    slot.querySelectorAll('.tr-tab').forEach((t) => t.addEventListener('click', () => paint(t.dataset.k)));
    slot.addEventListener('click', (e) => {
      const a = e.target.closest('.tr-approve');
      if (!a) return;
      e.preventDefault();
      showToast('Sample link, approvals live in an internal system.');
    });
    paint('all');
  }

  // =====================================================================
  document.querySelectorAll('[data-demo-slot]').forEach((slot) => {
    const holder = slot.closest('[data-demo]');
    const kind = holder ? holder.dataset.demo : null;
    const compact = holder ? holder.dataset.demoCompact === 'true' : false;
    if (kind === 'cos') buildCos(slot, compact);
    if (kind === 'research') buildResearch(slot, compact);
    if (kind === 'dealpal') buildDealPal(slot);
    if (kind === 'qualify') buildQualify(slot);
    if (kind === 'tracker') buildTracker(slot);
  });
})();
