// Renders the page from window.CONTENT (content.js). No edits needed here to change text.
(() => {
  const C = window.CONTENT;
  const $ = (id) => document.getElementById(id);
  const fill = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
  const chips = (items) => `<div class="chips">${items.map((i) => `<span>${i}</span>`).join('')}</div>`;
  const hide = (id) => { const el = $(id); if (el) el.remove(); };


  const escapeHtml = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const inlineMd = (s) => escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\*)([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

  const mdTable = (rows) => {
    const cells = (row) => row.split('|').slice(1, -1).map((c) => c.trim());
    const header = cells(rows[0]);
    const start = rows[1] && /---/.test(rows[1]) ? 2 : 1;
    const body = rows.slice(start).map(cells);
    return `<div class="writing-table-wrap"><table class="writing-table"><thead><tr>${
      header.map((c) => `<th>${inlineMd(c)}</th>`).join('')
    }</tr></thead><tbody>${
      body.map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join('')}</tr>`).join('')
    }</tbody></table></div>`;
  };

  const mdToHtml = (md) => {
    const lines = String(md).replace(/\r\n/g, '\n').trim().split('\n');
    const html = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim() === '') { i += 1; continue; }
      if (line.startsWith('### ')) { html.push(`<h4>${inlineMd(line.slice(4))}</h4>`); i += 1; continue; }
      if (line.startsWith('## ')) { html.push(`<h3>${inlineMd(line.slice(3))}</h3>`); i += 1; continue; }
      if (line.startsWith('# ')) { html.push(`<h2>${inlineMd(line.slice(2))}</h2>`); i += 1; continue; }
      if (line.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i += 1; }
        html.push(mdTable(rows));
        continue;
      }
      if (/^\s*-\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*-\s+/, ''));
          i += 1;
        }
        html.push(`<ul>${items.map((it) => `<li>${inlineMd(it)}</li>`).join('')}</ul>`);
        continue;
      }
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !lines[i].startsWith('#') &&
        !lines[i].startsWith('|') &&
        !/^\s*-\s+/.test(lines[i])
      ) {
        para.push(lines[i]);
        i += 1;
      }
      const joined = (para.length > 1 && /^\*\*Q:/.test(para[0]))
        ? para.map(inlineMd).join('<br>')
        : inlineMd(para.join(' '));
      html.push(`<p>${joined}</p>`);
    }
    return html.join('\n');
  };

  const writingCard = (w) => `
    <a class="project writing" href="${w.page}">
      <div class="project-tag">${w.tag}</div>
      <h3>${w.title}</h3>
      <p>${w.summary}</p>
      <span class="read-more">Read →</span>
    </a>`;


  // Section numbers ("01", "02"...) are assigned in page order after hidden sections are removed.
  if (!C.show.learnings) { hide('learnings'); document.querySelectorAll('[data-nav="learnings"]').forEach((a) => a.remove()); }
  if (!C.show.writing) { hide('writing'); document.querySelectorAll('[data-nav="writing"]').forEach((a) => a.remove()); }

  // HERO
  fill('hero-eyebrow', C.hero.eyebrow);
  fill('hero-headline', C.hero.headline);
  fill('hero-lede', C.hero.lede);

  // ABOUT
  fill('about-heading', C.about.heading);
  fill('about-copy', C.about.paragraphs.map((p) => `<p>${p}</p>`).join(''));
  const photo = $('about-photo');
  if (photo) photo.src = C.about.photo;

  // EXPERIENCE
  const tl = (e) => `
    <li class="${e.current ? 'current' : ''}">
      <div class="tl-date">${e.dates}</div>
      <div class="tl-body">
        <h3>${e.title}</h3>
        <div class="tl-org">${e.org}</div>
        ${e.summary ? `<p class="tl-summary">${e.summary}</p>` : ''}
        ${e.highlights ? `<ul class="tl-list">${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>` : ''}
      </div>
    </li>`;
  fill('experience-list', C.experience.map(tl).join(''));
  fill('education-list', C.education.map((e) => tl({ ...e })).join(''));

  // CAPABILITIES
  fill('capabilities-list', C.capabilities.map((c) => `
    <article class="card"><div class="card-icon">◆</div><h3>${c.title}</h3><p>${c.text}</p>${c.proof ? `<p class="card-proof">${c.proof}</p>` : ''}</article>`).join(''));

  // ACCOMPLISHMENTS
  fill('stats-list', C.stats.map((s) => `
    <div class="stat"><div class="stat-num">${s.num}</div><div class="stat-label">${s.label}</div></div>`).join(''));
  if (!C.wins || !C.wins.length) { hide('wins-list'); }
  else fill('wins-list', C.wins.map((w) => `<li${w.id ? ` id="${w.id}"` : ''}><strong>${w.title}</strong> ${w.text}</li>`).join(''));

  // PROJECTS — home cards (plain links to the case studies)
  fill('projects-cards', C.projects.map((p) => `
    <a class="project" href="projects.html#${p.id}">
      <div class="project-tag">${p.tag}</div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      ${chips(p.chips)}
      <span class="read-more">Details →</span>
    </a>`).join(''));

  const projectBlocks = (p) => {
    if (p.body) return mdToHtml(p.body);
    const block = (heading, text) => text ? `<h3>${heading}</h3><p>${text}</p>` : '';
    return [
      block('Problem', p.problem || p.story),
      block('What I built', p.built),
      block('How', p.how),
      block('Results', p.results || p.result),
    ].join('');
  };

  // PROJECTS — detail page
  fill('projects-detail', C.projects.map((p) => `
    <article class="project-detail reveal" id="${p.id}">
      <div class="project-tag">${p.tag}</div>
      <h2>${p.title}</h2>
      <p class="lede">${p.summary}</p>
      ${p.placeholder ? '<p class="coming-soon">Full case study coming soon.</p>' : ''}
      ${projectBlocks(p)}
      ${p.demo ? `<div class="demo" data-demo="${p.demo}"${p.demoPage ? ` data-demo-page="${p.demoPage}"` : ''} data-demo-slot></div>` : ''}
      ${chips(p.chips)}
      ${p.link ? `<a class="btn btn-primary detail-link" href="${p.link.url}" target="_blank" rel="noopener">${p.link.label} →</a>` : ''}
    </article>`).join(''));


  // WRITING — home and index cards
  if (C.writing) {
    const cards = C.writing.map(writingCard).join('');
    fill('writing-cards', cards);
    fill('writing-index', cards);

    const articleHost = $('writing-article');
    if (articleHost) {
      const w = C.writing.find((x) => x.id === articleHost.dataset.writingId);
      if (w) {
        fill('writing-tag', w.tag);
        fill('writing-title', w.title);
        fill('writing-lede', w.lede);
        articleHost.innerHTML = mdToHtml(w.body);
        document.title = `${w.title} — Rob Liu`;
      }
    }
  }

  // STACK
  fill('stack-list', C.stack.map((g) => `
    <div class="stack-group"><h3>${g.group}</h3>${chips(g.items)}</div>`).join(''));

  // LEARNINGS
  fill('learnings-list', C.learnings.map((l) => `<li><h3>${l.title}</h3><p>${l.text}</p></li>`).join(''));

  // CONTACT
  const k = C.contact;
  fill('contact-heading', k.heading);
  fill('contact-sub', k.sub);
  const email = `${k.emailUser}@${k.emailDomain}`;
  fill('contact-actions', `
    <a href="${k.linkedin}" class="btn btn-primary" target="_blank" rel="noopener">LinkedIn</a>
    <a href="${k.github}" class="btn btn-ghost" target="_blank" rel="noopener">GitHub</a>
    ${k.resume ? `<a href="${k.resume}" class="btn btn-ghost" download>Download résumé</a>` : ''}`);
  fill('contact-email', `<a href="mailto:${email}">${email}</a>`);
  fill('contact-location', k.location || '');
  fill('footer-location', k.location);
  document.querySelectorAll('[data-resume]').forEach((a) => {
    if (k.resume) {
      a.href = k.resume;
      a.setAttribute('download', '');
    } else {
      a.remove();
    }
  });

  // Number visible sections 01, 02, ...
  document.querySelectorAll('.section-label span').forEach((s, i) => { s.textContent = String(i + 1).padStart(2, '0'); });

  const y = $('year');
  if (y) y.textContent = new Date().getFullYear();
})();
