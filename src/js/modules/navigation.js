/**
 * Navegación principal: borde en scroll, enlace activo por sección y menú móvil.
 */

import { qs, qsa } from '../utils/dom.js';

export function initNavigation() {
    const header = qs('#siteHeader');
    const nav = qs('#siteNav');
    const menuBtn = qs('#btnMenu');

    if (header) {
        const updateHeaderBorder = () => {
            header.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        window.addEventListener('scroll', updateHeaderBorder, { passive: true });
        updateHeaderBorder();
    }

    if (!nav || !menuBtn) return;

    const menuIcon = qs('i', menuBtn);

    const setMenuIcon = (isOpen) => {
        if (!menuIcon) return;
        menuIcon.classList.toggle('fa-xmark', isOpen);
        menuIcon.classList.toggle('fa-bars', !isOpen);
    };

    const closeMenu = () => {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Abrir menú');
        setMenuIcon(false);
    };

    menuBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = nav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        setMenuIcon(isOpen);
    });

    const navLinks = qsa('a[href^="#"]', nav);
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
            menuBtn.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('is-open') &&
            !nav.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    const sections = navLinks
        .map((link) => qs(link.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const activeHref = `#${entry.target.id}`;
                    navLinks.forEach((link) => {
                        const isActive = link.getAttribute('href') === activeHref;
                        link.classList.toggle('is-active', isActive);
                        if (isActive) {
                            link.setAttribute('aria-current', 'true');
                        } else {
                            link.removeAttribute('aria-current');
                        }
                    });
                });
            },
            { rootMargin: '-42% 0px -50% 0px' }
        );

        sections.forEach((section) => observer.observe(section));
    }
}
