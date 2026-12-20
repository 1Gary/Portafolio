/**
 * Trayectoria laboral, educación y reconocimientos académicos.
 */

export const WORK_EXPERIENCE = [
    {
        period: 'Ene. 2022 – actualidad',
        role: 'Desarrollador web',
        organization: 'Invoice Fácil',
        description: 'Desarrollo y mantenimiento de sistemas de facturación electrónica y puntos de venta para comercios y restaurantes.',
        current: true,
        credential: {
            label: 'Ver constancia',
            modalType: 'text',
            modalTitle: 'Constancia de Invoice Fácil',
            text: 'La constancia laboral está en trámite. Estará disponible aquí en cuanto la empresa la emita.',
        },
    },
    {
        period: 'Abr. 2022 – jul. 2022',
        role: 'Practicante de sistemas',
        organization: 'INFANT',
        description: 'Desarrollo de aplicaciones web internas para gestión institucional y seguimiento de programas.',
        current: false,
        credential: {
            label: 'Ver constancia',
            modalType: 'pdf',
            modalTitle: 'Constancia de prácticas, INFANT 2022',
            src: 'assets/docs/constancia-infant-2022.pdf',
        },
    },
    {
        period: 'Sept. 2020 – dic. 2020',
        role: 'Practicante de sistemas',
        organization: 'INFANT',
        description: 'Desarrollo web y soporte en sistemas de registro y control operativo.',
        current: false,
        credential: {
            label: 'Ver constancia',
            modalType: 'pdf',
            modalTitle: 'Constancia de prácticas, INFANT 2020',
            src: 'assets/docs/constancia-infant-2020.pdf',
        },
    },
];

export const EDUCATION_AWARDS = [
    {
        period: '2018 – 2022',
        role: 'Ingeniería de Sistemas',
        organization: 'Universidad Autónoma del Perú',
        description: 'Bachiller en Ingeniería de Sistemas. Base académica donde inicié mi camino en el desarrollo web.',
        credential: null,
    },
    {
        period: '2022',
        role: 'Segundo puesto de la carrera, ciclo X',
        organization: 'Universidad Autónoma del Perú',
        description: 'Reconocimiento al rendimiento académico en el último ciclo universitario.',
        credential: {
            label: 'Ver diploma',
            modalType: 'image',
            modalTitle: 'Diploma de segundo puesto, ciclo X',
            src: 'assets/images/diplomas/diploma-ciclo-x.jpg',
        },
    },
    {
        period: '2021',
        role: 'Segundo puesto de la carrera, ciclo VII',
        organization: 'Universidad Autónoma del Perú',
        description: 'Reconocimiento al rendimiento académico destacado en la facultad.',
        credential: {
            label: 'Ver diploma',
            modalType: 'image',
            modalTitle: 'Diploma de segundo puesto, ciclo VII',
            src: 'assets/images/diplomas/diploma-ciclo-vii.jpg',
        },
    },
];
