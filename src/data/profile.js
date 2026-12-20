/**
 * Datos centrales del perfil, contacto y comprobante interactivo.
 * Editar este archivo actualiza el contenido sin tocar la estructura HTML.
 */

export const PROFILE = {
    brand: {
        name: 'garym.dev',
        prefix: 'garym',
        suffix: '.dev',
        monogram: 'g',
    },
    person: {
        fullName: 'Gary Martínez Noriega',
        shortName: 'Gary Martínez',
        role: 'Desarrollador Backend',
        location: 'Chorrillos, Lima, Perú',
        availability: 'Disponible para proyectos freelance y equipo',
        cvPath: 'assets/docs/cv-gary-martinez.pdf',
        cvFileName: 'CV-Gary-Martinez.pdf',
    },
    voucher: {
        series: 'F001-00001',
        sinceYear: 2020,
        currentCompany: 'Invoice Fácil',
        statusLabel: 'Vigente',
        services: [
            { service: 'Facturación electrónica', stack: 'Laravel' },
            { service: 'APIs REST', stack: 'PHP' },
            { service: 'Gestión interna', stack: 'PHP, JS' },
            { service: 'Tiendas y pedidos', stack: 'Django' },
        ],
        apiEndpoint: 'GET /api/v1/developer/gary',
        apiPayload: {
            developer: 'Gary Martínez Noriega',
            role: 'Backend Developer',
            location: 'Lima, PE',
            available: true,
            experience_since: 2020,
            current_company: 'Invoice Fácil',
            focus: ['Facturación electrónica', 'APIs REST', 'Sistemas POS'],
            stack: {
                primary: ['PHP', 'Laravel', 'Python', 'Django'],
                frontend: ['JavaScript', 'React', 'HTML/CSS'],
            },
        },
    },
    about: {
        lead: 'Nací en Masisea, Ucayali, y hoy vivo en Lima. Empecé Ingeniería de Sistemas con 17 años y desde entonces construir software para la web es lo que más disfruto.',
        paragraphs: [
            'Me gusta entender el problema real del negocio antes de escribir código y disfruto trabajar en equipo. Busco integrarme a proyectos o empresas donde pueda aportar criterio técnico desde el primer día y seguir creciendo.',
            'Fuera del código: videojuegos, música, viajar y hacer deporte.',
        ],
        facts: [
            { label: 'Situación', value: 'Freelance, disponible' },
            { label: 'Nacionalidad', value: 'Peruana' },
            { label: 'Nacimiento', value: '22 de abril de 2001' },
            { label: 'Ubicación', value: 'Chorrillos, Lima' },
        ],
    },
    contact: {
        email: 'gmartinezn@autonoma.edu.pe',
        formEndpoint: 'https://formsubmit.co/ajax/gmartinezn@autonoma.edu.pe',
        whatsappUrl: 'https://wa.me/51933489341?text=Hola%20Gary%2C%20vi%20tu%20portafolio',
        whatsappDisplay: '+51 954 183 966',
        socials: [
            {
                id: 'github',
                name: 'GitHub',
                handle: '1Gary',
                url: 'https://github.com/1Gary',
                icon: 'fa-brands fa-github',
                showInHero: true,
                showInContact: true,
                showInFooter: true,
            },
            {
                id: 'linkedin',
                name: 'LinkedIn',
                handle: 'gary-martinez-noriega',
                url: 'https://www.linkedin.com/in/gary-martinez-noriega',
                icon: 'fa-brands fa-linkedin-in',
                showInHero: true,
                showInContact: true,
                showInFooter: true,
            },
            {
                id: 'instagram',
                name: 'Instagram',
                handle: '@garym.dev',
                url: 'https://www.instagram.com/garym.dev/',
                icon: 'fa-brands fa-instagram',
                showInHero: false,
                showInContact: false,
                showInFooter: true,
            },
            {
                id: 'facebook',
                name: 'Facebook',
                handle: 'Gary Martínez',
                url: 'https://www.facebook.com/profile.php?id=100009455734940',
                icon: 'fa-brands fa-facebook-f',
                showInHero: false,
                showInContact: false,
                showInFooter: true,
            },
        ],
    },
};
