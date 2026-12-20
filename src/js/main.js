/**
 * Punto de entrada modular de garym.dev
 */

import { qs } from './utils/dom.js';
import { initTheme } from './modules/theme.js';
import { initNavigation } from './modules/navigation.js';
import { initVoucher } from './modules/voucher.js';
import { initModal } from './modules/modal.js';
import { initProjects } from './modules/projects.js';
import { initExperience } from './modules/experience.js';
import { initSkillsAndAbout } from './modules/skills.js';
import { initClipboard } from './modules/clipboard.js';
import { initContactForm } from './modules/contact.js';

function initFooterYear() {
    const yearEl = qs('#footerYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

function bootstrap() {
    initTheme();
    initNavigation();
    initModal();
    initVoucher();
    initProjects();
    initExperience();
    initSkillsAndAbout();
    initClipboard();
    initContactForm();
    initFooterYear();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    bootstrap();
}
