/* JSON-driven portfolio: fetch -> check -> parse -> render -> interactions */
(() => {
  'use strict';

  const DATA_URL = 'data/portfolio.json'; // relative path: works on GitHub Pages subpath
  const $ = (sel, root = document) => root.querySelector(sel);

  /** Small DOM helper. Uses textContent only, so JSON text is never parsed as HTML. */
  function h(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(props)) {
      if (val === null || val === undefined || val === false) continue;
      if (key === 'class') node.className = val;
      else if (key === 'text') node.textContent = val;
      else node.setAttribute(key, val);
    }
    children.flat().forEach(c => {
      if (c !== null && c !== undefined) node.append(c);
    });
    return node;
  }

  /* ---------- 1. Fetch, check, parse ---------- */
  async function loadPortfolio() {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Could not load ${DATA_URL} (HTTP ${response.status}).`);
    }
    const data = await response.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('portfolio.json: root must be an object.');
    }
    ['personalInfo', 'socialLinks', 'skills', 'education', 'projects'].forEach(key => {
      if (!(key in data)) throw new Error(`portfolio.json is missing "${key}".`);
    });
    if (!data.personalInfo || typeof data.personalInfo !== 'object' || Array.isArray(data.personalInfo)) {
      throw new Error('portfolio.json: "personalInfo" must be an object.');
    }
    ['socialLinks', 'skills', 'education', 'projects'].forEach(key => {
      if (!Array.isArray(data[key])) throw new Error(`portfolio.json: "${key}" must be a list.`);
    });
    return data;
  }

  /* ---------- 2. Render (generic: loops over arrays, no per-item markup) ---------- */
  function renderHero(p) {
    const fullName = typeof p.fullName === 'string' ? p.fullName.trim() : '';
    document.title = fullName ? `${fullName} | Portfolio` : 'Portfolio';
    $('meta[name="description"]').setAttribute('content', p.siteDescription || p.tagline);
    const nameParts = fullName.split(/\s+/).filter(Boolean);
    const firstInitial = nameParts.length ? Array.from(nameParts[0])[0] : '';
    const lastInitial = nameParts.length > 1 ? Array.from(nameParts[nameParts.length - 1])[0] : '';
    const initials = `${firstInitial}${lastInitial}`.toUpperCase();
    const brand = $('#brand');
    brand.textContent = initials;
    brand.hidden = !initials;
    const role = typeof p.role === 'string' ? p.role.trim() : '';
    $('#hero-role').textContent = role;
    $('#hero-name').textContent =
      typeof p.heroName === 'string' && p.heroName.trim() ? p.heroName.trim() : fullName || role;
    $('#hero-tagline').textContent = p.tagline;
    const cta = $('#hero-cta');
    cta.textContent = p.ctaText;
    cta.setAttribute('href', p.ctaLink);
    const github = $('#hero-github');
    const githubLink = (window.portfolioSocialLinks || []).find(link => link.platform === 'GitHub');
    if (githubLink && typeof githubLink.url === 'string' && githubLink.url) {
      github.textContent = githubLink.platform || githubLink.label || '';
      github.setAttribute('href', githubLink.url);
      github.hidden = !github.textContent;
    } else {
      github.textContent = '';
      github.removeAttribute('href');
      github.hidden = true;
    }
    const img = $('#hero-img');
    img.setAttribute('src', p.profileImage);
    img.setAttribute('alt', p.profileAlt);
  }

  function renderAbout(p) {
    $('#about-text').replaceChildren(...p.about.map(text => h('p', { text })));
    $('#interests').replaceChildren(...p.interests.map(text => h('li', { text })));
    $('#goals').textContent = p.goals;
  }

  function renderSkills(skills) {
    $('#skills-list').replaceChildren(...skills.map(group =>
      h('article', { class: 'card' },
        h('h3', { text: group.category }),
        h('ul', { class: 'chips' }, group.items.map(item => h('li', { text: item })))
      )
    ));
  }

  function projectSubjectText(project) {
    const subject = typeof project.subject === 'string' ? project.subject.trim() : '';
    if (!subject) return '';
    const team = typeof project.team === 'string' ? project.team.trim() : '';
    return team ? `${subject} · ${team}` : subject;
  }

  function projectCard(pr, index) {
    const subject = projectSubjectText(pr);
    const linkNote = typeof pr.linkNote === 'string' ? pr.linkNote.trim() : '';
    const hasLink = Boolean((pr.links && pr.links.length) || pr.link);
    const projectLinks = (pr.links && pr.links.length
      ? pr.links.map(link => h('a', {
          class: 'link',
          href: link.url,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: link.label
        }))
      : pr.link ? [h('a', {
          class: 'link',
          href: pr.link,
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': `View project: ${pr.title} (opens in a new tab)`,
          text: 'View project'
        })] : []).concat([
      h('button', {
        type: 'button',
        class: 'project-details',
        'data-index': String(index),
        text: 'View details'
      })
    ]);
    return h('article', { class: 'card project' },
      h('img', { src: pr.image, alt: pr.imageAlt || pr.title, width: '800', height: '500', loading: 'lazy' }),
      h('div', { class: 'card-body' },
        subject ? h('p', { class: 'project-subject', text: subject }) : null,
        h('h3', { text: pr.title }),
        h('p', { text: pr.description }),
        h('ul', { class: 'chips small' }, pr.technologies.map(t => h('li', { text: t }))),
        h('div', { class: 'project-links' },
          !hasLink && linkNote ? h('span', { class: 'project-link-note', text: linkNote }) : null,
          projectLinks
        )
      )
    );
  }

  function renderProjects(entries) {
    $('#projects-list').replaceChildren(...entries.map(({ project, index }) => projectCard(project, index)));
    $('#projects-empty').hidden = entries.length > 0;
    $('#project-count').textContent = `Showing ${entries.length} project${entries.length === 1 ? '' : 's'}`;
  }

  function renderEducation(list) {
    $('#education-list').replaceChildren(...list.map(ed =>
      h('article', { class: 'edu' },
        h('p', { class: 'edu-years', text: ed.years }),
        h('div', {},
          h('h3', { text: ed.program }),
          h('p', { class: 'edu-school', text: ed.institution }),
          h('p', { text: ed.description })
        )
      )
    ));
  }

  function renderContact(p, links) {
    $('#contact-lead').textContent = p.contactIntro;
    const items = [
      h('li', {}, h('span', { class: 'contact-label', text: 'Email' }),
        h('a', { href: `mailto:${p.email}`, text: p.email })),
      ...links.map(l => h('li', {}, h('span', { class: 'contact-label', text: l.platform }),
        h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer', text: l.label || l.url })))
    ];
    $('#contact-list').replaceChildren(...items);
  }

  function renderFooter(p) {
    const fullName = typeof p.fullName === 'string' ? p.fullName.trim() : '';
    const year = new Date().getFullYear();
    $('#footer-text').textContent = fullName
      ? `© ${year} ${fullName}. All rights reserved.`
      : `© ${year}`;
  }

  /* ---------- 3. Interactions ---------- */
  // Feature 1 + 2: project filter (buttons built from the data) and live search
  function setupProjectFilters(projects) {
    const techs = ['All', ...new Set(projects.flatMap(p => p.technologies))];
    const indexedProjects = projects.map((project, index) => ({ project, index }));
    let activeTech = 'All';
    const search = $('#project-search');

    const apply = () => {
      const q = search.value.trim().toLowerCase();
      const filtered = indexedProjects.filter(({ project: p }) => {
        const techOk = activeTech === 'All' || p.technologies.includes(activeTech);
        const text = `${p.title} ${p.description} ${p.technologies.join(' ')}`.toLowerCase();
        return techOk && text.includes(q);
      });
      renderProjects(filtered);
    };

    const box = $('#project-filters');
    box.replaceChildren(...techs.map(t =>
      h('button', { type: 'button', class: 'filter', 'aria-pressed': String(t === 'All'), text: t })
    ));
    box.addEventListener('click', e => {
      const btn = e.target.closest('button.filter');
      if (!btn) return;
      activeTech = btn.textContent;
      box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
    search.addEventListener('input', apply);
    apply();
  }

  // Feature 3: dark / light mode, remembered between visits
  function setupTheme() {
    const root = document.documentElement;
    const btn = $('#theme-toggle');
    const current = () => root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const paint = () => {
      const dark = current() === 'dark';
      btn.textContent = dark ? '☀' : '☾';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    };
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
      paint();
    });
    paint();
  }

  // Feature 4: mobile menu
  function setupMenu() {
    const btn = $('#menu-toggle');
    const nav = $('#site-nav');
    const setOpen = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  // Feature 5: back-to-top button
  function setupBackToTop() {
    const btn = $('#back-to-top');
    const footer = $('.site-footer');
    let footerVisible = false;
    const toggle = () => { btn.hidden = window.scrollY < 600 || footerVisible; };
    window.addEventListener('scroll', toggle, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    const footerObserver = new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      toggle();
    });
    footerObserver.observe(footer);
    toggle();
  }

  function setupProjectDetails(projects) {
    const dialog = $('#project-dialog');
    const content = $('#project-dialog-content');
    const close = $('#project-dialog-close');

    $('#projects-list').addEventListener('click', e => {
      const button = e.target.closest('.project-details');
      if (!button) return;
      const index = Number(button.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= projects.length) return;
      const project = projects[index];
      const subject = projectSubjectText(project);

      const links = (project.links || (project.link ? [{ label: 'View project', url: project.link }] : []))
        .map(link => h('a', { class: 'btn', href: link.url, target: '_blank', rel: 'noopener noreferrer', text: link.label }));
      const linkNote = typeof project.linkNote === 'string' ? project.linkNote.trim() : '';
      const hasLink = Boolean(links.length || project.link);
      const image = typeof project.image === 'string' ? project.image.trim() : '';
      const description = [project.details, project.description]
        .find(value => typeof value === 'string' && value.trim())?.trim();
      const technologies = Array.isArray(project.technologies)
        ? project.technologies.filter(technology => typeof technology === 'string' && technology.trim())
        : [];
      const status = typeof project.status === 'string' ? project.status.trim() : '';

      content.replaceChildren(
        ...(image ? [h('img', { class: 'dialog-image', src: image, alt: project.imageAlt || project.title })] : []),
        ...(subject ? [h('p', { class: 'project-subject', text: subject })] : []),
        h('h2', { id: 'project-dialog-title', text: project.title }),
        ...(description ? [h('p', { class: 'dialog-description', text: description })] : []),
        ...(technologies.length ? [
          h('h3', { text: 'Technology' }),
          h('ul', { class: 'chips' }, technologies.map(t => h('li', { text: t })))
        ] : []),
        ...(status ? [h('p', { class: 'project-status', text: status })] : []),
        ...(links.length ? [h('div', { class: 'dialog-actions' }, links)] : []),
        ...(!hasLink && linkNote ? [h('p', { class: 'dialog-link-note', text: linkNote })] : [])
      );
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });

    dialog.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      dialog.close();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
  }

  // Feature 6: highlight the nav link of the section in view
  function setupActiveNav() {
    const links = [...document.querySelectorAll('#site-nav a')];
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => {
          const on = a.getAttribute('href') === `#${entry.target.id}`;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => observer.observe(s));
  }

  /* ---------- 4. Start-up with loading and error states ---------- */
  function showError(message) {
    const status = $('#status');
    status.className = 'status error';
    status.setAttribute('role', 'alert');
    const retry = h('button', { class: 'btn', type: 'button', text: 'Try again' });
    retry.addEventListener('click', () => location.reload());
    status.replaceChildren(
      h('p', { class: 'error-title', text: 'The portfolio could not be loaded.' }),
      h('p', { text: message }),
      h('p', { class: 'muted', text: 'Check that data/portfolio.json exists and is valid JSON. If you opened the file directly, run a local server (for example: python -m http.server) or use the live site.' }),
      retry
    );
  }

  async function init() {
    setupTheme();
    setupMenu();
    try {
      const data = await loadPortfolio();
      window.portfolioSocialLinks = data.socialLinks;
      renderHero(data.personalInfo);
      renderAbout(data.personalInfo);
      renderSkills(data.skills);
      setupProjectFilters(data.projects);
      setupProjectDetails(data.projects);
      renderEducation(data.education);
      renderContact(data.personalInfo, data.socialLinks);
      renderFooter(data.personalInfo);
      $('#status').hidden = true;
      $('#content').hidden = false;
      setupBackToTop();
      setupActiveNav();
    } catch (err) {
      console.error(err);
      showError(err.message);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
