/**
 * Copiado en un clic al portapapeles con confirmación visual.
 */

import { qsa } from '../utils/dom.js';
import { showToast } from './toast.js';

export function initClipboard() {
    qsa('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                showToast('Email copiado al portapapeles.');
            } catch {
                window.location.href = `mailto:${value}`;
            }
        });
    });
}
