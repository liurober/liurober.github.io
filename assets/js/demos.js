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
  const DP_DISCOUNT_OK = 15;
  const DP_DISCOUNT_MAX = 25;
  const DP_TERM_OK = 3;
  const DP_TERM_REVIEW = 5;
  const DP_VALUE_DESK = 1_000_000;
  const DP_VALUE_FINANCE = 5_000_000;
  const DP_VALUE_VP = 25_000_000;

  function dpPaymentDays(s) {
    const n = Number(String(s).replace(/[^\d]/g, ''));
    return Number.isFinite(n) ? n : 0;
  }

  function dpValuePath(value) {
    if (value <= DP_VALUE_DESK) return 'the seller-led path (commitments up to $1M)';
    if (value <= DP_VALUE_FINANCE) return 'Deal Desk review ($1M–$5M)';
    if (value <= DP_VALUE_VP) return 'Finance director review ($5M–$25M)';
    return 'VP and Deal Desk review (above $25M)';
  }

  const DEALPAL_QA = [
    {
      q: 'What discount needs Finance approval?',
      source: 'Source: Deal Policy Guide §3.2',
      a: (p) => {
        let verdict;
        if (p.discount <= DP_DISCOUNT_OK) {
          verdict = `At ${p.discount}%, this deal is within the pre-approved threshold and can stay on the ${p.type.toLowerCase()} path.`;
        } else if (p.discount <= DP_DISCOUNT_MAX) {
          verdict = `At ${p.discount}%, this deal is above the ${DP_DISCOUNT_OK}% threshold, so Finance review is required before the quote moves.`;
        } else {
          verdict = `At ${p.discount}%, this deal is above the ${DP_DISCOUNT_MAX}% exception cap and needs an exception path.`;
        }
        return `In this sample, discounts above ${DP_DISCOUNT_OK}% need Finance review, and discounts above ${DP_DISCOUNT_MAX}% need an exception. This is a ${p.type} ${p.segment} deal in ${p.geo} for ${p.sku}. ${verdict}`;
      },
    },
    {
      q: 'Which contract template should I use?',
      source: 'Source: Contract Playbook §2.1',
      a: (p) => `Use the standard ${p.type} template for ${p.geo}. This sample is a ${p.term}-year ${p.sku} deal for a ${p.segment} customer, at ${fmtMoney(p.value)}, with ${p.payment} payment terms. Start from the standard template unless the customer has asked for non-standard language — those clauses still go to Legal first.`,
    },
    {
      q: 'How long does approval take for this deal?',
      source: 'Source: Deal Operations FAQ §1.4',
      a: (p) => {
        const extra = p.type === 'Standard' || p.discount > DP_DISCOUNT_OK || p.value > DP_VALUE_DESK || p.term > DP_TERM_OK || dpPaymentDays(p.payment) > 45;
        const timing = extra
          ? 'Because this sample has at least one review trigger (path, discount, size, term, or payment terms), extra Finance or Legal review usually adds time beyond that window.'
          : 'At this size and path, the sample cycle is the standard two-day window.';
        return `On the seller-led path, standard approvals typically complete in about 2 business days. This is a ${p.type} ${p.segment} deal in ${p.geo} at ${fmtMoney(p.value)}. ${timing}`;
      },
    },
    {
      q: 'Are these payment terms pre-approved?',
      source: 'Source: Deal Policy Guide §4.1',
      a: (p) => {
        const days = dpPaymentDays(p.payment);
        let verdict;
        if (days <= 45) verdict = `${p.payment} is within the pre-approved window.`;
        else if (days <= 60) verdict = `${p.payment} is slower than Net 45, so Finance review is required.`;
        else verdict = `${p.payment} is outside the standard path and needs an exception.`;
        return `Standard pre-approved payment terms in this sample are Net 45 or faster. This ${p.type} deal for a ${p.segment} customer in ${p.geo} is set to ${p.payment}. ${verdict}`;
      },
    },
    {
      q: 'Is this contract term within the standard path?',
      source: 'Source: Contract Playbook §3.4',
      a: (p) => {
        let verdict;
        if (p.term <= DP_TERM_OK) verdict = `At ${p.term} ${p.term === 1 ? 'year' : 'years'}, it is within the standard path.`;
        else if (p.term <= DP_TERM_REVIEW) verdict = `A ${p.term}-year term needs Deal Desk review.`;
        else verdict = `Terms longer than ${DP_TERM_REVIEW} years need an exception.`;
        return `The standard pre-approved term in this sample is up to ${DP_TERM_OK} years. This ${p.sku} deal is ${p.term} ${p.term === 1 ? 'year' : 'years'} for a ${p.segment} customer in ${p.geo}. ${verdict}`;
      },
    },
    {
      q: 'What path does this commitment size use?',
      source: 'Source: Deal Policy Guide §2.0',
      a: (p) => `In this sample, commitments up to $1M can stay on the seller-led path, $1M–$5M go to Deal Desk, $5M–$25M need a Finance director, and above $25M need VP and Deal Desk review. This ${p.segment} ${p.type} deal in ${p.geo} is ${fmtMoney(p.value)} for ${p.sku} over ${p.term} ${p.term === 1 ? 'year' : 'years'}. It uses ${dpValuePath(p.value)}.`,
    },
  ];

  function dpReadParams(form) {
    const data = new FormData(form);
    return {
      type: String(data.get('type') || 'Seller-led'),
      geo: String(data.get('geo') || 'EMEA'),
      sku: String(data.get('sku') || 'LEO-ENT-100'),
      term: Number(data.get('term') || 3),
      discount: Number(data.get('discount') || 0),
      payment: String(data.get('payment') || 'Net 30'),
      value: Number(data.get('value') || 1_200_000),
      segment: String(data.get('segment') || 'Enterprise'),
    };
  }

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
        <p class="dp-prompt">Set the sample deal context, then pick a question. Answers use the values below.</p>
        <form class="dq-form dp-params" id="${id}-form" aria-label="Sample deal parameters">
          <label>Deal type
            <select name="type">
              <option selected>Seller-led</option>
              <option>Standard</option>
            </select>
          </label>
          <label>Geo
            <select name="geo">
              <option>NA</option>
              <option selected>EMEA</option>
              <option>APAC</option>
              <option>LATAM</option>
            </select>
          </label>
          <label>Product / SKU
            <select name="sku">
              <option value="LEO-ENT-100" selected>LEO-ENT-100 (Enterprise)</option>
              <option value="LEO-MM-200">LEO-MM-200 (Mid-market)</option>
              <option value="LEO-GOV-300">LEO-GOV-300 (Public sector)</option>
              <option value="LEO-PRT-400">LEO-PRT-400 (Partner)</option>
            </select>
          </label>
          <label>Customer segment
            <select name="segment">
              <option selected>Enterprise</option>
              <option>Mid-market</option>
              <option>Public sector</option>
              <option>Partner</option>
            </select>
          </label>
          <label>Contract term
            <select name="term">
              <option value="1">1 yr</option>
              <option value="2">2 yrs</option>
              <option value="3" selected>3 yrs</option>
              <option value="5">5 yrs</option>
              <option value="6">6 yrs</option>
            </select>
          </label>
          <label>Discount %
            <input name="discount" type="number" min="0" max="40" step="1" value="12">
          </label>
          <label>Payment terms
            <select name="payment">
              <option selected>Net 30</option>
              <option>Net 45</option>
              <option>Net 60</option>
              <option>Net 90</option>
            </select>
          </label>
          <label>Commitment value
            <select name="value">
              <option value="400000">$400K</option>
              <option value="1200000" selected>$1.2M</option>
              <option value="4000000">$4M</option>
              <option value="8000000">$8M</option>
              <option value="18000000">$18M</option>
              <option value="35000000">$35M</option>
            </select>
          </label>
        </form>
        <p class="dp-prompt" id="${id}-prompt">Pick a sample question:</p>
        <div class="dp-qs" role="group" aria-labelledby="${id}-prompt">${chips}</div>
        <div class="dp-thread" aria-live="polite" data-dp-thread>
          <p class="dp-hint">Answers are canned examples with a source citation. This is not a live chatbot.</p>
        </div>
      </div>`;
    const form = slot.querySelector('form');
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
        const params = dpReadParams(form);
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
            <p>${esc(item.a(params))}</p>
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
    termOk: 3,
    termReview: 5,
    netOk: 45,
    netMax: 60,
    valueDesk: 1_000_000,
    valueFinance: 5_000_000,
    valueVp: 25_000_000,
  };

  function qualifyDeal(vals) {
    const discount = Number(vals.discount);
    const term = Number(vals.term);
    const net = Number(vals.net);
    const value = Number(vals.value);
    const clauses = vals.clauses === true || vals.clauses === 'on';
    const exportCtrl = vals.exportCtrl === true || vals.exportCtrl === 'on';
    const ramp = vals.ramp === true || vals.ramp === 'on';
    const credit = String(vals.credit || 'Approved');
    const geo = String(vals.geo || 'EMEA');

    const checks = [];

    let valueStatus = 'pass';
    let valueNote, valueWho;
    if (value <= Q_RULES.valueDesk) {
      valueNote = `At or under the $1M seller-led threshold.`;
      valueWho = null;
    } else if (value <= Q_RULES.valueFinance) {
      valueStatus = 'review';
      valueNote = `Above $1M and up to $5M — Deal Desk review.`;
      valueWho = 'Deal Desk';
    } else if (value <= Q_RULES.valueVp) {
      valueStatus = 'review';
      valueNote = `Above $5M and up to $25M — Finance director review.`;
      valueWho = 'Finance director';
    } else {
      valueStatus = 'review';
      valueNote = `Above $25M — VP and Deal Desk review.`;
      valueWho = 'VP, Deal Desk';
    }
    checks.push({ label: `Commitment value ${fmtMoney(value)}`, status: valueStatus, note: valueNote, who: valueWho });

    let termStatus = 'pass';
    let termNote, termWho;
    if (term <= Q_RULES.termOk) {
      termNote = `Within the ${Q_RULES.termOk}-year standard term.`;
      termWho = null;
    } else if (term <= Q_RULES.termReview) {
      termStatus = 'review';
      termNote = `A ${term}-year term is above the ${Q_RULES.termOk}-year standard — Deal Desk review.`;
      termWho = 'Deal Desk';
    } else {
      termStatus = 'fail';
      termNote = `Longer than ${Q_RULES.termReview} years — exception path, not pre-approved.`;
      termWho = 'Deal Desk';
    }
    checks.push({ label: `Term ${term} ${term === 1 ? 'yr' : 'yrs'}`, status: termStatus, note: termNote, who: termWho });

    let discStatus = 'pass';
    let discNote, discWho;
    if (discount <= Q_RULES.discountOk) {
      discNote = `At or below the ${Q_RULES.discountOk}% pre-approved threshold.`;
      discWho = null;
    } else if (discount <= Q_RULES.discountMax) {
      discStatus = 'review';
      discNote = `Above the ${Q_RULES.discountOk}% threshold — Finance review.`;
      discWho = 'Finance';
    } else {
      discStatus = 'fail';
      discNote = `Above the ${Q_RULES.discountMax}% exception cap.`;
      discWho = 'Finance';
    }
    checks.push({ label: `Discount ${discount}%`, status: discStatus, note: discNote, who: discWho });

    let payStatus = 'pass';
    let payNote, payWho;
    if (net <= Q_RULES.netOk) {
      payNote = `Within standard payment terms (Net ${Q_RULES.netOk} or faster).`;
      payWho = null;
    } else if (net <= Q_RULES.netMax) {
      payStatus = 'review';
      payNote = `Net ${net} is slower than the Net ${Q_RULES.netOk} standard — Finance review.`;
      payWho = 'Finance';
    } else {
      payStatus = 'fail';
      payNote = `Net ${net} is outside the standard path (Net ${Q_RULES.netMax} is the review cap).`;
      payWho = 'Finance';
    }
    checks.push({ label: `Payment terms Net ${net}`, status: payStatus, note: payNote, who: payWho });

    checks.push({
      label: `Geo: ${geo}`,
      status: 'pass',
      note: exportCtrl
        ? `${geo} is in the sample coverage, but the destination is marked export-controlled.`
        : `${geo} is in the sample coverage (NA, EMEA, APAC, LATAM).`,
      who: null,
    });

    checks.push({
      label: exportCtrl ? 'Export restrictions: flagged' : 'Export restrictions: none',
      status: exportCtrl ? 'review' : 'pass',
      note: exportCtrl ? 'Export-controlled destination — Trade compliance review.' : 'No export-control flag in this sample.',
      who: exportCtrl ? 'Trade compliance' : null,
    });

    let creditStatus = 'pass';
    let creditNote, creditWho;
    if (credit === 'Approved') {
      creditNote = 'Credit and risk check is approved.';
      creditWho = null;
    } else if (credit === 'Pending') {
      creditStatus = 'review';
      creditNote = 'Credit and risk check is still pending.';
      creditWho = 'Credit / risk';
    } else {
      creditStatus = 'fail';
      creditNote = 'Credit and risk is flagged — the deal cannot proceed until this is cleared.';
      creditWho = 'Credit / risk';
    }
    checks.push({ label: `Credit / risk: ${credit}`, status: creditStatus, note: creditNote, who: creditWho });

    checks.push({
      label: clauses ? 'Non-standard legal terms: yes' : 'Non-standard legal terms: none',
      status: clauses ? 'review' : 'pass',
      note: clauses ? 'Non-standard language needs Legal review.' : 'Standard language only.',
      who: clauses ? 'Legal' : null,
    });

    checks.push({
      label: ramp ? 'Multi-year price ramp: yes' : 'Multi-year price ramp: no',
      status: ramp ? 'review' : 'pass',
      note: ramp ? 'A price ramp needs Finance review of the year-over-year schedule.' : 'No price ramp in this sample.',
      who: ramp ? 'Finance' : null,
    });

    const hasFail = checks.some((c) => c.status === 'fail');
    const hasReview = checks.some((c) => c.status === 'review');
    const overall = hasFail ? 'fail' : hasReview ? 'review' : 'pass';
    const approvers = [...new Set(checks.map((c) => c.who).filter(Boolean))];
    const cleaned = approvers.filter((a) => !(a === 'Finance' && approvers.some((x) => /Finance director|VP/.test(x))));

    let heading, why, routing;
    if (overall === 'pass') {
      heading = 'Pass';
      routing = 'Who approves: Seller (pre-approved path). No additional approval.';
      why = 'All sample checks passed.';
    } else if (overall === 'review') {
      heading = 'Needs review';
      routing = `Who approves: ${cleaned.join(', ')}.`;
      why = 'One or more illustrative thresholds were crossed, but nothing in this sample is an automatic fail.';
    } else {
      heading = 'Fail';
      routing = `Who approves: ${cleaned.join(', ')}. The deal cannot take the pre-approved path until the failing checks are cleared.`;
      why = 'At least one check is outside the exception cap in this sample.';
    }
    return { checks, overall, heading, routing, why };
  }

  function buildQualify(slot) {
    const id = `dq${++uid}`;
    slot.innerHTML = `
      <div class="demo-box dq-demo">
        <div class="demo-head">
          <div class="demo-title">Run a sample check</div>
          <span class="demo-label">Sample (anonymized)</span>
        </div>
        <p class="dq-note">Customer A. All thresholds below are illustrative, for this demo only: discount 15% / 25%, term 3 / 5 years, payment Net 45 / 60, commitment $1M / $5M / $25M.</p>
        <form class="dq-form" id="${id}-form">
          <label>Commitment value
            <select name="value">
              <option value="400000" selected>$400K</option>
              <option value="1200000">$1.2M</option>
              <option value="4000000">$4M</option>
              <option value="8000000">$8M</option>
              <option value="18000000">$18M</option>
              <option value="35000000">$35M</option>
            </select>
          </label>
          <label>Term (years)
            <select name="term">
              <option value="1">1 yr</option>
              <option value="2">2 yrs</option>
              <option value="3" selected>3 yrs</option>
              <option value="5">5 yrs</option>
              <option value="6">6 yrs</option>
            </select>
          </label>
          <label>Discount %
            <input name="discount" type="number" min="0" max="40" step="1" value="12">
          </label>
          <label>Payment terms
            <select name="net">
              <option value="30" selected>Net 30</option>
              <option value="45">Net 45</option>
              <option value="60">Net 60</option>
              <option value="90">Net 90</option>
            </select>
          </label>
          <label>Geo
            <select name="geo">
              <option>NA</option>
              <option selected>EMEA</option>
              <option>APAC</option>
              <option>LATAM</option>
            </select>
          </label>
          <label>Credit / risk
            <select name="credit">
              <option selected>Approved</option>
              <option>Pending</option>
              <option>Flagged</option>
            </select>
          </label>
          <label class="dq-toggle">
            <input name="exportCtrl" type="checkbox">
            Export-controlled destination
          </label>
          <label class="dq-toggle">
            <input name="clauses" type="checkbox">
            Non-standard legal terms
          </label>
          <label class="dq-toggle">
            <input name="ramp" type="checkbox">
            Multi-year price ramp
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
        value: data.get('value'),
        term: data.get('term'),
        discount: data.get('discount'),
        net: data.get('net'),
        geo: data.get('geo'),
        credit: data.get('credit'),
        exportCtrl: data.get('exportCtrl') === 'on',
        clauses: data.get('clauses') === 'on',
        ramp: data.get('ramp') === 'on',
      });
      const mark = { pass: 'Pass', review: 'Review', fail: 'Fail' };
      out.hidden = false;
      out.innerHTML = `
        <p class="dq-result is-${result.overall}"><strong>${esc(result.heading)}</strong></p>
        <ul class="dq-list">
          ${result.checks.map((c) => `
            <li class="${c.status === 'pass' ? 'is-pass' : c.status === 'fail' ? 'is-fail' : 'is-flag'}">
              <span class="dq-mark">${mark[c.status]}</span>
              <span><strong>${esc(c.label)}</strong> ${esc(c.note)}</span>
            </li>`).join('')}
        </ul>
        <p class="dq-route"><strong>${esc(result.routing)}</strong> ${esc(result.why)}</p>`;
    };
    form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  }

  // =====================================================================
  //  5. CLOSE DEAL TRACKER — sample dashboard
  // =====================================================================
  const TR_PREV = 'Nov';
  const TR_CURR = 'Dec';
  const TR_GEOS = ['NA', 'EMEA', 'APAC', 'LATAM'];
  const TR_TYPES = ['Seller-led', 'Standard'];
  const TR_GEO_COLOR = { NA: '#0B3954', EMEA: '#E8735A', APAC: '#4E8AA8', LATAM: '#C4A46A' };
  const TR_TYPE_COLOR = { 'Seller-led': '#0B3954', Standard: '#E8735A' };
  const TR_BUCKETS = [
    { label: 'Up to $500K', max: 500_000 },
    { label: '$500K–$1M', max: 1_000_000 },
    { label: '$1M–$5M', max: 5_000_000 },
    { label: '$5M–$10M', max: 10_000_000 },
    { label: '$10M–$25M', max: 25_000_000 },
    { label: '$25M–$50M', max: 50_000_000 },
  ];
  const TR_PAGE = 10;

  // Illustrative, anonymized closed deals. value is commitment in dollars.
  const TRACKER_DEALS = [
    { customer: 'Customer A', type: 'Seller-led', geo: 'NA', value: 250_000, years: 1, cycle: 12, month: 'Nov' },
    { customer: 'Customer B', type: 'Seller-led', geo: 'EMEA', value: 400_000, years: 2, cycle: 13, month: 'Dec' },
    { customer: 'Customer C', type: 'Standard', geo: 'APAC', value: 300_000, years: 1, cycle: 26, month: 'Nov' },
    { customer: 'Customer D', type: 'Seller-led', geo: 'LATAM', value: 450_000, years: 3, cycle: 14, month: 'Dec' },
    { customer: 'Customer E', type: 'Standard', geo: 'NA', value: 200_000, years: 1, cycle: 28, month: 'Dec' },
    { customer: 'Customer F', type: 'Seller-led', geo: 'EMEA', value: 350_000, years: 2, cycle: 13, month: 'Nov' },
    { customer: 'Customer G', type: 'Seller-led', geo: 'NA', value: 500_000, years: 3, cycle: 15, month: 'Nov' },
    { customer: 'Customer H', type: 'Standard', geo: 'APAC', value: 480_000, years: 2, cycle: 26, month: 'Dec' },
    { customer: 'Customer I', type: 'Seller-led', geo: 'NA', value: 700_000, years: 3, cycle: 14, month: 'Dec' },
    { customer: 'Customer J', type: 'Standard', geo: 'EMEA', value: 850_000, years: 2, cycle: 30, month: 'Nov' },
    { customer: 'Customer K', type: 'Seller-led', geo: 'APAC', value: 650_000, years: 1, cycle: 14, month: 'Nov' },
    { customer: 'Customer L', type: 'Seller-led', geo: 'LATAM', value: 900_000, years: 3, cycle: 16, month: 'Nov' },
    { customer: 'Customer M', type: 'Standard', geo: 'NA', value: 750_000, years: 2, cycle: 27, month: 'Dec' },
    { customer: 'Customer N', type: 'Seller-led', geo: 'EMEA', value: 800_000, years: 5, cycle: 15, month: 'Dec' },
    { customer: 'Customer O', type: 'Seller-led', geo: 'APAC', value: 950_000, years: 3, cycle: 17, month: 'Dec' },
    { customer: 'Customer P', type: 'Seller-led', geo: 'NA', value: 1_500_000, years: 3, cycle: 14, month: 'Nov' },
    { customer: 'Customer Q', type: 'Standard', geo: 'EMEA', value: 2_000_000, years: 2, cycle: 32, month: 'Nov' },
    { customer: 'Customer R', type: 'Seller-led', geo: 'APAC', value: 2_500_000, years: 5, cycle: 15, month: 'Nov' },
    { customer: 'Customer S', type: 'Seller-led', geo: 'LATAM', value: 1_200_000, years: 2, cycle: 13, month: 'Dec' },
    { customer: 'Customer T', type: 'Standard', geo: 'NA', value: 3_000_000, years: 3, cycle: 29, month: 'Nov' },
    { customer: 'Customer U', type: 'Seller-led', geo: 'EMEA', value: 4_000_000, years: 5, cycle: 17, month: 'Dec' },
    { customer: 'Customer V', type: 'Seller-led', geo: 'APAC', value: 3_500_000, years: 3, cycle: 15, month: 'Nov' },
    { customer: 'Customer W', type: 'Standard', geo: 'LATAM', value: 4_500_000, years: 2, cycle: 34, month: 'Nov' },
    { customer: 'Customer X', type: 'Seller-led', geo: 'NA', value: 6_000_000, years: 5, cycle: 15, month: 'Dec' },
    { customer: 'Customer Y', type: 'Standard', geo: 'EMEA', value: 7_500_000, years: 3, cycle: 31, month: 'Dec' },
    { customer: 'Customer Z', type: 'Seller-led', geo: 'APAC', value: 8_000_000, years: 5, cycle: 16, month: 'Nov' },
    { customer: 'Customer AA', type: 'Seller-led', geo: 'LATAM', value: 5_500_000, years: 3, cycle: 14, month: 'Nov' },
    { customer: 'Customer AB', type: 'Standard', geo: 'NA', value: 9_000_000, years: 5, cycle: 33, month: 'Dec' },
    { customer: 'Customer AC', type: 'Seller-led', geo: 'EMEA', value: 6_500_000, years: 3, cycle: 15, month: 'Dec' },
    { customer: 'Customer AD', type: 'Seller-led', geo: 'NA', value: 12_000_000, years: 5, cycle: 15, month: 'Dec' },
    { customer: 'Customer AE', type: 'Standard', geo: 'APAC', value: 18_000_000, years: 3, cycle: 34, month: 'Nov' },
    { customer: 'Customer AF', type: 'Seller-led', geo: 'EMEA', value: 15_000_000, years: 5, cycle: 16, month: 'Dec' },
    { customer: 'Customer AG', type: 'Seller-led', geo: 'LATAM', value: 22_000_000, years: 5, cycle: 17, month: 'Dec' },
    { customer: 'Customer AH', type: 'Seller-led', geo: 'NA', value: 28_000_000, years: 5, cycle: 17, month: 'Nov' },
    { customer: 'Customer AI', type: 'Standard', geo: 'EMEA', value: 35_000_000, years: 5, cycle: 30, month: 'Nov' },
    { customer: 'Customer AJ', type: 'Seller-led', geo: 'APAC', value: 45_000_000, years: 5, cycle: 18, month: 'Dec' },
  ];

  function trackerRows(k) {
    if (k === 'seller') return TRACKER_DEALS.filter((d) => d.type === 'Seller-led');
    if (k === 'standard') return TRACKER_DEALS.filter((d) => d.type === 'Standard');
    return TRACKER_DEALS;
  }

  function trSum(rows, key) {
    return rows.reduce((s, d) => s + d[key], 0);
  }

  function trAvg(rows) {
    return rows.length ? trSum(rows, 'cycle') / rows.length : null;
  }

  function fmtMoney(n) {
    if (n == null) return '—';
    if (Math.abs(n) >= 1_000_000) {
      const m = Math.round((n / 1_000_000) * 100) / 100;
      let s = m.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
      return `$${s}M`;
    }
    const k = Math.round((n / 1000) * 10) / 10;
    const s = k.toFixed(1).replace(/\.0$/, '');
    return `$${s}K`;
  }

  function fmtDays(n, withUnit = true) {
    if (n == null) return '—';
    const r = Math.round(n * 10) / 10;
    const s = Number.isInteger(r) ? String(r) : r.toFixed(1);
    return withUnit ? `${s} days` : s;
  }

  function fmtYears(y) {
    return y === 1 ? '1 yr' : `${y} yrs`;
  }

  function trBucket(value) {
    for (const b of TR_BUCKETS) {
      if (value <= b.max) return b.label;
    }
    return TR_BUCKETS[TR_BUCKETS.length - 1].label;
  }

  function groupStats(rows, key, order) {
    return order.map((name) => {
      const sub = rows.filter((d) => d[key] === name);
      return {
        name,
        count: sub.length,
        revenue: trSum(sub, 'value'),
        cycle: trAvg(sub),
      };
    });
  }

  function donutChart(slices, centerTop, centerBottom) {
    const total = slices.reduce((s, x) => s + x.value, 0);
    const cx = 70, cy = 70, r = 48;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const rings = slices.filter((s) => s.value > 0).map((s) => {
      const len = total ? (s.value / total) * circ : 0;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="18"
        stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"></circle>`;
      offset += len;
      return el;
    }).join('');
    const legend = slices.map((s) => {
      const pct = total ? (s.value / total) * 100 : 0;
      const pctLabel = total ? `${pct.toFixed(1).replace(/\.0$/, '')}%` : '—';
      return `<li>
        <span class="tr-swatch" style="background:${s.color}"></span>
        <span class="tr-leg-name">${esc(s.label)}</span>
        <span class="tr-leg-val">${fmtMoney(s.value)}</span>
        <span class="tr-leg-pct">${pctLabel}</span>
      </li>`;
    }).join('');
    return `<div class="tr-donut-card">
      <svg class="tr-donut" viewBox="0 0 140 140" role="img" aria-label="${esc(centerBottom)} ${esc(centerTop)}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(11,57,84,.08)" stroke-width="18"></circle>
        ${rings}
        <text class="tr-donut-top" x="${cx}" y="${cy - 2}" text-anchor="middle">${esc(centerTop)}</text>
        <text class="tr-donut-sub" x="${cx}" y="${cy + 14}" text-anchor="middle">${esc(centerBottom)}</text>
      </svg>
      <ul class="tr-legend">${legend}</ul>
    </div>`;
  }

  function velocityBars(items, colors) {
    const max = Math.max(...items.map((i) => i.cycle || 0), 1);
    const rows = items.map((i) => {
      const w = i.cycle == null ? 0 : (i.cycle / max) * 100;
      const color = colors[i.name] || '#0B3954';
      return `<div class="tr-vrow">
        <span class="tr-vname">${esc(i.name)}</span>
        <span class="tr-vtrack"><span class="tr-vfill" style="width:${w.toFixed(1)}%;background:${color}"></span></span>
        <span class="tr-vdays">${i.cycle == null ? '—' : fmtDays(i.cycle)}</span>
      </div>`;
    }).join('');
    return `<div class="tr-vbars">${rows}</div>`;
  }

  function deltaBits(curr, prev, kind) {
    if (curr == null || prev == null) return { text: '—', cls: 'is-flat' };
    const delta = curr - prev;
    const lowerBetter = kind === 'days';
    let cls = 'is-flat';
    if (delta !== 0) {
      const good = lowerBetter ? delta < 0 : delta > 0;
      cls = good ? 'is-good' : 'is-bad';
    }
    const arrow = delta > 0 ? '▲' : delta < 0 ? '▼' : '';
    let mag;
    if (kind === 'money') mag = fmtMoney(Math.abs(delta));
    else if (kind === 'days') mag = `${fmtDays(Math.abs(delta), false)}d`;
    else mag = String(Math.abs(Math.round(delta)));
    const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
    const text = [arrow, `${sign}${mag}`].filter(Boolean).join(' ');
    return { text, cls };
  }

  function momCards(rows, key, order) {
    return `<div class="tr-mom-grid">${order.map((name) => {
      const prev = rows.filter((d) => d[key] === name && d.month === TR_PREV);
      const curr = rows.filter((d) => d[key] === name && d.month === TR_CURR);
      const prevRev = prev.length ? trSum(prev, 'value') : 0;
      const currRev = curr.length ? trSum(curr, 'value') : 0;
      const prevCyc = trAvg(prev);
      const currCyc = trAvg(curr);
      const dRev = deltaBits(currRev, prevRev, 'money');
      const dCnt = deltaBits(curr.length, prev.length, 'count');
      const dCyc = (prevCyc == null || currCyc == null)
        ? { text: '—', cls: 'is-flat' }
        : deltaBits(currCyc, prevCyc, 'days');
      return `<article class="tr-mom-card">
        <h4>${esc(name)}</h4>
        <div class="tr-mom-line"><span>Revenue</span><span>${fmtMoney(prevRev)} → ${fmtMoney(currRev)}</span><span class="tr-delta ${dRev.cls}">${dRev.text}</span></div>
        <div class="tr-mom-line"><span>Deals</span><span>${prev.length} → ${curr.length}</span><span class="tr-delta ${dCnt.cls}">${dCnt.text}</span></div>
        <div class="tr-mom-line"><span>Velocity</span><span>${fmtDays(prevCyc)} → ${fmtDays(currCyc)}</span><span class="tr-delta ${dCyc.cls}">${dCyc.text}</span></div>
      </article>`;
    }).join('')}</div>`;
  }

  function bucketTable(rows) {
    const body = TR_BUCKETS.map((b) => {
      const sub = rows.filter((d) => trBucket(d.value) === b.label);
      return `<tr>
        <td>${esc(b.label)}</td>
        <td>${sub.length}</td>
        <td>${fmtMoney(trSum(sub, 'value'))}</td>
        <td>${fmtDays(trAvg(sub))}</td>
      </tr>`;
    }).join('');
    const totalRev = trSum(rows, 'value');
    return `<div class="tr-table-wrap" tabindex="0" aria-label="Deal velocity by deal size. Scroll sideways on a small screen.">
      <table class="tr-table tr-bucket-table">
        <thead>
          <tr>
            <th scope="col">Deal size</th>
            <th scope="col">Deals</th>
            <th scope="col">Total value</th>
            <th scope="col">Avg cycle time</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            <td>${rows.length}</td>
            <td>${fmtMoney(totalRev)}</td>
            <td>${fmtDays(trAvg(rows))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="tr-bucket-note">Size buckets include the upper bound, so a $500K deal is in “Up to $500K”.</p>`;
  }

  function dealsTable(rows, showAll) {
    const visible = showAll ? rows : rows.slice(0, TR_PAGE);
    const body = visible.map((d) => `
      <tr>
        <td>${esc(d.customer)}</td>
        <td>${esc(d.type)}</td>
        <td>${esc(d.geo)}</td>
        <td>${fmtMoney(d.value)}</td>
        <td>${fmtYears(d.years)}</td>
        <td>${d.cycle} days</td>
        <td>${esc(d.month)}</td>
        <td><a class="tr-approve" href="#" title="Sample link, approvals live in an internal system.">View approval ↗</a></td>
      </tr>`).join('');
    const more = rows.length > TR_PAGE
      ? `<button type="button" class="tr-more" data-tr-more>${showAll ? 'Show fewer' : `Show all ${rows.length} deals`}</button>`
      : '';
    return `
      <div class="tr-table-wrap" tabindex="0" aria-label="Sample closed deals. Scroll sideways on a small screen.">
        <table class="tr-table">
          <thead>
            <tr>
              <th scope="col">Customer</th>
              <th scope="col">Deal type</th>
              <th scope="col">Geo</th>
              <th scope="col">Commitment value</th>
              <th scope="col">Deal terms</th>
              <th scope="col">Deal cycle time</th>
              <th scope="col">Month</th>
              <th scope="col">Approval</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      ${more}`;
  }

  function buildTracker(slot) {
    slot.innerHTML = `
      <div class="demo-box tr-demo">
        <div class="demo-head">
          <div class="demo-title">Sample close-deal view</div>
          <span class="demo-label">Sample (anonymized)</span>
        </div>
        <div class="tr-tabs" role="tablist" aria-label="Deal type filter">
          <button type="button" class="tr-tab" role="tab" data-k="all" aria-selected="true">All</button>
          <button type="button" class="tr-tab" role="tab" data-k="seller" aria-selected="false">Seller-led</button>
          <button type="button" class="tr-tab" role="tab" data-k="standard" aria-selected="false">Standard</button>
        </div>
        <div class="tr-kpis">
          <div class="tr-kpi"><div class="tr-num" data-tr="closed"></div><div class="tr-cap">Deals closed</div></div>
          <div class="tr-kpi"><div class="tr-num" data-tr="revenue"></div><div class="tr-cap">Total commitment</div></div>
          <div class="tr-kpi"><div class="tr-num" data-tr="cycle"></div><div class="tr-cap">Avg cycle time</div></div>
          <div class="tr-kpi"><div class="tr-num" data-tr="mix"></div><div class="tr-cap">Seller-led mix</div></div>
        </div>

        <h3 class="tr-section">High-level view</h3>
        <div class="tr-pies" data-tr-pies></div>

        <h3 class="tr-section">Deal velocity</h3>
        <p class="tr-section-sub">Average cycle time, in days. Shorter is faster.</p>
        <div class="tr-vel-grid" data-tr-vel></div>

        <h3 class="tr-section">Month-over-month · ${TR_PREV} → ${TR_CURR}</h3>
        <p class="tr-mom-headline" data-tr-mom-head></p>
        <p class="tr-subhead">By geo</p>
        <div data-tr-mom-geo></div>
        <p class="tr-subhead">By deal type</p>
        <div data-tr-mom-type></div>

        <h3 class="tr-section">Deal velocity by deal size</h3>
        <div data-tr-buckets></div>

        <h3 class="tr-section">Closed deals</h3>
        <p class="tr-toast" data-tr-toast role="status" hidden></p>
        <div data-tr-table></div>
        <p class="dq-note">Illustrative sample only. Figures are rounded and not from a live system. Blue deltas are favorable; coral deltas are unfavorable. For velocity, fewer days is favorable.</p>
      </div>`;

    const toast = slot.querySelector('[data-tr-toast]');
    let toastTimer = null;
    let filter = 'all';
    let showAll = false;

    const showToast = (msg) => {
      toast.hidden = false;
      toast.textContent = msg;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.hidden = true; toast.textContent = ''; }, 4000);
    };

    const paint = () => {
      const rows = trackerRows(filter);
      const closed = rows.length;
      const revenue = trSum(rows, 'value');
      const cycle = trAvg(rows);
      const sellerN = rows.filter((d) => d.type === 'Seller-led').length;
      const mix = closed ? Math.round((100 * sellerN) / closed) : 0;

      slot.querySelector('[data-tr="closed"]').textContent = String(closed);
      slot.querySelector('[data-tr="revenue"]').textContent = fmtMoney(revenue);
      slot.querySelector('[data-tr="cycle"]').textContent = fmtDays(cycle);
      slot.querySelector('[data-tr="mix"]').textContent = `${mix}%`;

      const geo = groupStats(rows, 'geo', TR_GEOS);
      const types = groupStats(rows, 'type', TR_TYPES);
      slot.querySelector('[data-tr-pies]').innerHTML =
        `<div><p class="tr-subhead">Revenue by geo</p>${donutChart(
          geo.map((g) => ({ label: g.name, value: g.revenue, color: TR_GEO_COLOR[g.name] })),
          fmtMoney(revenue),
          'Total'
        )}</div>` +
        `<div><p class="tr-subhead">Revenue by deal type</p>${donutChart(
          types.map((g) => ({ label: g.name, value: g.revenue, color: TR_TYPE_COLOR[g.name] })),
          fmtMoney(revenue),
          'Total'
        )}</div>`;

      slot.querySelector('[data-tr-vel]').innerHTML =
        `<div><p class="tr-subhead">By deal type</p>${velocityBars(types, TR_TYPE_COLOR)}</div>` +
        `<div><p class="tr-subhead">By geo</p>${velocityBars(geo, TR_GEO_COLOR)}</div>`;

      const prev = rows.filter((d) => d.month === TR_PREV);
      const curr = rows.filter((d) => d.month === TR_CURR);
      const dRev = deltaBits(trSum(curr, 'value'), trSum(prev, 'value'), 'money');
      const dCnt = deltaBits(curr.length, prev.length, 'count');
      const dCyc = deltaBits(trAvg(curr), trAvg(prev), 'days');
      slot.querySelector('[data-tr-mom-head]').innerHTML =
        `${TR_CURR} vs ${TR_PREV}: revenue <span class="tr-delta ${dRev.cls}">${dRev.text}</span>` +
        ` · deals <span class="tr-delta ${dCnt.cls}">${dCnt.text}</span>` +
        ` · velocity <span class="tr-delta ${dCyc.cls}">${dCyc.text}</span>`;

      slot.querySelector('[data-tr-mom-geo]').innerHTML = momCards(rows, 'geo', TR_GEOS);
      slot.querySelector('[data-tr-mom-type]').innerHTML = momCards(rows, 'type', TR_TYPES);
      slot.querySelector('[data-tr-buckets]').innerHTML = bucketTable(rows);
      slot.querySelector('[data-tr-table]').innerHTML = dealsTable(rows, showAll);
      slot.querySelectorAll('.tr-tab').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.k === filter)));
    };

    slot.querySelectorAll('.tr-tab').forEach((t) => t.addEventListener('click', () => {
      filter = t.dataset.k;
      showAll = false;
      paint();
    }));
    slot.addEventListener('click', (e) => {
      const more = e.target.closest('[data-tr-more]');
      if (more) {
        showAll = !showAll;
        paint();
        return;
      }
      const a = e.target.closest('.tr-approve');
      if (!a) return;
      e.preventDefault();
      showToast('Sample link, approvals live in an internal system.');
    });
    paint();
  }

  function trackerHeadline(rows) {
    const closed = rows.length;
    const revenue = trSum(rows, 'value');
    const cycle = trAvg(rows);
    const sellerN = rows.filter((d) => d.type === 'Seller-led').length;
    const mix = closed ? Math.round((100 * sellerN) / closed) : 0;
    return { closed, revenue, cycle, mix };
  }

  function buildTrackerTeaser(slot) {
    const holder = slot.closest('[data-demo]');
    const href = (holder && holder.dataset.demoPage) || 'close-deal-tracker.html';
    const s = trackerHeadline(TRACKER_DEALS);
    slot.innerHTML = `
      <a class="tr-teaser" href="${esc(href)}">
        <div class="demo-box tr-demo">
          <div class="demo-head">
            <div class="demo-title">Sample close-deal view</div>
            <span class="demo-label">Sample (anonymized)</span>
          </div>
          <div class="tr-kpis">
            <div class="tr-kpi"><div class="tr-num">${s.closed}</div><div class="tr-cap">Deals closed</div></div>
            <div class="tr-kpi"><div class="tr-num">${esc(fmtMoney(s.revenue))}</div><div class="tr-cap">Total commitment</div></div>
            <div class="tr-kpi"><div class="tr-num">${esc(fmtDays(s.cycle))}</div><div class="tr-cap">Avg cycle time</div></div>
            <div class="tr-kpi"><div class="tr-num">${s.mix}%</div><div class="tr-cap">Seller-led mix</div></div>
          </div>
          <p class="tr-teaser-cta"><span>Open the live dashboard →</span></p>
        </div>
      </a>`;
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
    if (kind === 'tracker-teaser') buildTrackerTeaser(slot);
  });
})();
