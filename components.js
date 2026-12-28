// =====================================================================
//  SHARED COMPONENTS
//  Building blocks used by all three portfolio panels:
//    createImage()          <img> that shows a helpful box if the file is missing
//    createMedia()          image, mp4 video or YouTube video
//    createCard()           gallery tile with vignette, title and hover "pop"
//    createSlideshow()      slides with arrows, counter, caption and dots
//    openDetails()          the scrollable pop-up
//    openProject()          pop-up that shows a whole project on one page
//    openArtworkDetails()   the same pop-up, used by the Illustration and 3D panels
// =====================================================================

// Shows in the browser Console (F12) so you can check which version loaded
export const PORTFOLIO_VERSION = 6;
console.info(`Portfolio panels version ${PORTFOLIO_VERSION} loaded`);


// ---------------------------------------------------------------------
//  Media
// ---------------------------------------------------------------------
export function createImage(src, alt = '', className = '') {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    if (className) img.className = className;

    img.addEventListener('error', () => {
        const missing = document.createElement('div');
        missing.className = `pf-missing ${className}`;
        missing.innerHTML = `<span>Image not found</span><code>${src}</code>`;
        img.replaceWith(missing);
    }, { once: true });

    return img;
}

// Plays muted videos only while they are on screen (saves data and battery).
// People who ask their device for less motion get still pictures instead.
// The same goes for people who turned on Data Saver.
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true;
const inView = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && !lessMotion) {
            if (target.dataset.src) {
                target.src = target.dataset.src;
                delete target.dataset.src;
            }
            target.play().catch(() => {});
        } else {
            target.pause();
        }
    });
}, { threshold: 0.2 });

// Silent looping video for tiles. The picture shows until it starts.
export function createClip(src, poster, className = '') {
    const video = document.createElement('video');
    video.className = className;
    video.dataset.src = src;
    if (poster) video.poster = poster;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.tabIndex = -1;
    video.setAttribute('aria-hidden', 'true');
    inView.observe(video);
    return video;
}

// Several silent videos that play one after another, then start over.
// The next one loads early and fades in, so there is no gap.
export function createPlaylist(sources, poster, className = '') {
    const wrap = document.createElement('div');
    wrap.className = `pf-playlist ${className}`;
    wrap.setAttribute('aria-hidden', 'true');
    let current = 0;
    let playing = false;

    const videos = sources.map((src, i) => {
        const video = document.createElement('video');
        video.dataset.src = src;
        if (i === 0 && poster) video.poster = poster;
        video.muted = true;
        video.playsInline = true;
        video.tabIndex = -1;
        video.addEventListener('timeupdate', () => {
            if (i === current && video.duration - video.currentTime < 8) load(videos[(i + 1) % videos.length]);
        });
        video.addEventListener('ended', () => start((i + 1) % videos.length));
        return video;
    });
    videos[0].classList.add('is-on');
    wrap.append(...videos);

    function load(video) {
        if (!video.dataset.src) return;
        video.preload = 'auto';
        video.src = video.dataset.src;
        delete video.dataset.src;
    }

    async function start(index) {
        const last = videos[current];
        const next = videos[index];
        current = index;
        load(next);
        next.currentTime = 0;
        if (playing) await next.play().catch(() => {});
        next.classList.add('is-on');
        if (last !== next) setTimeout(() => { if (videos[current] !== last) last.classList.remove('is-on'); }, 600);
    }

    // Same controls as a normal video, so it can be paused when off screen
    wrap.play = () => {
        playing = true;
        load(videos[current]);
        return videos[current].play();
    };
    wrap.pause = () => {
        playing = false;
        videos.forEach(v => v.pause());
    };
    inView.observe(wrap);
    return wrap;
}

export function createVideo(src, { autoplay = false, poster = '' } = {}) {
    const video = document.createElement('video');
    if (poster) video.poster = poster;
    if (autoplay) {
        video.dataset.src = src;
        if (lessMotion) video.src = src;
    } else {
        video.src = src;
    }
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (autoplay) {
        // Browsers only allow autoplay when the video starts muted.
        // Visitors can unmute with the video controls.
        video.muted = true;
        video.setAttribute('muted', '');
        video.loop = true;
        inView.observe(video);
    }
    return video;
}

export function createYouTube(id, title = 'YouTube video', { autoplay = false } = {}) {
    const params = autoplay ? '?autoplay=1&mute=1&playsinline=1&rel=0' : '?rel=0';
    const wrap = document.createElement('div');
    wrap.className = 'pf-embed';
    wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}${params}" title="${title}"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowfullscreen></iframe>`;
    return wrap;
}

// item = { type: 'image' | 'video' | 'youtube', src or id, caption }
export function createMedia(item, { autoplay = false } = {}) {
    if (item.type === 'video') return createVideo(item.src, { autoplay, poster: item.poster });
    if (item.type === 'loop') {
        // Short silent loop without video controls, like a GIF
        const clip = createClip(item.src, item.poster);
        clip.removeAttribute('aria-hidden');
        clip.setAttribute('aria-label', item.caption || 'Animation');
        return clip;
    }
    if (item.type === 'youtube') return createYouTube(item.id, item.caption || 'YouTube video', { autoplay });
    return createImage(item.src, item.caption || '');
}


// ---------------------------------------------------------------------
//  Gallery tile
//  ratio: 'portrait' | 'landscape' | 'square'
// ---------------------------------------------------------------------
// Bubble in the upper right corner: 'Released' or 'In progress'
export function createStatus(status) {
    const bubble = document.createElement('span');
    bubble.className = `pf-status pf-status--${status.toLowerCase().replace(/\s+/g, '-')}`;
    bubble.textContent = status;
    return bubble;
}

// Gold label in the upper left corner for game jam results.  award: { place, event }
function createAward({ place, event }) {
    const label = document.createElement('span');
    label.className = 'pf-award';
    const name = document.createElement('strong');
    name.textContent = place;
    label.append(name, event);
    return label;
}

export function createCard({ image, video = '', title, subtitle = '', status = '', award = null, button = 'View project', ratio = 'portrait', focus = '', onSelect }) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `pf-card pf-ratio-${ratio}`;
    card.setAttribute('aria-label', `${button}: ${title}${award ? `, ${award.place}, ${award.event}` : ''}${status ? `, ${status}` : ''}`);

    const media = document.createElement('div');
    media.className = 'pf-card__media';

    // video can be one file, or a list of files that play in order
    const img = Array.isArray(video) ? createPlaylist(video, image, 'pf-card__img')
        : video ? createClip(video, image, 'pf-card__img')
        : createImage(image, title, 'pf-card__img');
    if (focus) img.style.objectPosition = focus;
    media.appendChild(img);

    // Darkened edges (vignette) + bottom shade so the text is readable
    const vignette = document.createElement('div');
    vignette.className = 'pf-card__vignette';
    media.appendChild(vignette);

    const text = document.createElement('div');
    text.className = 'pf-card__text';
    text.innerHTML = `
        <span class="pf-card__names">
            <span class="pf-card__title">${title}</span>
            ${subtitle ? `<span class="pf-card__subtitle">${subtitle}</span>` : ''}
        </span>
        <span class="pf-card__more" aria-hidden="true">${button}</span>
    `;
    if (award) media.appendChild(createAward(award));
    media.appendChild(text);
    if (status) media.appendChild(createStatus(status));

    card.appendChild(media);
    card.addEventListener('click', () => onSelect && onSelect());
    return card;
}


// ---------------------------------------------------------------------
//  Slideshow
//  shape: 'wide' (16:9 frame, used for games)
//         'tall' (tall frame that fits portrait artwork)
//  Returns { element, step, show }
// ---------------------------------------------------------------------
// autoplayVideos: true = video slides start playing (muted) when shown
export function createSlideshow(slides, { shape = 'wide', label = 'Slideshow', autoplayVideos = false } = {}) {
    const total = slides.length;
    let index = 0;

    const root = document.createElement('div');
    root.className = `pf-slideshow pf-slideshow--${shape}`;
    root.innerHTML = `
        <div class="pf-slideshow__stage" tabindex="0" aria-roledescription="carousel" aria-label="${label}">
            <div class="pf-slideshow__media"></div>
            <button type="button" class="pf-slideshow__arrow pf-slideshow__arrow--prev" aria-label="Previous slide">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button type="button" class="pf-slideshow__arrow pf-slideshow__arrow--next" aria-label="Next slide">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </button>
            <span class="pf-slideshow__count" aria-live="polite"></span>
        </div>
        <div class="pf-slideshow__footer">
            <p class="pf-slideshow__caption"></p>
            <div class="pf-slideshow__dots"></div>
        </div>
    `;

    const stage = root.querySelector('.pf-slideshow__stage');
    const holder = root.querySelector('.pf-slideshow__media');
    const count = root.querySelector('.pf-slideshow__count');
    const caption = root.querySelector('.pf-slideshow__caption');
    const dots = root.querySelector('.pf-slideshow__dots');

    if (total < 2) root.classList.add('is-single');

    slides.forEach((slide, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'pf-slideshow__dot';
        dot.setAttribute('aria-label', `Slide ${i + 1}${slide.caption ? `: ${slide.caption}` : ''}`);
        dot.addEventListener('click', () => show(i));
        dots.appendChild(dot);
    });

    function show(i) {
        if (!total) return;
        index = (i + total) % total;

        // Replacing the element also stops a video that was playing
        holder.innerHTML = '';
        const media = createMedia(slides[index], { autoplay: autoplayVideos });
        if (media.tagName === 'IMG') media.loading = 'eager';
        holder.appendChild(media);

        // Load the next picture early so it is ready when they press the arrow
        const next = slides[(index + 1) % total];
        if (root.isConnected && next.type === 'image') new Image().src = next.src;

        count.textContent = `${index + 1} / ${total}`;
        caption.textContent = slides[index].caption || '';
        dots.querySelectorAll('.pf-slideshow__dot').forEach((d, n) => {
            d.setAttribute('aria-current', n === index ? 'true' : 'false');
        });
    }

    function step(direction) {
        if (total < 2) return;
        show(index + direction);
    }

    root.querySelector('.pf-slideshow__arrow--prev').addEventListener('click', () => step(-1));
    root.querySelector('.pf-slideshow__arrow--next').addEventListener('click', () => step(1));

    stage.addEventListener('keydown', (e) => {
        if (e.target !== stage) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });

    // Swipe on phones
    let touchX = null;
    stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        touchX = null;
    });

    show(0);
    return { element: root, step, show };
}


// ---------------------------------------------------------------------
//  Small pieces for the pop-up
// ---------------------------------------------------------------------
export function createTags(tags) {
    const list = (tags || []).filter(Boolean);
    if (!list.length) return null;
    const ul = document.createElement('ul');
    ul.className = 'pf-tags';
    ul.innerHTML = list.map(t => `<li>${t}</li>`).join('');
    return ul;
}

// link = { url, label }
export function createLinkButton(link) {
    if (!link || !link.url) return null;
    const a = document.createElement('a');
    a.className = 'pf-button';
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = link.label || 'Open';
    return a;
}

// Splits text on blank lines into paragraphs
export function createParagraphs(text, className = 'pf-detail__text') {
    const parts = String(text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    if (!parts.length) return null;
    const wrap = document.createElement('div');
    wrap.className = className;
    parts.forEach(para => {
        const p = document.createElement('p');
        p.innerHTML = para;
        wrap.appendChild(p);
    });
    return wrap;
}

export function createGallery(items, heading = '') {
    if (!items || !items.length) return null;
    const wrap = document.createElement('section');
    wrap.className = 'pf-gallery-section';
    if (heading) {
        const h = document.createElement('h4');
        h.className = 'pf-detail__subheading';
        h.textContent = heading;
        wrap.appendChild(h);
    }
    const grid = document.createElement('div');
    grid.className = 'pf-gallery';
    wrap.appendChild(grid);
    items.forEach(item => {
        const fig = document.createElement('figure');
        fig.className = `pf-gallery__item pf-gallery__item--${item.type || 'image'}`;
        const frame = document.createElement('div');
        frame.className = 'pf-gallery__frame';
        frame.appendChild(createMedia(item));
        fig.appendChild(frame);
        if (item.caption) {
            const cap = document.createElement('figcaption');
            cap.textContent = item.caption;
            fig.appendChild(cap);
        }
        grid.appendChild(fig);
    });
    return wrap;
}


// ---------------------------------------------------------------------
//  Pop-up
//
//  openDetails({
//      hero:       element shown at the top (slideshow, video or image)
//      onArrowKey: function(direction) called for Left/Right keys
//      centered:   true centers the title and text
//      kind:       (optional) small red label above the title
//      title:      '...'
//      parts:      elements shown under the title, in order
//  })
// ---------------------------------------------------------------------
let modal = null;
let lastFocused = null;
let arrowHandler = null;

function buildModal() {
    modal = document.createElement('div');
    modal.className = 'pf-modal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pf-modal-title');
    modal.innerHTML = `
        <div class="pf-modal__backdrop" data-close></div>
        <div class="pf-modal__panel">
            <button type="button" class="pf-modal__close" data-close aria-label="Close details">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <div class="pf-modal__scroll"></div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close]')) closeDetails();
    });

    document.addEventListener('keydown', (e) => {
        if (zoom) {
            if (e.key === 'Escape') closeZoom();
            if (e.key === 'ArrowLeft') zoom.step(-1);
            if (e.key === 'ArrowRight') zoom.step(1);
            return;
        }
        if (modal.hidden) return;
        if (e.key === 'Escape') {
            closeDetails();
            return;
        }
        if (arrowHandler && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
            // Let the slideshow itself and video controls handle their own keys
            if (e.target.closest && e.target.closest('.pf-slideshow__stage, video, iframe, input, textarea')) return;
            e.preventDefault();
            arrowHandler(e.key === 'ArrowLeft' ? -1 : 1);
        }
    });
}

export function openDetails({ hero = null, onArrowKey = null, centered = false, kind = '', title = '', parts = [] }) {
    if (!modal) buildModal();

    const scroll = modal.querySelector('.pf-modal__scroll');
    scroll.innerHTML = '';
    scroll.scrollTop = 0;

    if (hero) scroll.appendChild(hero);

    const body = document.createElement('div');
    body.className = `pf-detail__body${centered ? ' pf-detail--centered' : ''}`;

    if (kind) {
        const label = document.createElement('p');
        label.className = 'pf-feature__label';
        label.textContent = kind;
        body.appendChild(label);
    }

    const heading = document.createElement('h3');
    heading.id = 'pf-modal-title';
    heading.className = 'pf-detail__title';
    heading.textContent = title;
    body.appendChild(heading);

    parts.filter(Boolean).forEach(part => body.appendChild(part));
    scroll.appendChild(body);

    arrowHandler = onArrowKey;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    // The tiles behind the pop-up rest while it is open
    document.querySelectorAll('.pf-card video.pf-card__img, .pf-card .pf-playlist, .pf-feature video, .pf-solo video').forEach(v => {
        inView.unobserve(v);
        v.pause();
    });

    requestAnimationFrame(() => {
        modal.classList.add('is-open');
        modal.querySelector('.pf-modal__close').focus();
    });
}

export function closeDetails() {
    if (!modal || modal.hidden) return;
    closeZoom();
    document.querySelectorAll('.pf-card video.pf-card__img, .pf-card .pf-playlist, .pf-feature video, .pf-solo video').forEach(v => inView.observe(v));
    modal.classList.remove('is-open');
    modal.hidden = true;
    arrowHandler = null;
    // Clearing the content also stops any video that is playing
    modal.querySelector('.pf-modal__scroll').innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
}

// ---------------------------------------------------------------------
//  Project pop-up: everything on one page, no "next" buttons
//    1. the first picture or video, large
//    2. title, text, tags, link
//    3. all the other pictures in neat rows (never cropped)
//  Click a picture to see it full size.
// ---------------------------------------------------------------------

// Rows of pictures that always fill the width, like a photo album
// all = every picture of the project, so the full-size view can step through them
export function createAlbum(items, heading = '', { all = items, compact = false } = {}) {
    if (!items || !items.length) return null;
    const wrap = document.createElement('section');
    wrap.className = 'pf-album-section';
    if (heading) {
        const h = document.createElement('h4');
        h.className = 'pf-detail__subheading';
        h.textContent = heading;
        wrap.appendChild(h);
    }
    const album = document.createElement('div');
    album.className = 'pf-album';
    wrap.appendChild(album);

    const tiles = items.map((item) => {
        const figure = document.createElement('figure');
        figure.className = 'pf-album__item';
        const media = createZoomable(item, all);
        figure.appendChild(media.element);
        if (item.caption) {
            const caption = document.createElement('figcaption');
            caption.textContent = item.caption;
            figure.appendChild(caption);
        }
        album.appendChild(figure);
        const tile = { figure, frame: media.element, ratio: item.ratio || 16 / 9 };
        media.onSize((ratio) => { tile.ratio = ratio; layout(); });
        return tile;
    });

    // Picks the row breaks that keep the rows closest to the same height
    function layout() {
        const width = album.clientWidth;
        if (!width) return;
        const gap = 14;
        const large = width < 520 ? width * 0.62 : Math.min(330, width * 0.3);
        const target = compact ? (width < 520 ? width * 0.27 : Math.min(200, width * 0.19)) : large;
        const n = tiles.length;
        const rowHeight = (from, to) => {
            const ratios = tiles.slice(from, to).reduce((sum, t) => sum + t.ratio, 0);
            return (width - gap * (to - from - 1)) / ratios;
        };
        const best = [{ cost: 0, from: 0 }];
        for (let to = 1; to <= n; to++) {
            best[to] = { cost: Infinity, from: 0 };
            for (let from = 0; from < to; from++) {
                const cost = best[from].cost + Math.log(rowHeight(from, to) / target) ** 2;
                if (cost < best[to].cost) best[to] = { cost, from };
            }
        }
        for (let to = n; to > 0; to = best[to].from) {
            const height = Math.min(rowHeight(best[to].from, to), window.innerHeight * 0.8);
            tiles.slice(best[to].from, to).forEach(t => {
                t.figure.style.width = `${Math.floor(height * t.ratio)}px`;
                t.frame.style.height = `${Math.floor(height)}px`;
            });
        }
    }
    new ResizeObserver(layout).observe(album);
    return wrap;
}

// A video with controls, or a picture that opens full size when clicked
function createZoomable(item, items) {
    const media = createMedia(item, { autoplay: true });
    const listeners = [];
    const sized = (w, h) => { if (w && h) listeners.forEach(fn => fn(w / h)); };
    const onSize = (fn) => {
        listeners.push(fn);
        if (media.naturalWidth) sized(media.naturalWidth, media.naturalHeight);
    };

    if (item.type !== undefined && item.type !== 'image') {
        media.classList.add('pf-shot');
        media.addEventListener('loadedmetadata', () => sized(media.videoWidth, media.videoHeight));
        return { element: media, onSize };
    }

    media.loading = 'eager';
    media.addEventListener('load', () => sized(media.naturalWidth, media.naturalHeight));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pf-shot pf-shot--zoom';
    button.setAttribute('aria-label', `View full size${item.caption ? `: ${item.caption}` : ''}`);
    button.appendChild(media);
    button.addEventListener('click', () => openZoom(items.filter(x => (x.type || 'image') === 'image'), item, button));
    return { element: button, onSize };
}

// Full-size picture on top of the pop-up. Click anywhere or press Esc to go back.
let zoom = null;
let zoomBack = null;

function openZoom(pictures, item, button) {
    zoomBack = button;
    zoom = document.createElement('div');
    zoom.className = 'pf-zoom';
    zoom.setAttribute('role', 'dialog');
    zoom.setAttribute('aria-modal', 'true');
    zoom.setAttribute('aria-label', 'Full-size picture');
    zoom.innerHTML = `
        <button type="button" class="pf-modal__close" aria-label="Close picture">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <img alt=""><p></p>
    `;
    let index = pictures.indexOf(item);
    const show = () => {
        zoom.querySelector('img').src = pictures[index].src;
        zoom.querySelector('img').alt = pictures[index].caption || '';
        zoom.querySelector('p').textContent = pictures[index].caption || '';
    };
    zoom.step = (direction) => {
        index = (index + direction + pictures.length) % pictures.length;
        show();
    };
    zoom.addEventListener('click', closeZoom);
    show();
    modal.appendChild(zoom);
    zoom.querySelector('button').focus();
}

function closeZoom() {
    if (!zoom) return;
    zoom.remove();
    zoom = null;
    if (zoomBack && zoomBack.isConnected) zoomBack.focus({ preventScroll: true });
}

// items = pictures and videos, the first one is shown large
export function openProject({ kind = '', title, items, parts = [], albumHeading = '' }) {
    const [first, ...rest] = items;
    const lead = document.createElement('div');
    lead.className = 'pf-lead';
    lead.appendChild(createZoomable(first, items).element);

    // Items with a "section" are shown in labelled groups
    const groups = [];
    rest.forEach(item => {
        const last = groups[groups.length - 1];
        if (last && last.section === item.section) last.items.push(item);
        else groups.push({ section: item.section, heading: item.section || albumHeading, items: [item] });
    });

    openDetails({
        hero: lead,
        centered: true,
        kind,
        title,
        parts: [...parts, ...groups.map(g => createAlbum(g.items, g.heading, { all: items, compact: g.items.length > 6 && !!g.section }))],
    });
}

// Pop-up for artwork and 3D projects
export function openArtworkDetails(item) {
    const items = (item.media && item.media.length) ? item.media : [
        { type: 'image', src: item.image || item.src, caption: '' },
        ...(item.processImages || []).map(p => ({ type: 'image', ...p })),
    ];
    openProject({
        kind: item.kind,
        title: item.title || '',
        items,
        parts: [
            createParagraphs(getDescription(item)),
            createTags(item.tags),
            createLinkButton(item.link),
        ],
    });
}
function getDescription(item) {
    if (item.description && String(item.description).trim()) return item.description;

    // Fallback for the older data format
    const oldText = [
        item.caption,
        ...(item.content || []).filter(b => b.type === 'text').map(b => b.text),
    ].filter(t => t && String(t).trim());
    return oldText.join('\n\n');
}
