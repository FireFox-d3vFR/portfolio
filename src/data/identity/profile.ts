export const profile = {
  name: 'Jonathan Maquenhem',
  jobTitle: 'Développeur Full Stack',
  description:
    'Développeur Full Stack, curieux des besoins métier, du DevOps et de l’intégration. Découvrez mon parcours et mes contributions.',
};

export const availabilityStates = {
  available: {
    label: 'Disponible pour de nouvelles opportunités',
    light: '#5A8054',
    dark: '#93BC86',
  },
  open: {
    label: 'À l’écoute d’opportunités ciblées',
    light: '#AD7828',
    dark: '#E1B766',
  },
  unavailable: {
    label: 'Indisponible pour le moment',
    light: '#B35E50',
    dark: '#DF9284',
  },
} as const;

export type AvailabilityStatus = keyof typeof availabilityStates;

// Disponibilité choisie par Jonathan, indépendante des préférences du visiteur.
export const availabilityStatus: AvailabilityStatus = 'available';
