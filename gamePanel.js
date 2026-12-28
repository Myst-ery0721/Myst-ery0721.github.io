// =====================================================================
//  GAME DEV PANEL
//  Part 1: SOLO PROJECTS ("games" list)
//          side by side with video and text, "View project" opens a pop-up
//  Part 2: CONTRIBUTIONS ("gameContributions" list)
//          gallery, click for a pop-up that autoplays the game's video
// =====================================================================
import { games, gameContributions } from './portfolioData.js';
import {
    createMedia, createCard,
    createTags, createParagraphs, createLinkButton, createStatus, openProject,
} from './components.js';

export function initGamePanel() {
    const solo = document.getElementById('solo-games');
    const gallery = document.getElementById('game-gallery');

    // Part 1: solo projects (hide the whole section if the list is empty)
    if (solo && games.length) {
        solo.replaceChildren(...games.map(createSoloGame));
    } else if (solo) {
        solo.parentElement.hidden = true;
    }

    // Part 2: contributions (hide the whole section if the list is empty)
    const section = document.getElementById('game-contributions-section');
    if (gallery && gameContributions && gameContributions.length) {
        buildGallery(gallery);
    } else if (section) {
        section.hidden = true;
    }

    // Direct links, once the rest of the page is built
    setTimeout(openLinkedGame);
    window.addEventListener('hashchange', openLinkedGame);
}

// A link that ends in #theriac opens that team project's pop-up right away.
// The name is the title in small letters with dashes: "Scrap & Serve" is #scrap-serve
function openLinkedGame() {
    const name = window.location.hash.slice(1).toLowerCase();
    if (!name) return;
    const index = gameContributions.findIndex(game =>
        game.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === name);
    const card = document.querySelectorAll('#game-gallery .pf-card')[index];
    if (!card || document.querySelector('.pf-modal.is-open')) return;
    card.focus(); // closing the pop-up brings visitors back to this tile
    card.click();
}

function gameTags(game) {
    return [game.role, game.year, ...(game.tools || [])];
}


// ---------------------------------------------------------------------
//  Part 1: one solo game. The first "media" item is shown here,
//  everything else is in the "View project" pop-up.
// ---------------------------------------------------------------------
function createSoloGame(game) {
    const first = (game.media && game.media[0]) || { type: 'image', src: game.thumbnail, caption: '' };

    const block = document.createElement('article');
    block.className = 'pf-solo__game';

    const stage = document.createElement('div');
    stage.className = 'pf-solo__stage';
    const media = createMedia(first, { autoplay: true });
    media.setAttribute('aria-label', `${game.title}: ${first.caption || 'picture'}`);
    stage.appendChild(media);

    const heading = document.createElement('div');
    heading.className = 'pf-solo__heading';
    const title = document.createElement('h4');
    title.textContent = game.title;
    heading.appendChild(title);
    if (game.status) heading.appendChild(createStatus(game.status));

    const buttons = document.createElement('div');
    buttons.className = 'pf-solo__buttons';
    const link = createLinkButton(game.link);
    if (link) buttons.appendChild(link);
    if ((game.media && game.media.length > 1) || (game.assets && game.assets.length)) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'pf-button pf-button--ghost';
        more.textContent = 'View project';
        more.setAttribute('aria-label', `View project: ${game.title}`);
        more.addEventListener('click', () => openSoloGame(game));
        buttons.appendChild(more);
    }

    // Every part gets its own row, so both games line up
    const parts = [
        stage,
        heading,
        createTags(gameTags(game)),
        createParagraphs(game.description, 'pf-solo__text'),
        buttons,
    ];
    block.append(...parts.map(part => part || document.createElement('div')));
    return block;
}

// The same kind of pop-up as the team projects: screenshots, then what I made
function openSoloGame(game) {
    const [first, ...pictures] = game.media;
    openProject({
        kind: game.kind,
        title: game.title,
        items: [
            first,
            ...pictures.map(item => ({ ...item, section: 'Screenshots' })),
            ...(game.assets || []).map(item => ({ ...item, section: 'What I made' })),
        ],
        parts: [
            createParagraphs(game.description),
            createTags(gameTags(game)),
            createLinkButton(game.link),
        ],
    });
}

// ---------------------------------------------------------------------
//  Part 2: contributions gallery + pop-up
// ---------------------------------------------------------------------
function buildGallery(gallery) {
    gallery.innerHTML = '';
    gallery.className = 'pf-tiles pf-tiles--three';
    gameContributions.forEach(game => {
        gallery.appendChild(createCard({
            image: game.thumbnail,
            title: game.title,
            subtitle: [game.role, game.year].filter(Boolean).join(', '),
            status: game.status,
            award: game.award,
            ratio: 'landscape',
            onSelect: () => openGameDetails(game),
        }));
    });
}

// Pop-up: the first "media" item is large at the top, then the title and text,
// then every other picture. If a game has no media yet, the thumbnail fills in.
function openGameDetails(game) {
    const media = (game.media && game.media.length)
        ? game.media
        : [{ type: 'image', src: game.thumbnail, caption: '' }];
    const mine = game.contributionImages || [];

    openProject({
        kind: game.kind,
        title: game.title,
        items: [...media, ...mine],
        albumHeading: mine.length ? 'My Contributions' : '',
        parts: [
            createParagraphs(game.description),
            createTags(gameTags(game)),
            createLinkButton(game.link),
        ],
    });
}