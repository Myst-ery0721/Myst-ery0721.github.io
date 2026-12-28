// =====================================================================
//  3D WORK SECTION
//  1. Featured project (slideshow + text + its models)
//  2. Two large tiles
//  3. Smaller tiles
//  All text and pictures come from portfolioData.js
// =====================================================================
import { featuredProject, majorProjects, moreProjects } from './portfolioData.js';
import {
    createCard, createSlideshow, createTags, createParagraphs,
    createLinkButton, createStatus, openArtworkDetails,
} from './components.js';

export function init3DPanel() {
    buildFeatured();
    buildTiles('featured-models', featuredProject.models, 'landscape', 'View model');
    buildTiles('major-projects', majorProjects, 'landscape');
    buildTiles('more-projects', moreProjects, 'square');
}

function buildFeatured() {
    const holder = document.getElementById('featured-project');
    if (!holder) return;

    const show = createSlideshow(featuredProject.media, {
        shape: 'wide',
        label: `${featuredProject.title} slideshow`,
        autoplayVideos: true,
    });

    if (featuredProject.status) {
        show.element.querySelector('.pf-slideshow__stage').appendChild(createStatus(featuredProject.status));
    }

    const info = document.createElement('div');
    info.className = 'pf-feature__info';
    info.innerHTML = `
        <p class="pf-feature__label">${featuredProject.label}</p>
        <h3 class="pf-player__title">${featuredProject.title}</h3>
    `;
    info.append(...[
        createTags(featuredProject.tags),
        createParagraphs(featuredProject.description),
        createLinkButton(featuredProject.link),
    ].filter(Boolean));

    holder.replaceChildren(show.element, info);
}

function buildTiles(id, projects, ratio, button) {
    const holder = document.getElementById(id);
    if (!holder) return;
    holder.replaceChildren(...projects.map(project => createCard({
        image: project.image,
        video: project.video,
        title: project.title,
        subtitle: project.subtitle,
        status: project.status,
        ratio, button,
        onSelect: () => openArtworkDetails(project),
    })));
}
