/**
 * Renderizado y filtrado modular de proyectos desde src/data/projects.js.
 */

import { PROJECT_FILTERS, PROJECTS } from '../../data/projects.js';
import { qs, createEl } from '../utils/dom.js';
import { openModal } from './modal.js';

function countForFilter(filterId) {
    if (filterId === 'todos') return PROJECTS.length;
    return PROJECTS.filter((project) => project.categories.includes(filterId)).length;
}

function buildProjectCard(project) {
    const isVideo = project.mediaType === 'video';
    const mediaIcon = createEl('i', {
        className: isVideo ? 'fa-solid fa-play' : 'fa-regular fa-image',
        attrs: { 'aria-hidden': 'true' },
    });

    const badge = createEl('span', { className: 'project-badge' }, [
        mediaIcon,
        project.mediaLabel,
    ]);

    const img = createEl('img', {
        attrs: {
            src: project.thumbnail,
            alt: `Vista previa de ${project.title}`,
            loading: 'lazy',
        },
    });

    const media = createEl('span', { className: 'project-media' }, [img, badge]);

    const tags = createEl(
        'span',
        { className: 'project-tags' },
        project.tags.map((tag) => createEl('span', { text: tag }))
    );

    const bodyChildren = [
        createEl('span', { className: 'project-context', text: project.context }),
        createEl('span', { className: 'project-title', text: project.title }),
        createEl('span', { className: 'project-summary', text: project.summary }),
        tags,
    ];

    const body = createEl('span', { className: 'project-body' }, bodyChildren);

    const trigger = createEl(
        'button',
        {
            className: 'project-trigger',
            attrs: { type: 'button' },
        },
        [media, body]
    );

    trigger.addEventListener('click', () => {
        openModal({
            type: project.mediaType,
            title: project.modalTitle,
            src: project.mediaSrc,
        });
    });

    return createEl(
        'article',
        {
            className: `project-card${project.featured ? ' is-featured' : ''}`,
            dataset: {
                id: project.id,
                categories: project.categories.join(' '),
                featured: project.featured ? 'true' : 'false',
            },
        },
        [trigger]
    );
}

export function initProjects() {
    const filterBar = qs('#projectFilters');
    const grid = qs('#projectsGrid');
    const emptyState = qs('#projectsEmpty');

    if (!filterBar || !grid) return;

    const cards = PROJECTS.map(buildProjectCard);
    grid.replaceChildren(...cards);

    const filterButtons = PROJECT_FILTERS.map((filter) => {
        const isDefault = filter.id === 'todos';
        const count = createEl('span', {
            className: 'filter-count',
            text: String(countForFilter(filter.id)),
        });
        const btn = createEl(
            'button',
            {
                className: `filter-btn${isDefault ? ' is-active' : ''}`,
                attrs: {
                    type: 'button',
                    'aria-pressed': String(isDefault),
                },
                dataset: { filter: filter.id },
            },
            [filter.label, count]
        );
        return btn;
    });

    filterBar.replaceChildren(...filterButtons);

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const selected = btn.dataset.filter;

            filterButtons.forEach((item) => {
                const active = item === btn;
                item.classList.toggle('is-active', active);
                item.setAttribute('aria-pressed', String(active));
            });

            let visibleCount = 0;
            cards.forEach((card) => {
                const categories = card.dataset.categories.split(' ');
                const matches = selected === 'todos' || categories.includes(selected);
                const keepFeatured = selected === 'todos' && card.dataset.featured === 'true';

                card.classList.toggle('is-featured', keepFeatured);
                card.hidden = !matches;
                if (matches) visibleCount += 1;
            });

            if (emptyState) {
                emptyState.hidden = visibleCount > 0;
            }
        });
    });
}
