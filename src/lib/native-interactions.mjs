import {mountEcosystem} from './ecosystem.mjs';
import {mountScenes} from './scenes.mjs';

const THEME_KEY = 'lp-theme';
/** Resolve and apply the colour theme: saved choice, else the system setting. */
export function applyTheme(doc = document, theme) {
  const win = doc.defaultView;
  let t = theme;
  if (!t) {try {t = win.localStorage.getItem(THEME_KEY);} catch {/* storage unavailable */}}
  if (t !== 'light' && t !== 'dark') t = win.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  doc.documentElement.dataset.theme = t;
  return t;
}

// Capture the original event path: a menu icon can be replaced during bubbling.
export function isOutsideMenu(event, widget) {
  const path = event.composedPath?.();
  return path?.length ? !path.includes(widget) : !widget.contains(event.target);
}

/** Build a mailto: URL from a form's fields (no backend endpoint is configured yet). */
export function composeMailto(to, subject, entries) {
  const lines = [], grouped = new Map();
  for (const [key, value] of entries) {
    const v = String(value).trim(); if (!v) continue;
    grouped.set(key, grouped.has(key) ? grouped.get(key) + ', ' + v : v);
  }
  const labels = {name: 'Full Name', email: 'Work Email', company: 'Company / Organization', sector: 'Organization type', interest: 'Area of Interest', brief: 'Project Brief / Goals'};
  for (const [key, value] of grouped) lines.push(`${labels[key] || key}: ${value}`);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const GLYPHS = '01#%+=/<>*ABCDEFGHJKLMNPQRSTUVWXYZ';

// All page behaviour: reveals, scroll-driven storytelling, the hero ecosystem, service explorer,
// menu, filters, tour launcher and forms. No WordPress runtime, network writes or analytics.
export function mountNativeInteractions(doc = document) {
  if (!doc?.defaultView) return () => {};
  const win = doc.defaultView;
  const root = doc.documentElement;
  const cleanup = [], timers = new Set();
  const listen = (node, event, fn, options) => {node.addEventListener(event, fn, options); cleanup.push(() => node.removeEventListener(event, fn, options));};
  const later = (fn, ms) => {const id = win.setTimeout(() => {timers.delete(id); fn();}, ms); timers.add(id); return id;};
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = win.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Phones and small tablets: matches the CSS compact-motion breakpoint.
  const compact = win.matchMedia('(max-width: 1024px), (hover: none)').matches;
  // `js` (set by the inline head script) holds reveal content in its pre-animation state. If
  // that script's failsafe already fired (`no-reveal`: the runtime was too slow or never ran),
  // keep content static rather than hiding it again now.
  const staticReveal = root.classList.contains('no-reveal');
  if (!staticReveal) root.classList.add('js');
  root.classList.add('is-ready');
  later(() => root.classList.add('is-loaded'), 30);
  /** Show every reveal target in its final state, without animation. */
  const revealAll = () => {root.classList.add('no-reveal'); root.classList.remove('js'); doc.querySelectorAll('[data-reveal]').forEach(n => n.classList.add('is-in'));};

  // Each feature mounts on its own: an exception in one (a canvas context, a media API, an
  // old browser missing an observer) is reported and skipped instead of aborting the features
  // after it. Content reveals and the menu mount first; decoration mounts last.
  const safe = (name, fn) => {try {fn();} catch (error) {win.console?.error?.(`[linchpin] ${name} failed to start`, error);}};

  /* Theme ------------------------------------------------------------------ */
  safe('Theme', () => {
    applyTheme(doc);
    for (const btn of doc.querySelectorAll('[data-theme-toggle]')) listen(btn, 'click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.classList.add('theme-switching');
      applyTheme(doc, next);
      try {win.localStorage.setItem(THEME_KEY, next);} catch {/* storage unavailable */}
      later(() => root.classList.remove('theme-switching'), 600);
    });
    const sys = win.matchMedia('(prefers-color-scheme: light)');
    const onSys = () => {let saved = null; try {saved = win.localStorage.getItem(THEME_KEY);} catch {/* */} if (!saved) applyTheme(doc);};
    sys.addEventListener?.('change', onSys); cleanup.push(() => sys.removeEventListener?.('change', onSys));
  });

  /* Reveal on enter ------------------------------------------------------- */
  safe('Reveal on enter', () => {
    const scramble = node => {
      const final = node.textContent || ''; if (reduced || !final.trim()) return;
      node.setAttribute('aria-label', final);
      let frame = 0; const total = 22;
      const tick = () => {
        frame++;
        node.textContent = [...final].map((ch, i) => ch === ' ' || i < (frame / total) * final.length ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
        if (frame < total) later(tick, 38); else node.textContent = final;
      };
      later(tick, 180);
    };
    if (staticReveal || typeof win.IntersectionObserver !== 'function') {revealAll(); return;}
    const io = new win.IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        io.unobserve(e.target); e.target.classList.add('is-in');
        e.target.querySelectorAll('[data-scramble]').forEach(scramble);
        if (e.target.matches('[data-scramble]')) scramble(e.target);
      }
    // Desktop: reveal once 12% is a little way into the viewport. Phones stack every grid into
    // one tall column and are scrolled fast with a finger, so content there starts revealing
    // just before it scrolls into view instead of after it is already on screen.
    }, compact ? {threshold: 0, rootMargin: '0px 0px 12% 0px'} : {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
    try {doc.querySelectorAll('[data-reveal]').forEach(n => io.observe(n));} catch (error) {io.disconnect(); revealAll(); throw error;}
    cleanup.push(() => io.disconnect());
  });

  /* Mobile menu ----------------------------------------------------------- */
  safe('Mobile menu', () => {
    const toggle = doc.querySelector('[data-nav-toggle]'), nav = doc.querySelector('[data-nav]');
    if (toggle && nav) {
      const widget = toggle.closest('.header') || toggle.parentElement;
      const header = toggle.closest('#masthead');
      const setOpen = open => {
        toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        // The panel is position:fixed inside the header; the header must be settled (not
        // mid-slide) when it opens, or the panel is laid out against the moving header box.
        if (open) header?.classList.remove('is-hidden');
        root.classList.toggle('menu-open', open);
      };
      setOpen(false);
      listen(toggle, 'click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
      listen(doc, 'keydown', e => {if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {setOpen(false); toggle.focus();}});
      listen(nav, 'click', e => {if (e.target.closest?.('a')) setOpen(false);});
      listen(doc, 'click', e => {if (toggle.getAttribute('aria-expanded') === 'true' && isOutsideMenu(e, widget)) setOpen(false);});
      listen(win, 'resize', () => {if (win.innerWidth > 1024) setOpen(false);});
      cleanup.push(() => setOpen(false));
    }
  });

  /* Hero ecosystems + live scenes ----------------------------------------- */
  safe('Hero ecosystems + live scenes', () => {
    for (const canvas of doc.querySelectorAll('canvas[data-ecosystem]')) cleanup.push(mountEcosystem(canvas, win));
    cleanup.push(mountScenes(doc));
  });

  /* Pause decorative CSS animations in sections that are off screen ------- */
  // The SVG scenes (dash offsets, scans, pulses) animate paint properties, which the browser
  // recomputes on the main thread every frame even for sections far off screen. Pausing them
  // while a section is away frees that time for scrolling; they resume just before it returns.
  safe('Off-screen animation pause', () => {
    if (typeof win.IntersectionObserver !== 'function') return;
    const roots = [...doc.querySelectorAll('main section, footer')].filter(n => !n.parentElement?.closest('section, footer'));
    const io = new win.IntersectionObserver(entries => {
      for (const e of entries) e.target.classList.toggle('lp-offscreen', !e.isIntersecting);
    }, {rootMargin: '25% 0px'});
    roots.forEach(n => io.observe(n));
    cleanup.push(() => {io.disconnect(); roots.forEach(n => n.classList.remove('lp-offscreen'));});
  });

  /* Showreel -------------------------------------------------------------- */
  safe('Showreel', () => {
    for (const reel of doc.querySelectorAll('[data-reel]')) {
      const scenes = [...reel.querySelectorAll('[data-reel-scene]')];
      if (!scenes.length) continue;
      const RATE = 0.72;            // clips are played back slowly, for a calmer hero
      const CROSSFADE = 1400;       // must match .lp-reel__scene's opacity transition
      const FALLBACK = 9000;
      let i = 0, timer = 0, paused = false;
      const videoIn = pane => pane && pane.querySelector('[data-reel-video]');
      const load = v => {if (v && !v.getAttribute('src') && v.dataset.src) v.setAttribute('src', v.dataset.src);};
      const play = v => {
        if (!v || reduced) return;
        v.playbackRate = RATE;
        const r = v.play(); if (r && r.catch) r.catch(() => {});
      };
      // Hold each clip for its own slowed length, less the crossfade, so the next one
      // starts blending in before this one loops back to its first frame.
      const holdFor = v => {
        const d = v && v.duration;
        if (!d || !isFinite(d) || d <= 0) return FALLBACK;
        return Math.max(2000, (d / RATE) * 1000 - CROSSFADE);
      };
      const schedule = () => {
        win.clearTimeout(timer); if (reduced || paused) return;
        const v = videoIn(scenes[i]);
        if (v && !v.duration) {listen(v, 'loadedmetadata', () => schedule(), {once: true}); timer = win.setTimeout(() => set(i + 1), FALLBACK); return;}
        timer = win.setTimeout(() => set(i + 1), holdFor(v));
      };
      const set = n => {
        i = (n + scenes.length) % scenes.length; reel.dataset.active = String(i);
        scenes.forEach((s, j) => {
          s.classList.toggle('is-active', j === i);
          const v = videoIn(s);
          if (!v) return;
          if (j === i) {load(v); play(v);}
          // The outgoing clip keeps playing through the crossfade, then stops and rewinds.
          else if (!v.paused) win.setTimeout(() => {if (!s.classList.contains('is-active')) {v.pause(); try {v.currentTime = 0;} catch {}}}, CROSSFADE);
        });
        // Warm the next clip so its first frame is ready when it fades in.
        load(videoIn(scenes[(i + 1) % scenes.length]));
        schedule();
      };
      const hold = on => {
        paused = on; reel.classList.toggle('is-paused', on);
        const v = videoIn(scenes[i]);
        if (on) {win.clearTimeout(timer); if (v) v.pause();} else {play(v); schedule();}
      };
      // Stop the footage whenever the hero is off screen or the tab is hidden.
      if (typeof win.IntersectionObserver === 'function') {
        const io = new win.IntersectionObserver(es => es.forEach(e => {
          const v = videoIn(scenes[i]);
          if (e.isIntersecting) {if (!paused) {play(v); schedule();}} else {win.clearTimeout(timer); if (v) v.pause();}
        }), {threshold: 0.12});
        io.observe(reel); cleanup.push(() => io.disconnect());
      }
      listen(doc, 'visibilitychange', () => hold(doc.hidden));
      set(0);
      cleanup.push(() => {win.clearTimeout(timer); scenes.forEach(s => {const v = videoIn(s); if (v) v.pause();});});
    }
  });

  /* Service footage: load and play only while each clip is near the viewport. */
  safe('Service footage', () => {
    const serviceVideos = [...doc.querySelectorAll('[data-service-video]')];
    if (serviceVideos.length) {
      const load = video => {if (!video.getAttribute('src') && video.dataset.src) video.setAttribute('src', video.dataset.src);};
      const play = video => {if (reduced || doc.hidden) return; const result = video.play(); if (result && result.catch) result.catch(() => {});};
      const visible = new Set();
      const setVisible = (video, on) => {
        if (on) {visible.add(video); load(video); play(video);}
        else {visible.delete(video); video.pause();}
      };
      if (typeof win.IntersectionObserver === 'function') {
        const io = new win.IntersectionObserver(entries => entries.forEach(entry => setVisible(entry.target, entry.isIntersecting)), {threshold: 0.08, rootMargin: '18% 0px'});
        serviceVideos.forEach(video => io.observe(video)); cleanup.push(() => io.disconnect());
      } else serviceVideos.forEach(video => setVisible(video, true));
      listen(doc, 'visibilitychange', () => visible.forEach(video => doc.hidden ? video.pause() : play(video)));
      cleanup.push(() => serviceVideos.forEach(video => video.pause()));
    }
  });

  /* Navigation glow follows the hovered link ------------------------------ */
  safe('Navigation glow follows the hovered link', () => {
    const glow = doc.querySelector('[data-nav-glow]');
    if (glow && finePointer) {
      const navEl = glow.parentElement, links = [...navEl.querySelectorAll('[data-nav-link]')];
      const moveTo = a => {if (!a) {glow.style.opacity = '0'; return;} const r = a.getBoundingClientRect(), n = navEl.getBoundingClientRect(); glow.style.opacity = '1'; glow.style.width = `${r.width}px`; glow.style.transform = `translateX(${r.left - n.left}px)`;};
      links.forEach(a => {listen(a, 'pointerenter', () => moveTo(a)); listen(a, 'focus', () => moveTo(a));});
      listen(navEl, 'pointerleave', () => moveTo(navEl.querySelector('.current-menu-item > a')));
      later(() => moveTo(navEl.querySelector('.current-menu-item > a')), 200);
    }
  });

  /* Scroll-driven progress (--p) ------------------------------------------ */
  safe('Scroll-driven progress (--p)', () => {
    const scrubbed = [...doc.querySelectorAll('[data-scrub]')];
    const ideology = doc.querySelector('[data-ideology]');
    const header = doc.querySelector('#masthead');
    let lastY = win.scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const vh = win.innerHeight, y = win.scrollY;
      for (const el of scrubbed) {
        const r = el.getBoundingClientRect(), kind = el.dataset.scrub;
        let p;
        if (kind === 'sticky') p = clamp(-r.top / Math.max(1, r.height - vh));
        else if (kind === 'hero') p = clamp(-r.top / Math.max(1, r.height));
        else p = clamp((vh - r.top) / (r.height + vh));
        el.style.setProperty('--p', p.toFixed(4));
      }
      if (ideology) {
        const p = Number(ideology.style.getPropertyValue('--p')) || 0;
        const idx = String(Math.min(2, Math.floor(p * 3 * 0.999)));
        if (ideology.dataset.active !== idx) ideology.dataset.active = idx;
      }
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
        const hide = y > 320 && y > lastY && !root.classList.contains('menu-open');
        header.classList.toggle('is-hidden', hide);
      }
      lastY = y;
    };
    const onScroll = () => {if (!ticking) {ticking = true; win.requestAnimationFrame(update);}};
    listen(win, 'scroll', onScroll, {passive: true}); listen(win, 'resize', onScroll); update();
  });

  /* Hero focus rotator ---------------------------------------------------- */
  safe('Hero focus rotator', () => {
    for (const rot of doc.querySelectorAll('[data-rotator]')) {
      const items = [...rot.children]; if (items.length < 2 || reduced) continue;
      let i = 0;
      const width = () => {rot.style.width = items[i].getBoundingClientRect().width + 'px';};
      width();
      const id = win.setInterval(() => {
        items[i].classList.remove('is-current'); items[i].classList.add('is-leaving');
        const prev = items[i]; later(() => prev.classList.remove('is-leaving'), 700);
        i = (i + 1) % items.length; items[i].classList.add('is-current'); width();
      }, 2300);
      cleanup.push(() => win.clearInterval(id));
    }
  });

  /* Service explorer (home) ----------------------------------------------- */
  safe('Service explorer (home)', () => {
    for (const ex of doc.querySelectorAll('[data-explorer]')) {
      const rows = [...ex.querySelectorAll('[data-explorer-row]')], scenes = [...ex.querySelectorAll('[data-explorer-scene]')];
      const set = i => {
        ex.dataset.active = String(i);
        rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
        scenes.forEach((s, j) => s.classList.toggle('is-active', j === i));
      };
      rows.forEach((row, i) => {listen(row, 'pointerenter', () => set(i)); listen(row, 'focusin', () => set(i));});
      const spy = new win.IntersectionObserver(entries => {for (const e of entries) if (e.isIntersecting) set(Number(e.target.dataset.explorerRow));}, {rootMargin: '-48% 0px -48% 0px'});
      rows.forEach(r => spy.observe(r)); cleanup.push(() => spy.disconnect());
    }
  });

  /* Services page scroll-spy ---------------------------------------------- */
  safe('Services page scroll-spy', () => {
    const spyLinks = [...doc.querySelectorAll('[data-spy-link]')];
    if (spyLinks.length) {
      const spy = new win.IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) {
          const id = e.target.dataset.spy;
          // Centre the active tab by scrolling only the tab strip sideways. scrollIntoView would
          // also scroll the page, which interrupts a finger fling on phones.
          spyLinks.forEach(a => {
            const on = a.dataset.spyLink === id; a.classList.toggle('is-active', on);
            const strip = on && a.closest('ul');
            if (strip && strip.scrollWidth > strip.clientWidth) {
              const ar = a.getBoundingClientRect(), sr = strip.getBoundingClientRect();
              strip.scrollTo?.({left: strip.scrollLeft + ar.left - sr.left - (strip.clientWidth - ar.width) / 2, behavior: reduced ? 'auto' : 'smooth'});
            }
          });
        }
      }, {rootMargin: '-45% 0px -50% 0px'});
      doc.querySelectorAll('[data-spy]').forEach(s => spy.observe(s)); cleanup.push(() => spy.disconnect());
    }
  });

  /* Pointer effects: spotlight, tilt, magnetic ---------------------------- */
  safe('Pointer effects', () => {
    if (finePointer && !reduced) {
      for (const el of doc.querySelectorAll('[data-spotlight]')) listen(el, 'pointermove', e => {
        const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
      for (const el of doc.querySelectorAll('[data-tilt]')) {
        listen(el, 'pointermove', e => {const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`); el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);});
        listen(el, 'pointerleave', () => {el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');});
      }
      for (const el of doc.querySelectorAll('[data-magnetic]')) {
        listen(el, 'pointermove', e => {const r = el.getBoundingClientRect(); el.style.setProperty('--tx', `${((e.clientX - r.left) / r.width - 0.5) * 14}px`); el.style.setProperty('--ty', `${((e.clientY - r.top) / r.height - 0.5) * 12}px`);});
        listen(el, 'pointerleave', () => {el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px');});
      }
    }
  });

  /* Portfolio filter ------------------------------------------------------ */
  safe('Portfolio filter', () => {
    for (const group of doc.querySelectorAll('[data-filter-group]')) {
      const buttons = [...group.querySelectorAll('[data-filter]')], items = [...group.querySelectorAll('[data-filter-item]')];
      const count = group.querySelector('[data-filter-count]'), empty = group.querySelector('[data-filter-empty]');
      const apply = id => {
        let shown = 0;
        buttons.forEach(b => {const on = b.dataset.filter === id; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on));});
        items.forEach(it => {const ok = id === 'all' || (it.dataset.cats || '').split(' ').includes(id); it.classList.toggle('is-filtered-out', !ok); it.hidden = !ok; if (ok) shown++;});
        if (count) count.textContent = `${shown} ${shown === 1 ? 'entry' : 'entries'}`;
        if (empty) empty.hidden = shown > 0;
      };
      buttons.forEach(b => listen(b, 'click', () => apply(b.dataset.filter)));
      apply('all');
    }
  });

  /* Virtual tour: load on approach -------------------------------------- */
  safe('Virtual-tour loading', () => {
    for (const frame of doc.querySelectorAll('iframe[data-tour-src]')) {
      const load = () => {if (!frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.tourSrc);};
      if (typeof win.IntersectionObserver !== 'function') {load(); continue;}
      // Load on intent: a fifth of the stage on screen for 350ms. Scrolling past it on the way
      // to the sections below does not boot a 20MB WebGL scene on the shared main thread.
      let dwell = 0;
      const io = new win.IntersectionObserver(entries => {
        const on = entries.some(e => e.isIntersecting);
        win.clearTimeout(dwell);
        if (on) dwell = win.setTimeout(() => {io.disconnect(); load();}, 350);
      }, {threshold: 0.2});
      io.observe(frame); cleanup.push(() => {win.clearTimeout(dwell); io.disconnect();});
    }
  });

  /* Virtual-tour audio: the tour starts unmuted; the visitor may mute it. */
  safe('Virtual-tour audio', () => {
    for (const btn of doc.querySelectorAll('[data-tour-audio]')) {
      const frame = btn.closest('[data-tour-frame]')?.querySelector('[data-tour-iframe]');
      if (!frame) continue;
      let muted = false;
      const render = () => {
        btn.setAttribute('aria-pressed', String(muted));
        btn.setAttribute('aria-label', muted ? 'Turn tour sound on' : 'Turn tour sound off');
        btn.classList.toggle('is-muted', muted);
        const label = btn.querySelector('[data-tour-audio-label]'); if (label) label.textContent = muted ? 'Sound off' : 'Sound on';
      };
      const send = () => frame.contentWindow?.postMessage({type: 'linchpin-tour-audio', muted}, '*');
      listen(btn, 'click', () => {muted = !muted; render(); send();});
      listen(frame, 'load', () => {render(); send();});
      listen(win, 'message', event => {
        if (event.source !== frame.contentWindow || !event.data || event.data.type !== 'linchpin-tour-audio-state') return;
        muted = Boolean(event.data.muted); render();
      });
      render();
    }
  });

  /* Dropdowns -------------------------------------------------------------- */
  safe('Dropdowns', () => {
    // <details> dropdowns open in flow under their own trigger. Close them the way a real
    // dropdown closes: on a tap outside, on Escape, and when a sibling dropdown opens.
    const dropdowns = [...doc.querySelectorAll('details.lp-multiselect')];
    if (dropdowns.length) {
      const closeAll = except => {for (const d of dropdowns) if (d !== except && d.open) d.open = false;};
      // Close siblings on `toggle`, after the browser has finished opening this one: closing a
      // panel removes its height, and doing that mid-click would shift the target out from under
      // the pointer.
      for (const d of dropdowns) listen(d, 'toggle', () => {if (d.open) closeAll(d);});
      listen(doc, 'click', e => {
        if (dropdowns.some(d => !isOutsideMenu(e, d))) return;
        closeAll();
      });
      listen(doc, 'keydown', e => {
        if (e.key !== 'Escape') return;
        const open = dropdowns.find(d => d.open);
        if (open) {open.open = false; open.querySelector('summary')?.focus();}
      });
    }
  });

  /* Forms → pre-filled email ---------------------------------------------- */
  safe('Forms → pre-filled email', () => {
    for (const form of doc.querySelectorAll('form[data-mailto-form]')) listen(form, 'submit', e => {
      e.preventDefault();
      const status = form.querySelector('[data-form-status]');
      const missing = [...form.querySelectorAll('[required]')].filter(f => !String(f.value).trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)));
      form.querySelectorAll('.is-invalid').forEach(f => f.classList.remove('is-invalid'));
      if (missing.length) {missing.forEach(f => f.closest('label')?.classList.add('is-invalid')); missing[0].focus(); if (status) status.textContent = 'Please complete the highlighted fields.'; return;}
      const to = form.dataset.to, href = composeMailto(to, form.dataset.subject || 'Website enquiry', new win.FormData(form).entries());
      win.location.href = href;
      if (status) status.textContent = `Your email app should open with everything pre-filled. If it doesn’t, write to ${to}.`;
      form.classList.add('is-sent');
    });
  });

  return () => {cleanup.reverse().forEach(fn => {try {fn && fn();} catch {/* already torn down */}}); timers.forEach(id => win.clearTimeout(id)); root.classList.remove('is-ready');};
}
