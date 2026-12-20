/**
 * Renderizado modular de la línea de tiempo (experiencia, educación y diplomas).
 */

import { WORK_EXPERIENCE, EDUCATION_AWARDS } from '../../data/experience.js';
import { qs, createEl } from '../utils/dom.js';
import { openModal } from './modal.js';

function buildTimelineItem(item) {
    const titleChildren = [item.role];
    if (item.current) {
        titleChildren.push(createEl('span', { className: 'timeline-status', text: 'Actual' }));
    }

    const contentChildren = [
        createEl('h3', {}, titleChildren),
        createEl('span', { className: 'timeline-org', text: item.organization }),
    ];

    if (item.description) {
        contentChildren.push(createEl('p', { text: item.description }));
    }

    if (item.credential) {
        const credBtn = createEl('button', {
            className: 'link-btn',
            text: item.credential.label,
            attrs: { type: 'button' },
        });
        credBtn.addEventListener('click', () => {
            openModal({
                type: item.credential.modalType,
                title: item.credential.modalTitle,
                src: item.credential.src || '',
                text: item.credential.text || '',
            });
        });
        contentChildren.push(credBtn);
    }

    return createEl(
        'li',
        { className: `timeline-item${item.current ? ' is-current' : ''}` },
        [
            createEl('span', { className: 'timeline-period', text: item.period }),
            createEl('div', { className: 'timeline-content' }, contentChildren),
        ]
    );
}

export function initExperience() {
    const workList = qs('#workTimeline');
    const eduList = qs('#educationTimeline');

    if (workList) {
        workList.replaceChildren(...WORK_EXPERIENCE.map(buildTimelineItem));
    }

    if (eduList) {
        eduList.replaceChildren(...EDUCATION_AWARDS.map(buildTimelineItem));
    }
}
