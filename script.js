/* ==========================================================
   Portafolio Gary Martínez: interacciones
   ========================================================== */
(function () {
    'use strict';

    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /* ---------- Avisos (toasts) ---------- */
    function aviso(mensaje, tipo = 'ok') {
        const cont = $('#toasts');
        const t = document.createElement('div');
        t.className = 'toast' + (tipo === 'error' ? ' error-toast' : '');
        t.setAttribute('role', tipo === 'error' ? 'alert' : 'status');
        const icono = tipo === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
        t.innerHTML = '<i class="fa-solid ' + icono + '" aria-hidden="true"></i><span></span>';
        t.querySelector('span').textContent = mensaje;
        cont.appendChild(t);
        setTimeout(() => {
            t.classList.add('saliendo');
            setTimeout(() => t.remove(), 300);
        }, 3800);
    }

    /* ---------- Tema claro / oscuro ---------- */
    const btnTema = $('#btnTema');
    function pintarIconoTema() {
        const oscuro = document.documentElement.getAttribute('data-theme') === 'dark';
        btnTema.innerHTML = '<i class="fa-solid ' + (oscuro ? 'fa-sun' : 'fa-moon') + '" aria-hidden="true"></i>';
    }
    btnTema.addEventListener('click', () => {
        const nuevo = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nuevo);
        localStorage.setItem('tema', nuevo);
        pintarIconoTema();
    });
    pintarIconoTema();

    // Color de la barra del navegador acorde al tema
    const metaTema = $('meta[name="theme-color"]');
    function pintarMetaTema() {
        const oscuro = document.documentElement.getAttribute('data-theme') === 'dark';
        metaTema.setAttribute('content', oscuro ? '#12142A' : '#EEF0F4');
    }
    btnTema.addEventListener('click', pintarMetaTema);
    pintarMetaTema();

    /* ---------- Borde del encabezado al hacer scroll ---------- */
    const header = $('#header');
    const marcarHeader = () => header.classList.toggle('con-borde', window.scrollY > 8);
    window.addEventListener('scroll', marcarHeader, { passive: true });
    marcarHeader();

    /* ---------- Fecha de emisión del comprobante ---------- */
    $('#reciboFecha').textContent = new Date().toLocaleDateString('es-PE', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });

    /* ---------- Menú móvil ---------- */
    const nav = $('#nav');
    const btnMenu = $('#btnMenu');
    function cerrarMenu() {
        nav.classList.remove('abierto');
        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    }
    btnMenu.addEventListener('click', () => {
        const abierto = nav.classList.toggle('abierto');
        btnMenu.setAttribute('aria-expanded', String(abierto));
        btnMenu.innerHTML = '<i class="fa-solid ' + (abierto ? 'fa-xmark' : 'fa-bars') + '" aria-hidden="true"></i>';
    });
    $$('a', nav).forEach(a => a.addEventListener('click', cerrarMenu));

    /* ---------- Enlace activo según la sección visible ---------- */
    const enlaces = $$('a', nav);
    const secciones = enlaces.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) {
                enlaces.forEach(a => {
                    const activo = a.getAttribute('href') === '#' + e.target.id;
                    a.classList.toggle('activo', activo);
                    if (activo) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach(s => observador.observe(s));

    /* ---------- Copiar email ---------- */
    $$('[data-copiar]').forEach(btn => {
        btn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(btn.dataset.copiar);
                aviso('Email copiado al portapapeles');
            } catch (_) {
                window.location.href = 'mailto:' + btn.dataset.copiar;
            }
        });
    });

    /* ---------- Filtro de proyectos ---------- */
    const filtros = $$('.filtro');
    const proyectos = $$('.proyecto');
    filtros.forEach(f => {
        f.addEventListener('click', () => {
            const valor = f.dataset.filtro;
            filtros.forEach(x => {
                x.classList.toggle('activo', x === f);
                x.setAttribute('aria-pressed', String(x === f));
            });
            let visibles = 0;
            proyectos.forEach(p => {
                const coincide = valor === 'todos' || p.dataset.cat.split(' ').includes(valor);
                p.classList.toggle('destacado', valor === 'todos' && p === proyectos[0]);
                p.hidden = !coincide;
                if (coincide) visibles++;
            });
            $('#galeriaVacia').hidden = visibles > 0;
        });
    });

    /* ---------- Modal único (videos, imágenes, PDFs, texto) ---------- */
    const modal = $('#modal');
    const modalTitulo = $('#modalTitulo');
    const modalCuerpo = $('#modalCuerpo');

    function abrirModal(btn) {
        const tipo = btn.dataset.modal;
        const src = btn.dataset.src;
        modalTitulo.textContent = btn.dataset.titulo || '';
        modalCuerpo.innerHTML = '';

        if (tipo === 'video') {
            const f = document.createElement('iframe');
            f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(src) + '?autoplay=1&rel=0';
            f.title = btn.dataset.titulo;
            f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            f.allowFullscreen = true;
            modalCuerpo.appendChild(f);
        } else if (tipo === 'imagen') {
            const img = document.createElement('img');
            img.src = src;
            img.alt = btn.dataset.titulo;
            modalCuerpo.appendChild(img);
        } else if (tipo === 'pdf') {
            modalCuerpo.innerHTML =
                '<object type="application/pdf" data="' + src + '#toolbar=0">' +
                '<p class="modal-texto">Tu navegador no puede mostrar el PDF. ' +
                '<a href="' + src + '" target="_blank" rel="noopener">Ábrelo en otra pestaña</a>.</p></object>';
        } else {
            const p = document.createElement('p');
            p.className = 'modal-texto';
            p.textContent = btn.dataset.texto || '';
            modalCuerpo.appendChild(p);
        }

        modal.showModal();
        document.body.style.overflow = 'hidden';
    }

    function cerrarModal() {
        modal.close();
    }

    // Al cerrar se vacía el contenido: así el video deja de sonar
    modal.addEventListener('close', () => {
        modalCuerpo.innerHTML = '';
        document.body.style.overflow = '';
    });
    $('#modalCerrar').addEventListener('click', cerrarModal);
    modal.addEventListener('click', e => { if (e.target === modal) cerrarModal(); });
    $$('[data-modal]').forEach(btn => btn.addEventListener('click', () => abrirModal(btn)));

    /* ---------- Formulario de contacto ---------- */
    const form = $('#formContacto');
    const btnEnviar = $('#btnEnviar');
    const mensaje = $('#mensaje');
    const contador = $('#contador');
    const celular = $('#celular');

    mensaje.addEventListener('input', () => {
        contador.textContent = mensaje.value.length + ' / ' + mensaje.maxLength;
    });

    // Sólo números, espacios y "+"
    celular.addEventListener('input', () => {
        celular.value = celular.value.replace(/[^\d\s+]/g, '');
    });

    const reglas = {
        nombre: v => v.trim().length >= 2 || 'Escribe tu nombre.',
        email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Escribe un email válido, por ejemplo nombre@correo.com.',
        celular: v => v.replace(/\D/g, '').length >= 9 || 'El celular debe tener al menos 9 dígitos.',
        mensaje: v => v.trim().length >= 10 || 'Cuéntame un poco más (mínimo 10 caracteres).'
    };

    function validarCampo(input) {
        const regla = reglas[input.id];
        if (!regla) return true;
        const resultado = regla(input.value);
        const campo = input.closest('.campo');
        const error = $('.error', campo);
        const ok = resultado === true;
        campo.classList.toggle('invalido', !ok);
        input.setAttribute('aria-invalid', String(!ok));
        error.textContent = ok ? '' : resultado;
        return ok;
    }

    Object.keys(reglas).forEach(id => {
        const input = $('#' + id);
        input.addEventListener('blur', () => { if (input.value) validarCampo(input); });
        input.addEventListener('input', () => {
            if (input.closest('.campo').classList.contains('invalido')) validarCampo(input);
        });
    });

    form.addEventListener('submit', async e => {
        e.preventDefault();
        const inputs = Object.keys(reglas).map(id => $('#' + id));
        const validos = inputs.map(validarCampo);
        if (validos.includes(false)) {
            inputs[validos.indexOf(false)].focus();
            return;
        }

        const textoBtn = $('.btn-texto', btnEnviar);
        btnEnviar.disabled = true;
        textoBtn.textContent = 'Enviando…';

        try {
            const res = await fetch('https://formsubmit.co/ajax/gmartinezn@autonoma.edu.pe', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(form)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            form.reset();
            contador.textContent = '0 / ' + mensaje.maxLength;
            aviso('Mensaje enviado. Te responderé pronto.');
        } catch (err) {
            aviso('No se pudo enviar el mensaje. Revisa tu conexión o escríbeme por WhatsApp.', 'error');
        } finally {
            btnEnviar.disabled = false;
            textoBtn.textContent = 'Enviar mensaje';
        }
    });

    /* ---------- Año del pie ---------- */
    $('#anio').textContent = new Date().getFullYear();
})();
