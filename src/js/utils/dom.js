/**
 * Utilidades ligeras para consultas y construcción segura del DOM.
 */

export const qs = (selector, context = document) => context.querySelector(selector);

export const qsa = (selector, context = document) => Array.from(context.querySelectorAll(selector));

export function createEl(tag, options = {}, children = []) {
    const el = document.createElement(tag);

    if (options.className) el.className = options.className;
    if (options.text != null) el.textContent = options.text;
    if (options.attrs) {
        Object.entries(options.attrs).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                el.setAttribute(key, String(value));
            }
        });
    }
    if (options.dataset) {
        Object.entries(options.dataset).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                el.dataset[key] = String(value);
            }
        });
    }

    children.forEach((child) => {
        if (child !== null && child !== undefined) {
            el.append(typeof child === 'string' ? document.createTextNode(child) : child);
        }
    });

    return el;
}
