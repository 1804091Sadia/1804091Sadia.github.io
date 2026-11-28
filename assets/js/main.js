/* Sadia Islam Nova: portfolio behaviour.
   Everything here is optional: if scripts are blocked, all content still shows. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLocal = location.protocol === 'file:' || ['localhost', '127.0.0.1', ''].includes(location.hostname);

  /* ---------- Hide links that still contain TODO ---------- */
  $$('a[href*="TODO"]').forEach(a => (a.closest('li') || a).remove());

  /* ---------- Theme (light by default) ---------- */
  const themeBtn = $('#themeBtn');
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const paintThemeBtn = () => {
    const dark = root.dataset.theme === 'dark';
    themeBtn.innerHTML = dark ? sun : moon;
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  paintThemeBtn();
  themeBtn.addEventListener('click', () => {
    if (root.dataset.theme === 'dark') delete root.dataset.theme; else root.dataset.theme = 'dark';
    try { localStorage.setItem('theme', root.dataset.theme || 'light'); } catch (e) {}
    paintThemeBtn();
  });

  /* ---------- Mobile menu ---------- */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Scroll: nav border, progress bar, back to top ---------- */
  const prog = $('#progress'), topBtn = $('#topBtn');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = root.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 8);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    topBtn.classList.toggle('show', y > 700);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Highlight the menu item of the section on screen ---------- */
  const links = new Map($$('#navLinks a').map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.remove('active'));
    const a = links.get(e.target.id);
    if (a) a.classList.add('active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------- Fade sections in as they scroll into view ---------- */
  const rev = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal').forEach(el => rev.observe(el));

  /* ---------- Counting numbers ---------- */
  const fmt = (v, d) => d ? v.toFixed(d) : Math.round(v).toLocaleString('en-US');
  const counter = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    counter.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, d = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = fmt(to, d) + suf; return; }
    const t0 = performance.now(), dur = 1300;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * k, d) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach(el => counter.observe(el));

  /* ---------- Filter tabs (publications, projects) ---------- */
  $$('[data-filter-group]').forEach(group => {
    const name = group.dataset.filterGroup;
    const buttons = $$('button', group);
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      $$(`[data-group="${name}"]`).forEach(item => {
        const cats = (item.dataset.cat || '').split(' ');
        item.classList.toggle('is-hidden', b.dataset.f !== 'all' && !cats.includes(b.dataset.f));
      });
    }));
  });

  /* ---------- Panel tabs (experience) ---------- */
  $$('[data-panels]').forEach(group => {
    const buttons = $$('button', group);
    const show = b => {
      buttons.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      buttons.forEach(x => { const p = document.getElementById(x.dataset.p); if (p) p.classList.toggle('is-hidden', x !== b); });
    };
    buttons.forEach(b => b.addEventListener('click', () => show(b)));
    show(buttons.find(b => b.getAttribute('aria-selected') === 'true') || buttons[0]);
  });

  /* ---------- News: show more ---------- */
  const newsList = $('#newsList'), newsBtn = $('#newsMore');
  if (newsList && newsBtn) {
    newsBtn.addEventListener('click', () => {
      const open = newsList.classList.toggle('expanded');
      newsBtn.textContent = open ? 'Show less ↑' : 'Show all news ↓';
      newsBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- Copy BibTeX ---------- */
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const text = document.getElementById(btn.dataset.copy).textContent;
    try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied ✓'; }
    catch (e) { btn.textContent = 'Select and copy manually'; }
    setTimeout(() => { btn.textContent = 'Copy BibTeX'; }, 2000);
  }));

  /* ---------- Figure: play the animation only while it is on screen ---------- */
  const fig = $('#fig1');
  if (fig && !reduce) {
    new IntersectionObserver(entries => entries.forEach(e => fig.classList.toggle('play', e.isIntersecting)),
      { threshold: 0.35 }).observe(fig);
  }

  /* ---------- Photos, videos and certificates ----------
     A slot whose file is missing disappears on the live site.
     On your own computer it shows a dashed box so you can see where to add things. */
  const lightbox = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  const openLightbox = (src, alt) => {
    if (!lightbox || typeof lightbox.showModal !== 'function') { window.open(src, '_blank'); return; }
    lbImg.src = src; lbImg.alt = alt || ''; lbCap.textContent = alt || '';
    lightbox.showModal();
  };
  if (lightbox) {
    $('#lbClose').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
  }

  const placeholder = (label, file) => {
    const d = document.createElement('div');
    d.className = 'slot-empty';
    d.innerHTML = `<span>${label}<br><b>add:</b> ${file}<br><small>(only you see this box)</small></span>`;
    return d;
  };
  const afterSlots = () => {
    $$('[data-media-section]').forEach(sec => {
      const any = $$('.slot-item', sec).length > 0;
      sec.classList.toggle('is-hidden', !any);
    });
  };

  // Image slots: <figure class="slot-item" data-img="images/gallery/x.jpg" data-label="...">
  const imageSlots = $$('[data-img]');
  let pending = imageSlots.length;
  const done = () => { if (--pending <= 0) afterSlots(); };
  imageSlots.forEach(slot => {
    const file = slot.dataset.img, label = slot.dataset.label || '';
    const holder = $('.media', slot);
    const img = new Image();
    img.alt = label; img.loading = 'lazy'; img.decoding = 'async';
    img.onload = () => {
      const btn = document.createElement('button');
      btn.className = 'thumb'; btn.type = 'button';
      btn.setAttribute('aria-label', 'Enlarge: ' + label);
      btn.appendChild(img);
      btn.addEventListener('click', () => openLightbox(file, label));
      holder.replaceChildren(btn);
      done();
    };
    img.onerror = () => {
      if (slot.dataset.keep === 'card') holder.remove();          // certificate: keep the text card
      else if (isLocal) holder.replaceChildren(placeholder(label, file));
      else slot.remove();
      done();
    };
    img.src = file;
  });

  // Video slots: data-youtube="VIDEO_ID" or data-video="media/talk.mp4"
  $$('[data-youtube], [data-video]').forEach(slot => {
    const holder = $('.media', slot), label = slot.dataset.label || 'Video';
    const yt = (slot.dataset.youtube || '').trim(), file = (slot.dataset.video || '').trim();
    if (yt) {
      holder.innerHTML = `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}" title="${label}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    } else if (file) {
      const v = document.createElement('video');
      v.controls = true; v.preload = 'metadata'; v.src = file;
      v.onerror = () => { if (isLocal) holder.replaceChildren(placeholder(label, file)); else { slot.remove(); afterSlots(); } };
      const w = document.createElement('div'); w.className = 'video'; w.appendChild(v);
      holder.replaceChildren(w);
    } else if (isLocal) {
      holder.replaceChildren(placeholder(label, 'a YouTube ID in data-youtube'));
    } else {
      slot.remove();
    }
  });
  if (!imageSlots.length) afterSlots();

  /* ---------- Footer year ---------- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
