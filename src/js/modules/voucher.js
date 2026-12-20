/**
 * Comprobante Electrónico Interactivo (Hero):
 * Alterna entre la vista de comprobante impreso y la respuesta JSON de la API.
 */

import { PROFILE } from '../../data/profile.js';
import { qs, qsa, createEl } from '../utils/dom.js';

function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    const escaped = raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    return escaped.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
        (match) => {
            if (/^"/.test(match)) {
                if (/:$/.test(match)) {
                    const key = match.slice(0, -1);
                    return `<span class="json-key">${key}</span><span class="json-punct">:</span>`;
                }
                return `<span class="json-str">${match}</span>`;
            }
            if (/true|false/.test(match)) {
                return `<span class="json-bool">${match}</span>`;
            }
            return `<span class="json-num">${match}</span>`;
        }
    );
}

export function initVoucher() {
    const dateEl = qs('#voucherDate');
    const servicesBody = qs('#voucherServices');
    const jsonOutput = qs('#voucherJson');
    const endpointEl = qs('#voucherEndpoint');
    const tabs = qsa('[data-voucher-view]');
    const panels = qsa('[data-voucher-panel]');

    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('es-PE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    }

    if (servicesBody) {
        servicesBody.replaceChildren(
            ...PROFILE.voucher.services.map((item) =>
                createEl('tr', {}, [
                    createEl('td', { text: item.service }),
                    createEl('td', { text: item.stack }),
                ])
            )
        );
    }

    if (endpointEl) {
        endpointEl.textContent = PROFILE.voucher.apiEndpoint;
    }

    if (jsonOutput) {
        jsonOutput.innerHTML = highlightJson(PROFILE.voucher.apiPayload);
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const view = tab.dataset.voucherView;
            tabs.forEach((btn) => {
                const active = btn === tab;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', String(active));
            });

            panels.forEach((panel) => {
                panel.hidden = panel.dataset.voucherPanel !== view;
            });
        });
    });
}
