/**
 * Sistema de notificaciones emergentes accesibles.
 */

import { qs, createEl } from '../utils/dom.js';

export function showToast(message, variant = 'ok') {
    const stack = qs('#toastStack');
    if (!stack) return;

    const isError = variant === 'error';
    const icon = createEl('i', {
        className: `fa-solid ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}`,
        attrs: { 'aria-hidden': 'true' },
    });
    const text = createEl('span', { text: message });

    const toast = createEl(
        'div',
        {
            className: `toast${isError ? ' is-error' : ''}`,
            attrs: { role: isError ? 'alert' : 'status' },
        },
        [icon, text]
    );

    stack.appendChild(toast);

    window.setTimeout(() => {
        toast.classList.add('is-leaving');
        window.setTimeout(() => toast.remove(), 260);
    }, 3800);
}
