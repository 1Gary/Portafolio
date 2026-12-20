/**
 * Modal único basado en <dialog> para videos, capturas, PDFs y constancias.
 */

import { qs, createEl } from '../utils/dom.js';

let dialogEl = null;
let titleEl = null;
let bodyEl = null;

export function openModal({ type, title = '', src = '', text = '' }) {
    if (!dialogEl || !titleEl || !bodyEl) return;

    titleEl.textContent = title;
    bodyEl.replaceChildren();

    if (type === 'video') {
        const iframe = createEl('iframe', {
            attrs: {
                src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(src)}?autoplay=1&rel=0`,
                title,
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                allowfullscreen: '',
            },
        });
        bodyEl.appendChild(iframe);
    } else if (type === 'image') {
        const img = createEl('img', {
            attrs: { src, alt: title },
        });
        bodyEl.appendChild(img);
    } else if (type === 'pdf') {
        const fallbackLink = createEl('a', {
            text: 'Ábrelo en otra pestaña',
            attrs: { href: src, target: '_blank', rel: 'noopener' },
        });
        const fallbackNote = createEl('p', { className: 'modal-note' }, [
            'Tu navegador no puede mostrar el PDF en línea. ',
            fallbackLink,
            '.',
        ]);
        const pdfObj = createEl(
            'object',
            {
                attrs: {
                    type: 'application/pdf',
                    data: `${src}#toolbar=0`,
                },
            },
            [fallbackNote]
        );
        bodyEl.appendChild(pdfObj);
    } else {
        const note = createEl('p', { className: 'modal-note', text });
        bodyEl.appendChild(note);
    }

    dialogEl.showModal();
    document.body.style.overflow = 'hidden';
}

export function initModal() {
    dialogEl = qs('#mediaModal');
    titleEl = qs('#modalTitle');
    bodyEl = qs('#modalBody');
    const closeBtn = qs('#modalClose');

    if (!dialogEl || !titleEl || !bodyEl) return;

    const close = () => dialogEl.close();

    dialogEl.addEventListener('close', () => {
        bodyEl.replaceChildren();
        document.body.style.overflow = '';
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', close);
    }

    dialogEl.addEventListener('click', (event) => {
        if (event.target === dialogEl) close();
    });
}
