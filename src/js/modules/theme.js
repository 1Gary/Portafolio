/**
 * Gestión de tema claro / oscuro con persistencia y color de barra del navegador.
 */

import { qs } from '../utils/dom.js';

const STORAGE_KEY = 'garym-theme';
const THEME_COLORS = {
    light: '#F4F6F9',
    dark: '#0B141E',
};

export function initTheme() {
    const toggleBtn = qs('#btnTheme');
    const themeMeta = qs('meta[name="theme-color"]');
    if (!toggleBtn) return;

    const getCurrentTheme = () =>
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

    const icon = toggleBtn.querySelector('i');

    const syncUI = (theme) => {
        const isDark = theme === 'dark';
        if (icon) {
            icon.classList.toggle('fa-sun', isDark);
            icon.classList.toggle('fa-moon', !isDark);
        }
        toggleBtn.setAttribute(
            'aria-label',
            isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
        );
        if (themeMeta) {
            themeMeta.setAttribute('content', THEME_COLORS[theme]);
        }
    };

    toggleBtn.addEventListener('click', () => {
        const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem(STORAGE_KEY, nextTheme);
        syncUI(nextTheme);
    });

    syncUI(getCurrentTheme());
}
