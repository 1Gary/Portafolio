/**
 * Renderizado modular de habilidades y datos personales desde src/data/.
 */

import { SKILL_GROUPS } from '../../data/skills.js';
import { PROFILE } from '../../data/profile.js';
import { qs, createEl } from '../utils/dom.js';

export function initSkillsAndAbout() {
    const skillsGrid = qs('#skillsGrid');
    if (skillsGrid) {
        const cards = SKILL_GROUPS.map((group) => {
            const modifier =
                group.emphasis === 'primary'
                    ? ' is-primary'
                    : group.emphasis === 'soft'
                      ? ' is-soft'
                      : '';

            const chips = createEl(
                'ul',
                { className: 'skill-chips' },
                group.items.map((label) => createEl('li', { text: label }))
            );

            return createEl('div', { className: `skill-group${modifier}` }, [
                createEl('h3', { text: group.title }),
                createEl('p', { className: 'skill-group-desc', text: group.description }),
                chips,
            ]);
        });

        skillsGrid.replaceChildren(...cards);
    }

    const aboutCopy = qs('#aboutCopy');
    if (aboutCopy) {
        const lead = createEl('p', { className: 'about-lead', text: PROFILE.about.lead });
        const rest = PROFILE.about.paragraphs.map((text) => createEl('p', { text }));
        aboutCopy.replaceChildren(lead, ...rest);
    }

    const aboutFacts = qs('#aboutFacts');
    if (aboutFacts) {
        aboutFacts.replaceChildren(
            ...PROFILE.about.facts.map((fact) =>
                createEl('div', {}, [
                    createEl('dt', { text: fact.label }),
                    createEl('dd', { text: fact.value }),
                ])
            )
        );
    }
}
