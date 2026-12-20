/**
 * Validación en vivo y envío del formulario de contacto.
 */

import { PROFILE } from '../../data/profile.js';
import { qs } from '../utils/dom.js';
import { showToast } from './toast.js';

const VALIDATION_RULES = {
    nombre: (value) => value.trim().length >= 2 || 'Escribe tu nombre.',
    email: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
        'Escribe un email válido, por ejemplo nombre@correo.com.',
    celular: (value) =>
        value.replace(/\D/g, '').length >= 9 ||
        'El celular debe tener al menos 9 dígitos.',
    mensaje: (value) =>
        value.trim().length >= 10 || 'Cuéntame un poco más (mínimo 10 caracteres).',
};

export function initContactForm() {
    const form = qs('#contactForm');
    const submitBtn = qs('#btnSubmit');
    const messageInput = qs('#mensaje');
    const counter = qs('#charCounter');
    const phoneInput = qs('#celular');

    if (!form || !submitBtn || !messageInput || !phoneInput) return;

    if (counter) {
        messageInput.addEventListener('input', () => {
            counter.textContent = `${messageInput.value.length} / ${messageInput.maxLength}`;
        });
    }

    phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/[^\d\s+]/g, '');
    });

    const validateField = (input) => {
        const rule = VALIDATION_RULES[input.id];
        if (!rule) return true;

        const result = rule(input.value);
        const field = input.closest('.field');
        const errorEl = field ? qs('.field-error', field) : null;
        const isValid = result === true;

        if (field) field.classList.toggle('is-invalid', !isValid);
        input.setAttribute('aria-invalid', String(!isValid));
        if (errorEl) errorEl.textContent = isValid ? '' : result;
        return isValid;
    };

    const fieldIds = Object.keys(VALIDATION_RULES);
    fieldIds.forEach((id) => {
        const input = qs(`#${id}`, form);
        if (!input) return;

        input.addEventListener('blur', () => {
            if (input.value) validateField(input);
        });
        input.addEventListener('input', () => {
            const field = input.closest('.field');
            if (field && field.classList.contains('is-invalid')) {
                validateField(input);
            }
        });
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const inputs = fieldIds.map((id) => qs(`#${id}`, form)).filter(Boolean);
        const results = inputs.map(validateField);
        if (results.includes(false)) {
            inputs[results.indexOf(false)].focus();
            return;
        }

        const labelEl = qs('.btn-label', submitBtn);
        submitBtn.disabled = true;
        if (labelEl) labelEl.textContent = 'Enviando…';

        try {
            const response = await fetch(PROFILE.contact.formEndpoint, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form),
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            form.reset();
            if (counter) counter.textContent = `0 / ${messageInput.maxLength}`;
            showToast('Mensaje enviado. Te responderé pronto.');
        } catch {
            showToast(
                'No se pudo enviar el mensaje. Revisa tu conexión o escríbeme por WhatsApp.',
                'error'
            );
        } finally {
            submitBtn.disabled = false;
            if (labelEl) labelEl.textContent = 'Enviar mensaje';
        }
    });
}
