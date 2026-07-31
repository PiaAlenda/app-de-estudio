export interface Reward {
    type: 'curiosity' | 'mnemonic' | 'motivation' | 'bonus_streak' | 'bonus_neurons';
    title: string;
    content: string;
    value?: number;
}

export const chestRewards: Reward[] = [
    { type: 'curiosity', title: 'Dato de Color', content: 'El hueso estribo es tan pequeño que podrías poner 3 en la uña de tu dedo meñique.' },
    { type: 'mnemonic', title: 'Mnemotecnia', content: 'Para los pares craneales: "O Oh Oh, Tan Triste A Fari Vago Ay Hip" (Olfatorio, Óptico, Oculomotor...)' },
    { type: 'motivation', title: 'Fuerza Mental', content: 'Cada error que cometés es solo tu cerebro ajustando sus cables para ser más rápido mañana.' },
    { type: 'bonus_neurons', title: 'Bonus Sináptico', content: '¡Has activado una red neuronal extra!', value: 50 },
    { type: 'curiosity', title: 'Sabías que...', content: 'Las cuerdas vocales no son cuerdas, son pliegues de tejido muscular.' }
];

export const psychMessages = {
    correct: [
        "Conexión neuronal reforzada.",
        "Tu cerebro acaba de consolidar este concepto.",
        "Mielinización en proceso: ¡estás volando!",
        "¡Excelente! Tu red sináptica está brillando."
    ],
    incorrect: [
        "Un error es un ajuste sináptico necesario.",
        "Los fallos ayudan a fijar la memoria a largo plazo.",
        "Tranqui, tu cerebro está 'descargando' la corrección.",
        "No es un error, es neuroplasticidad en acción."
    ],
    near: [
        "¡Casi! Tu cerebro ya reconoce el patrón.",
        "Estás en el umbral del conocimiento.",
        "Una sinapsis más y lo tenías. ¡Seguí!",
        "Tu reconocimiento visual ya captó la esencia."
    ],
    encourage: [
        "Cada error afina tu cerebro. ¡Seguí, vale la pena!",
        "Caerse está permitido, levantarse es obligatorio.",
        "El que tropieza y sigue, llega más lejos.",
        "No es fracaso, es feedback para tu cerebro.",
        "La única derrota es no intentarlo de nuevo.",
        "Tu esfuerzo de hoy es tu fortaleza de mañana.",
        "Los que más aprenden son los que más se animan a errar.",
        "No hay atajo sin curva, ni aprendizaje sin error."
    ]
};
