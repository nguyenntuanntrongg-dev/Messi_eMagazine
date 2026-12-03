'use strict';
const $ = (s, root = document) => root.querySelector(s), all = (s, root = document) => [...root.querySelectorAll(s)];
const root = document.documentElement, preference = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = $('#motion-toggle'), film = $('#lusail-film'), stages = all('.film-step'), photos = all('.film-photo'), ticks = all('.film-tick');
const stage = $('.film-stage'), stageInner = $('.film-stage-inner'), credits = $('.credit-anchor'), gold = $('.gold-story');
const sections = all('main > section'), nav = $('#chapters'), toggle = $('#menu-toggle');
let motion = !preference.matches, repeatObserver = null, current = -1, scheduled = false, chapter = null, confettiTimer = 0;
const heroes = all('.cover,.chapter-hero');
heroes.forEach(el => el.classList.add('hero-depth'));
const depthHeroes = heroes.filter(el => !el.matches('.composite-art,.expectation'));
const menuLinks = all('#chapters a');
document.addEventListener('focusin', e => {
    const item = e.target.closest?.('.reveal');
    if (item) item.classList.add('visible')
});
// A distinct motion vocabulary for each chapter, with only a few staggered siblings.
all('.reveal').forEach(el => {
    const id = el.closest('section')?.id;
    let kind = 'rise';
    if (el.matches('.expectation h2')) kind = 'title';
    else if (el.matches('.torn-strip,.quote p')) kind = 'paper';
    else if (['ch2', 'ch3', 'tango', 'legacy'].includes(id)) kind = el.matches('img,.dream,.return') ? 'mask' : 'quiet';
    else if (el.matches('img,.photo-card,.dream,.big-story,.stadium-quote > div')) kind = 'mask';
    else if (el.matches('.blue-feature')) kind = el.classList.contains('reverse') ? 'right' : 'left';
    else if (id === 'intro' && el.matches('figure')) kind = [...el.parentElement.children].indexOf(el) % 2 ? 'right' : 'left';
    else if (id === 'ch5' || id === 'team' || id === 'ch7') kind = 'mask';
    el.dataset.motion = kind;
    const parent = el.parentElement;
    if (parent?.matches('.three,.two,.intro-grid,.match-grid,.final-cards')) el.style.setProperty('--delay', `${Math.min([...parent.children].indexOf(el), 3) * .17}s`);
});
// Chapter-specific card language: varied silhouettes, not random motion.
const editorialPatterns = {
    ch1: ['page', 'lift', 'left', 'right'],
    ch2: ['shutter', 'quiet-depth', 'iris'],
    ch3: ['left', 'shutter', 'unfold'],
    ch4: ['left', 'right', 'page'],
    ch5: ['sweep'],
    team: ['left', 'right'],
    ch6: ['split', 'lift', 'shutter', 'page', 'depth', 'sweep', 'quiet-depth'],
    ch7: ['sweep'],
    ch8: ['page', 'lift', 'right', 'unfold'],
    tango: ['quiet-depth'],
    legacy: ['iris']
};
for (const section of sections) {
    const cards = all('.editorial-reveal', section), patterns = editorialPatterns[section.id] || ['lift', 'page', 'depth'];
    cards.forEach((card, i) => {
        card.dataset.motion = patterns[i % patterns.length];
        card.dataset.editorial = 'true'
    });
}
all('.poster-type').forEach(el => {
    el.dataset.motion = 'poster-type';
    all('.poster-line, .poster-tag > span, .poster-tag > small, h2 > .poster-line', el).forEach((part, i) => part.style.setProperty('--line-delay', `${i * .17}s`))
});
all('.poster-trigger').forEach(el => {
    el.dataset.motion = 'poster-art';
});
all('.poster-photo').forEach(el => {
    el.dataset.motion = 'sweep';
});
// Preload temporary lettering-free backgrounds near their section; if unavailable, use the original artwork.
const artPosters = all('.poster-trigger');
function preparePoster(el) {
    if (el.dataset.prepared) return;
    el.dataset.prepared = 'true';
    const src = el.style.getPropertyValue('--reveal-base').match(/url\(["']?([^"')]+)["']?\)/)?.[1];
    if (!src) return;
    const img = new Image();
    img.onload = () => {
        if (!el.classList.contains('visible')) el.classList.add('poster-layer-ready')
    };
    img.src = src;
}
// Four small backgrounds only. Fetch early so jumping via the chapter menu still reveals lettering.
artPosters.forEach(preparePoster);
$('#back-button').addEventListener('click', () => {
    if (history.length > 1 && (document.referrer || location.hash)) {
        history.back()
    } else {
        window.scrollTo({
            top: 0,
            behavior: motion ? 'smooth' : 'auto'
        })
    }
});
function setMenu(open) {
    nav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', e => {
    if (e.target.closest('a')) setMenu(false)
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false)
});
document.addEventListener('click', e => {
    if (!nav.hidden && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false)
});
function clearConfetti() {
    clearTimeout(confettiTimer);
    confettiTimer = 0;
    $('.film-confetti').replaceChildren();
}
function celebrate() {
    clearConfetti();
    if (!motion) return;
    const f = document.createDocumentFragment(), colors = ['#edc45c', '#fff2bf', '#94cff4', '#ffffff'];
    for (let i = 0; i < 42; i++) {
        const part = document.createElement('i');
        part.style.cssText = `--x:${(i * 47 % 101)}%;--size:${6 + i % 7}px;--delay:${(i % 12) * .055}s;--drift:${(i % 9 - 4) * 14}px;--rot:${i * 43}deg;--c:${colors[i % 4]}`;
        f.append(part)
    }
    $('.film-confetti').append(f);
    confettiTimer = setTimeout(clearConfetti, 3700);
}
function choose(i, animate = true) {
    i = Math.max(0, Math.min(stages.length - 1, i));
    if (i === current) return;
    current = i;
    const d = stages[i].dataset;
    stage.dataset.mood = d.mood;
    photos.forEach((el, j) => el.classList.toggle('is-active', i === j));
    stages.forEach((el, j) => el.classList.toggle('is-active', i === j));
    ticks.forEach((el, j) => {
        if (i === j) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current')
    });
    $('#film-counter').textContent = `${String(i + 1).padStart(2, '0')} / ${String(stages.length).padStart(2, '0')}`;
    $('#film-minute').textContent = d.minute;
    $('#film-phase').textContent = d.title.toLocaleUpperCase('vi');
    $('#film-detail').textContent = d.detail;
    $('#film-score').textContent = d.score;
    $('#film-pen').hidden = i !== stages.length - 1;
    $('#film-prev').disabled = i === 0;
    $('#film-next').disabled = i === stages.length - 1;
    stageInner.classList.remove('is-changing');
    if (animate && motion) {
        requestAnimationFrame(() => {
            if (current === i) stageInner.classList.add('is-changing')
        });
        if (d.mood === 'gold') celebrate(); else clearConfetti()
    }
}
function goTo(i) {
    i = Math.max(0, Math.min(stages.length - 1, i));
    const el = stages[i], r = el.getBoundingClientRect(), target = innerWidth <= 760 ? Math.min(innerHeight * .80, stage.getBoundingClientRect().bottom + (innerHeight - stage.getBoundingClientRect().bottom) * .55) : innerHeight * .52;
    window.scrollTo({
        top: Math.max(0, scrollY + r.top + r.height / 2 - target),
        behavior: motion ? 'smooth' : 'auto'
    });
}
ticks.forEach((el, i) => el.addEventListener('click', () => goTo(i)));
$('#film-prev').addEventListener('click', () => goTo(current - 1));
$('#film-next').addEventListener('click', () => goTo(current + 1));
// Reveal against the element's layout bounds, not IntersectionObserver's clipped
// intersection rectangle. Fully clipped shutters/sweeps have zero intersection.
const sequenceCards = [...all('#ch3 .stack > .feature'), $('#ch3 .return')].filter(Boolean);
const sequenceSet = new Set(sequenceCards);
const revealTargets = all('.reveal,.timeline').filter(el => !sequenceSet.has(el));
let sequenceTimer = 0, sequenceNextAt = 0;
sequenceCards.forEach(el => el.style.setProperty('--delay', '0s'));
function showReveal(el) {
    el.classList.add('visible', 'seen')
}
function checkReveals() {
    if (!motion) return;
    const limit = innerHeight * .86, top = $('.site-header').getBoundingClientRect().bottom;
    // Read the geometry first, then write classes to avoid repeated layout work.
    const ready = revealTargets.filter(el => !el.classList.contains('visible') && el.getBoundingClientRect().top < limit);
    ready.forEach(showReveal);
    if (!sequenceCards.length) return;
    const pending = sequenceCards.filter(el => !el.classList.contains('visible'));
    if (!pending.length) {
        clearTimeout(sequenceTimer);
        sequenceTimer = 0;
        return
    }
    // A skipped card must be restored immediately. On desktop the two-column
    // group is one narrative beat; on mobile wait until each card is approached.
    const area = sequenceCards[0].closest('.content').getBoundingClientRect();
    if (area.bottom <= top) {
        pending.forEach(showReveal);
        clearTimeout(sequenceTimer);
        sequenceTimer = 0;
        return
    }
    if (area.top >= limit) return;
    const rect = pending[0].getBoundingClientRect();
    if (innerWidth <= 760 && rect.top >= limit) return;
    const now = performance.now();
    if (now < sequenceNextAt) {
        if (!sequenceTimer) sequenceTimer = setTimeout(() => {
            sequenceTimer = 0;
            schedule()
        }, Math.ceil(sequenceNextAt - now));
        return
    }
    showReveal(pending[0]);
    sequenceNextAt = now + 170;
    if (pending.length > 1 && !sequenceTimer) sequenceTimer = setTimeout(() => {
        sequenceTimer = 0;
        schedule()
    }, 170);
}
document.addEventListener('focusin', event => {
    const index = sequenceCards.findIndex(el => el.contains(event.target));
    if (index >= 0) sequenceCards.slice(0, index + 1).forEach(showReveal);
    for (let el = event.target.closest?.('.reveal'); el; el = el.parentElement?.closest('.reveal'))showReveal(el);
}, true);
function configureMotion(enabled) {
    motion = enabled && !preference.matches;
    root.classList.toggle('motion-on', motion);
    root.classList.toggle('motion-off', !motion);
    motionButton.setAttribute('aria-pressed', String(!motion));
    motionButton.title = motion ? 'Tắt hiệu ứng chuyển động' : 'Bật hiệu ứng chuyển động';
    motionButton.setAttribute('aria-label', motion ? 'Tắt hiệu ứng chuyển động' : 'Bật hiệu ứng chuyển động');
    motionButton.disabled = preference.matches;
    film.classList.toggle('film-ready', motion);
    repeatObserver?.disconnect();
    clearConfetti();
    clearTimeout(sequenceTimer);
    sequenceTimer = 0;
    sequenceNextAt = 0;
    if (motion && 'IntersectionObserver' in window) {
        repeatObserver = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)), {
            threshold: .12,
            rootMargin: '0px 0px -2% 0px'
        });
        [credits, gold].forEach(el => repeatObserver.observe(el))
    } else {
        credits.classList.add('in-view')
    }
    schedule();
}
motionButton.addEventListener('click', () => configureMotion(!motion));
preference.addEventListener?.('change', e => configureMotion(!e.matches));
const progress = $('#progress'), rail = $('.reading-rail i'), label = $('#current-chapter');
function update() {
    scheduled = false;
    const h = innerHeight, max = root.scrollHeight - h, p = Math.max(0, Math.min(1, max > 0 ? scrollY / max : 0));
    progress.style.transform = `scaleX(${p})`;
    rail.style.transform = `scaleY(${p})`;
    progress.setAttribute('aria-valuenow', Math.round(p * 100));
    let now = sections[0];
    for (const s of sections) {
        if (s.getBoundingClientRect().top <= h * .35) now = s; else break
    }
    if (now !== chapter) {
        chapter = now;
        label.textContent = now.dataset.label;
        menuLinks.forEach(a => {
            const on = a.hash === '#' + now.id;
            a.classList.toggle('active', on);
            if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current')
        })
    }
    if (!motion) return;
    checkReveals();
    if (innerWidth > 760) {
        for (const el of depthHeroes) {
            const r = el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < h) {
                const delta = Math.max(-22, Math.min(22, (h / 2 - r.top - r.height / 2) * .045));
                el.style.setProperty('--parallax', `${delta.toFixed(1)}px`)
            }
        }
    }
    const r = film.getBoundingClientRect();
    if (r.bottom > 0 && r.top < h) {
        const target = innerWidth <= 760 ? Math.min(h * .80, stage.getBoundingClientRect().bottom + (h - stage.getBoundingClientRect().bottom) * .55) : h * .52;
        let best = 0, dist = Infinity;
        for (let i = 0; i < stages.length; i++) {
            const rr = stages[i].getBoundingClientRect(), d = Math.abs(rr.top + rr.height / 2 - target);
            if (d < dist) {
                dist = d;
                best = i
            }
        }
        choose(best)
    } else if (confettiTimer) {
        clearConfetti()
    }
}
function schedule() {
    if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update)
    }
}
document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearConfetti(); else schedule()
});
document.fonts?.ready.then(schedule);
addEventListener('scroll', schedule, {
    passive: true
});
addEventListener('resize', schedule);
addEventListener('load', schedule);
if ('ResizeObserver' in window) new ResizeObserver(schedule).observe($('main'));
choose(0, false);
configureMotion(motion);
// Keyboard-friendly lightbox; no animation or preloading while closed.
const lightbox = $('#lightbox');
let previousFocus = null;
function showPhoto(el) {
    previousFocus = el;
    const target = $('img', lightbox);
    target.src = el.currentSrc || el.src;
    target.alt = el.alt;
    $('p', lightbox).textContent = el.alt;
    lightbox.showModal()
}
all('.zoomable').forEach(el => {
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'Phóng to: ' + el.alt);
    el.addEventListener('click', () => showPhoto(el));
    el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showPhoto(el)
        }
    })
});
$('#close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.close()
});
lightbox.addEventListener('close', () => previousFocus?.focus({
    preventScroll: true
}));
