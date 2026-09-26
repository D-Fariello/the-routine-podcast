export interface Guest {
  /** Full name as it should appear on the card. */
  name: string;
  /** Instagram handle without the @. */
  handle: string;
  /** Profession or role, e.g. "Coach sportif". */
  role: string;
  /** Short personal bio, 2-4 lines. */
  bio: string;
  /** Path under /public, e.g. '/guests/margaret-bruno.jpg'. Omit to show a placeholder avatar. */
  photo?: string;
}

/**
 * Hand-curated list of invited guests shown in the "Invités" section.
 * Add a new entry here for each guest once you have their name, Instagram
 * handle, role, bio, and photo — this list is not derived from episode data.
 */
export const GUESTS: Guest[] = [
  {
    name: 'Vincent Audax',
    handle: 'audax_fitness_',
    role: 'Coach sportif, fondateur de Papa Alpha',
    bio: "Coach sportif et fondateur de Papa Alpha, un programme pensé pour les pères qui manquent de temps mais veulent rester en forme. Il aide les parents à intégrer le sport dans une vie à cent à l'heure, sans culpabilité ni pression.",
    photo: '/guests/vincent-audax.jpg'
  },
  {
    name: 'Maxime Halaoui',
    handle: 'maximeraise',
    role: 'Coach sportif, fondateur de RAISE',
    bio: 'Coach sportif et fondateur de la salle RAISE à Nice. Passionné de dépassement de soi, il accompagne ses élèves avec une approche exigeante et bienveillante du coaching.',
    photo: '/guests/maxime-halaoui.png'
  },
  {
    name: 'Liana Durand',
    handle: 'liana_durandsp',
    role: 'Coach de CrossFit',
    bio: 'Coach de CrossFit au Hub Sport XII à Villeneuve-Loubet. À travers le sport, la respiration et le travail mental, elle aide aujourd\'hui ses élèves à transformer leurs difficultés en force et à retrouver équilibre et confiance.',
    photo: '/guests/liana-durand.jpg'
  },
  {
    name: 'Lionel Iselin',
    handle: 'lioneliselin.trainer',
    role: 'Coach et préparateur physique',
    bio: 'Coach et préparateur physique au Fitness Park Jean Médecin de Nice, où il accompagne notamment des footballeurs dans leur préparation. Spécialiste de la performance sportive et de la prévention des blessures.',
    photo: '/guests/lionel-iselin.jpg'
  },
  {
    name: 'Aloïs Ruetsch',
    handle: 'aloisosteo',
    role: 'Ostéopathe',
    bio: "Ostéopathe D.O. à Nice depuis 2013, spécialisé en ostéopathie d'urgence (torticolis, lumbagos, sciatiques). Il sensibilise sur l'impact des habitudes et du mode de vie sur la santé du corps.",
    photo: '/guests/alois-ruetsch.png'
  },
  {
    name: 'Alexia Babarit',
    handle: 'alexia___bb',
    role: 'Coach Lagree & Hyrox',
    bio: 'Coach de Lagree et Hyrox au studio My Time Coaching à Nice. Après une reconversion post-Covid, elle a fait de la résilience et du dépassement de soi le cœur de son approche du coaching.',
    photo: '/guests/alexia-babarit.jpg'
  },
  {
    name: 'Cosmin Farcas',
    handle: 'farcas_cosmin',
    role: 'Bodybuilder',
    bio: "Bodybuilder passionné, il partage sa discipline quotidienne et sensibilise aux exigences (et aux dangers) du monde de la musculation de compétition.",
    photo: '/guests/cosmin-farcas.jpg'
  },
  {
    name: 'Norman',
    handle: 'iron_bionic',
    role: "Athlète, fondateur d'Amput'Action",
    bio: "Après un accident qui a bouleversé sa vie, Norman s'est reconstruit en faisant du sport un pilier de sa nouvelle routine. Il est aujourd'hui à l'origine de l'association Amput'Action.",
    photo: '/guests/norman.jpg'
  },
  {
    name: 'Dinara Much',
    handle: 'dinara.mukh',
    role: 'TED Speaker, experte du cycle menstruel',
    bio: 'TED speaker et experte du cycle menstruel et des hormones féminines. Elle aide à mieux comprendre le corps pour adapter sa routine et reprendre le contrôle de son bien-être.',
    photo: '/guests/dinara-much.jpg'
  },
  {
    name: 'Margaret Bruno',
    handle: 'dancing_maggy',
    role: 'Danseuse professionnelle',
    bio: 'Danseuse professionnelle, elle partage au quotidien les coulisses et les exigences de son métier, ainsi que son regard sur la place des femmes dans le milieu de la danse.',
    photo: '/guests/margaret-bruno.jpg'
  }
];
