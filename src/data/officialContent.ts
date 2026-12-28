import type { CMSDatabase, DomainKey } from '../types/cms';

export const HERO_IMAGE = '/src/assets/images/hero_benin_canopy_1798470875744.jpg';
export const OFFICIAL_LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-10_at_12.55.48_420883cb.jpeg';

export interface DomainMeta {
  key: DomainKey;
  index: string;
  image: string;
  title_fr: string;
  title_en: string;
  short_fr: string;
  short_en: string;
  overview_fr: string;
  overview_en: string;
  objectives_fr: string[];
  objectives_en: string[];
  actions_fr: string[];
  actions_en: string[];
}

export const OFFICIAL_DOMAINS: DomainMeta[] = [
  {
    key: 'droits_humains',
    index: '01',
    image: '/src/assets/images/domain_human_rights_1798470874911.jpg',
    title_fr: 'Droits humains et plaidoyer',
    title_en: 'Human Rights & Advocacy',
    short_fr: 'Sensibilisation, défense des droits, dialogue communautaire et engagement institutionnel.',
    short_en: 'Awareness-raising, rights protection, community dialogue and institutional engagement.',
    overview_fr:
      "L'Association Mère Nature agit pour la reconnaissance effective de la dignité humaine et de l'égalité des droits pour les minorités de sexe et de genre, y compris les personnes attachées aux religions traditionnelles et/ou endogènes au Bénin.",
    overview_en:
      'Association Mère Nature works for the effective recognition of human dignity and equal rights for sexual and gender minorities, including individuals rooted in traditional and endogenous religions in Benin.',
    objectives_fr: [
      'Sensibiliser et éduquer sur les réalités et droits des minorités de sexe et de genre.',
      'Lutter contre toutes les formes de discrimination, de violence et d’exclusion.',
      'Favoriser un dialogue constructif avec les acteurs communautaires et institutionnels.',
    ],
    objectives_en: [
      'Raise awareness and educate on the realities and rights of sexual and gender minorities.',
      'Combat all forms of discrimination, violence and exclusion.',
      'Foster constructive dialogue with community and institutional stakeholders.',
    ],
    actions_fr: [
      'Campagnes de sensibilisation et d’information citoyenne',
      'Rencontres de plaidoyer et dialogues communautaires',
      'Veille et orientation respectueuse des personnes confrontées à des discriminations',
    ],
    actions_en: [
      'Awareness and civic education campaigns',
      'Advocacy meetings and community dialogues',
      'Respectful monitoring and referral for individuals facing discrimination',
    ],
  },
  {
    key: 'sante_mentale',
    index: '02',
    image: '/src/assets/images/domain_mental_health_1798470875468.jpg',
    title_fr: 'Santé mentale et bien-être',
    title_en: 'Mental Health & Well-being',
    short_fr: 'Accompagnement psychosocial, activités artistiques et culturelles, espaces sécurisés d’expression et de soutien.',
    short_en: 'Psychosocial support, artistic and cultural activities, and safe spaces for expression and mutual care.',
    overview_fr:
      "Face aux pressions sociales et aux situations d'isolement, Mère Nature place le bien-être psychologique, l'écoute bienveillante et l'expression artistique au cœur de son accompagnement communautaire.",
    overview_en:
      'In response to social pressure and isolation, Mère Nature places psychological well-being, compassionate listening and artistic expression at the heart of its community support.',
    objectives_fr: [
      'Offrir des espaces sûrs d’écoute, de dialogue et d’accompagnement.',
      'Promouvoir le bien-être mental et la résilience communautaire.',
      'Valoriser les expressions artistiques et culturelles comme leviers d’épanouissement.',
    ],
    objectives_en: [
      'Provide safe spaces for listening, dialogue and support.',
      'Promote mental well-being and community resilience.',
      'Value artistic and cultural expression as levers for personal fulfillment.',
    ],
    actions_fr: [
      'Cercles d’écoute confidentiels et accompagnement psychosocial',
      'Ateliers d’expression artistique, culturelle et créative',
      'Séances de sensibilisation au bien-être mental et à la solidarité',
    ],
    actions_en: [
      'Confidential listening circles and psychosocial support',
      'Artistic, cultural and creative expression workshops',
      'Awareness sessions on mental well-being and solidarity',
    ],
  },
  {
    key: 'documentation',
    index: '03',
    image: '/src/assets/images/domain_documentation_1798470875827.jpg',
    title_fr: 'Documentation et recherche communautaire',
    title_en: 'Documentation & Community Research',
    short_fr: 'Collecte de témoignages, archivage, publications et mise en lumière des réalités vécues.',
    short_en: 'Collection of testimonies, archiving, publications and illumination of lived realities.',
    overview_fr:
      "Documenter avec rigueur, éthique et confidentialité permet de préserver la mémoire des communautés, d'éclairer le plaidoyer et de produire des ressources utiles aux partenaires nationaux et internationaux.",
    overview_en:
      'Ethical, rigorous and confidential documentation preserves community memory, informs advocacy and generates valuable resources for national and international partners.',
    objectives_fr: [
      'Documenter et valoriser les expériences communautaires dans le respect strict du consentement.',
      'Archiver les savoirs endogènes et les récits liés aux identités et aux traditions.',
      'Produire des notes et publications institutionnelles fondées sur les faits.',
    ],
    objectives_en: [
      'Document and highlight community experiences with strict respect for consent.',
      'Archive endogenous knowledge and narratives linked to identity and tradition.',
      'Produce evidence-based institutional briefs and publications.',
    ],
    actions_fr: [
      'Collecte éthique et anonymisée de témoignages',
      'Travaux d’archivage et de capitalisation communautaire',
      'Rédaction de rapports et publications accessibles',
    ],
    actions_en: [
      'Ethical and anonymized testimony collection',
      'Archiving and community knowledge capitalization',
      'Drafting of accessible institutional reports and publications',
    ],
  },
  {
    key: 'capacites',
    index: '04',
    image: '/src/assets/images/domain_capacity_building_1798470876001.jpg',
    title_fr: 'Renforcement des capacités et autonomisation',
    title_en: 'Capacity Building & Empowerment',
    short_fr: 'Formations, développement du leadership communautaire, partenariats locaux et internationaux.',
    short_en: 'Training, community leadership development, and local and international partnerships.',
    overview_fr:
      "L'autonomie durable repose sur la transmission de compétences, la structuration du leadership communautaire et la création d'alliances stratégiques fondées sur la confiance et la transparence.",
    overview_en:
      'Lasting empowerment relies on skills development, strengthening community leadership and building strategic alliances grounded in trust and transparency.',
    objectives_fr: [
      'Renforcer les compétences organisationnelles et citoyennes des membres.',
      'Encourager le leadership communautaire inclusif.',
      'Développer des partenariats stratégiques locaux et internationaux.',
    ],
    objectives_en: [
      'Strengthen members’ organizational and civic skills.',
      'Encourage inclusive community leadership.',
      'Develop strategic local and international partnerships.',
    ],
    actions_fr: [
      'Ateliers de formation et séminaires de renforcement des capacités',
      'Accompagnement au leadership et à la gouvernance associative',
      'Coopération et partage d’expériences avec des organisations alliées',
    ],
    actions_en: [
      'Training workshops and capacity-building seminars',
      'Guidance on leadership and associative governance',
      'Cooperation and knowledge exchange with allied organizations',
    ],
  },
  {
    key: 'environnement',
    index: '05',
    image: '/src/assets/images/domain_environment_1798470876000.jpg',
    title_fr: 'Protection de la vie et de l’environnement',
    title_en: 'Protection of Life & Environment',
    short_fr: 'Protection de la vie humaine, préservation de la biodiversité, pratiques écologiques responsables et valorisation des savoirs traditionnels liés à la nature.',
    short_en: 'Protection of human life, biodiversity preservation, responsible ecological practices and traditional ecological knowledge.',
    overview_fr:
      "Fidèle à son nom, Mère Nature lie étroitement la défense de la vie humaine à la préservation de la flore, de la faune et des écosystèmes béninois, en valorisant les savoirs traditionnels respectueux du vivant.",
    overview_en:
      'True to its name, Mère Nature closely links the protection of human life with the preservation of flora, fauna and Beninese ecosystems, honoring traditional knowledge respectful of the living world.',
    objectives_fr: [
      'Promouvoir la protection de la vie humaine et la préservation de la nature végétale et animale.',
      'Encourager des pratiques écologiques responsables au sein des communautés.',
      'Valoriser les savoirs traditionnels et endogènes liés à la nature.',
    ],
    objectives_en: [
      'Promote the protection of human life and preservation of plant and animal life.',
      'Encourage responsible ecological practices within communities.',
      'Honor traditional and endogenous knowledge connected to nature.',
    ],
    actions_fr: [
      'Actions communautaires de sensibilisation environnementale',
      'Initiatives locales en faveur de la biodiversité et des écosystèmes',
      'Dialogue entre savoirs endogènes et pratiques de développement durable',
    ],
    actions_en: [
      'Community environmental awareness initiatives',
      'Local actions supporting biodiversity and ecosystems',
      'Dialogue between endogenous knowledge and sustainable development practices',
    ],
  },
];

export const OFFICIAL_OBJECTIVES_FR = [
  'Sensibiliser et éduquer sur les réalités et droits des minorités de sexe et de genre.',
  'Lutter contre toutes les formes de discrimination, de violence et d’exclusion.',
  'Offrir des espaces sûrs d’écoute, de dialogue et d’accompagnement.',
  'Promouvoir le bien-être mental et l’expression artistique.',
  'Documenter et valoriser les expériences communautaires.',
  'Développer des partenariats stratégiques.',
  'Promouvoir la protection de la vie humaine et la préservation de la nature végétale et animale.',
];

export const OFFICIAL_OBJECTIVES_EN = [
  'Raise awareness and educate on the realities and rights of sexual and gender minorities.',
  'Combat all forms of discrimination, violence and exclusion.',
  'Offer safe spaces for listening, dialogue and accompaniment.',
  'Promote mental well-being and artistic expression.',
  'Document and value community experiences.',
  'Develop strategic partnerships.',
  'Promote the protection of human life and the preservation of plant and animal nature.',
];

export const OFFICIAL_COMMITMENTS_FR = [
  'Promouvoir l’inclusion, l’égalité et les droits humains.',
  'Lutter contre les discriminations, les violences et l’exclusion.',
  'Favoriser l’écoute, le dialogue et l’accompagnement psychosocial.',
  'Valoriser les expressions artistiques, culturelles et les savoirs endogènes.',
  'Contribuer à la protection de la vie, de la faune, de la flore et des écosystèmes.',
];

export const OFFICIAL_COMMITMENTS_EN = [
  'Promote inclusion, equality and human rights.',
  'Fight against discrimination, violence and exclusion.',
  'Foster listening, dialogue and psychosocial support.',
  'Value artistic, cultural expressions and endogenous knowledge.',
  'Contribute to the protection of life, fauna, flora and ecosystems.',
];

/**
 * Strict integrity baseline: ONLY verified official facts supplied by the association.
 * No invented projects, statistics, partners, or fake press releases.
 */
export const INITIAL_OFFICIAL_DB: CMSDatabase = {
  settings: {
    id: 'official',
    organization_name: 'Association Mère Nature',
    tagline_fr: 'Ensemble, construisons une société plus inclusive, solidaire et respectueuse du vivant.',
    tagline_en: 'Together, let us build a more inclusive, supportive society respectful of all living things.',
    description_fr:
      'Mère Nature œuvre pour la promotion des droits humains, la dignité, le bien-être communautaire et la protection de la nature au Bénin.',
    description_en:
      'Mère Nature works to promote human rights, dignity, community well-being and the protection of nature in Benin.',
    country: 'République du Bénin',
    founded_date: '25 septembre 2020',
    legal_status_fr: 'Association dont la procédure d’enregistrement administratif est en préparation.',
    legal_status_en: 'Association whose administrative registration process is currently in preparation.',
    email: 'merenature022@gmail.com',
    phone_primary: '+229 01 96 24 94 56',
    phone_secondary: '+229 01 97 60 40 98',
    whatsapp_number: '2290196249456',
    facebook_handle: '@merenature',
    facebook_url: 'https://www.facebook.com/merenature',
    logo_url: OFFICIAL_LOGO_URL,
    favicon_url: OFFICIAL_LOGO_URL,
    hero_image_url: HERO_IMAGE,
  },
  pages: [
    {
      id: 'page-about',
      page_key: 'a-propos',
      title_fr: 'À propos de l’Association Mère Nature',
      title_en: 'About Association Mère Nature',
      subtitle_fr: 'Une initiative fondée le 25 septembre 2020 en République du Bénin.',
      subtitle_en: 'An initiative founded on September 25, 2020 in the Republic of Benin.',
      body_fr:
        'Fondée le 25 septembre 2020 en République du Bénin, l’Association Mère Nature s’engage en faveur de l’inclusion, de l’égalité, des droits humains, du bien-être communautaire et de la protection de la nature.\n\nElle accompagne les minorités de sexe et de genre, notamment les personnes LGBTQ+ et les personnes attachées aux religions traditionnelles et/ou endogènes, tout en défendant la préservation de la vie humaine, de la flore et de la faune.',
      body_en:
        'Founded on September 25, 2020 in the Republic of Benin, Association Mère Nature is committed to inclusion, equality, human rights, community well-being and environmental protection.\n\nIt supports sexual and gender minorities, particularly LGBTQ+ individuals and people rooted in traditional and/or endogenous religions, while defending the preservation of human life, flora and fauna.',
    },
    {
      id: 'page-mission',
      page_key: 'mission',
      title_fr: 'Notre mission',
      title_en: 'Our Mission',
      subtitle_fr: 'Promotion des droits humains, de la santé, de la dignité et du bien-être mental.',
      subtitle_en: 'Promoting human rights, health, dignity and mental well-being.',
      body_fr:
        'La promotion des droits humains, de la santé, de la dignité et du bien-être mental des minorités de sexe et de genre adeptes de religions traditionnelles et/ou endogènes au Bénin, par des actions de sensibilisation, de plaidoyer, de soutien communautaire et de renforcement des capacités.',
      body_en:
        'Promoting the human rights, health, dignity and mental well-being of sexual and gender minorities practicing traditional and/or endogenous religions in Benin through awareness-raising, advocacy, community support and capacity building.',
    },
    {
      id: 'page-vision',
      page_key: 'vision',
      title_fr: 'Notre vision',
      title_en: 'Our Vision',
      subtitle_fr: 'Dignité, inclusion et respect du vivant.',
      subtitle_en: 'Dignity, inclusion and respect for the living world.',
      body_fr:
        'Construire une société béninoise inclusive, équitable et respectueuse de la diversité, où les minorités de sexe et de genre vivant leur identité au sein des traditions culturelles et religieuses peuvent s’épanouir librement, dignement et sans discrimination.\n\nNous portons également l’ambition d’une société où la protection de la vie humaine et de l’environnement constitue un pilier du développement durable et communautaire.',
      body_en:
        'To build an inclusive, equitable Beninese society respectful of diversity, where sexual and gender minorities living their identity within cultural and religious traditions can flourish freely, with dignity and without discrimination.\n\nWe also envision a society where the protection of human life and the environment stands as a pillar of sustainable and community development.',
    },
  ],
  team: [
    {
      id: 'member-1',
      full_name: 'AKPLONGBE Adébola Codjo',
      role_fr: 'Présidente',
      role_en: 'President',
      category: 'direction',
      bio_fr: '',
      bio_en: '',
      photo_url: '',
      consent_verified: true,
      display_order: 1,
      is_published: true,
      created_at: '2020-09-25T00:00:00Z',
    },
    {
      id: 'member-2',
      full_name: 'HOUNKPATIN Alain',
      role_fr: 'Secrétaire Général',
      role_en: 'Secretary General',
      category: 'bureau',
      bio_fr: '',
      bio_en: '',
      photo_url: '',
      consent_verified: true,
      display_order: 2,
      is_published: true,
      created_at: '2020-09-25T00:00:00Z',
    },
    {
      id: 'member-3',
      full_name: 'KOUASSI AKLOMGBE Ablavi Armandine',
      role_fr: 'Trésorière',
      role_en: 'Treasurer',
      category: 'bureau',
      bio_fr: '',
      bio_en: '',
      photo_url: '',
      consent_verified: true,
      display_order: 3,
      is_published: true,
      created_at: '2020-09-25T00:00:00Z',
    },
    {
      id: 'member-4',
      full_name: 'ZANNOU Sigilbert',
      role_fr: 'Suivi évaluation',
      role_en: 'Monitoring & Evaluation',
      category: 'bureau',
      bio_fr: '',
      bio_en: '',
      photo_url: '',
      consent_verified: true,
      display_order: 4,
      is_published: true,
      created_at: '2020-09-25T00:00:00Z',
    },
  ],
  activities: [],
  projects: [],
  news: [],
  partners: [],
  albums: [
    {
      id: 'album-domaines',
      slug: 'illustrations-institutionnelles',
      title_fr: 'Repères visuels & thématiques',
      title_en: 'Visual & Thematic References',
      description_fr:
        'Photographies d’illustration éditoriale reflétant les cinq axes stratégiques de l’Association Mère Nature. Remplaçables par les photographies officielles autorisées depuis l’administration.',
      description_en:
        'Editorial illustrations reflecting the five strategic pillars of Association Mère Nature. Replaceable with authorized official photographs via the admin panel.',
      cover_image_url: HERO_IMAGE,
      display_order: 1,
      is_published: true,
      created_at: '2026-01-01T00:00:00Z',
    },
  ],
  galleryImages: [
    {
      id: 'gal-1',
      album_id: 'album-domaines',
      title_fr: 'Forêt & patrimoine naturel du Bénin',
      title_en: 'Forest & Natural Heritage of Benin',
      caption_fr: 'Illustration éditoriale — Préservation du vivant et des savoirs liés à la nature.',
      caption_en: 'Editorial illustration — Preserving living ecosystems and nature-rooted knowledge.',
      image_url: HERO_IMAGE,
      consent_verified: true,
      is_published: true,
      display_order: 1,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'gal-2',
      album_id: 'album-domaines',
      title_fr: 'Espace de dialogue communautaire',
      title_en: 'Community Dialogue Space',
      caption_fr: 'Axe 01 — Droits humains, écoute et plaidoyer communautaire.',
      caption_en: 'Pillar 01 — Human rights, listening and community advocacy.',
      image_url: '/src/assets/images/domain_human_rights_1798470874911.jpg',
      consent_verified: true,
      is_published: true,
      display_order: 2,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'gal-3',
      album_id: 'album-domaines',
      title_fr: 'Bien-être et expression artistique',
      title_en: 'Well-being & Artistic Expression',
      caption_fr: 'Axe 02 — Accompagnement psychosocial et activités créatives.',
      caption_en: 'Pillar 02 — Psychosocial support and creative activities.',
      image_url: '/src/assets/images/domain_mental_health_1798470875468.jpg',
      consent_verified: true,
      is_published: true,
      display_order: 3,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'gal-4',
      album_id: 'album-domaines',
      title_fr: 'Documentation et archives communautaires',
      title_en: 'Documentation & Community Archives',
      caption_fr: 'Axe 03 — Collecte éthique, recherche et capitalisation.',
      caption_en: 'Pillar 03 — Ethical collection, research and capitalization.',
      image_url: '/src/assets/images/domain_documentation_1798470875827.jpg',
      consent_verified: true,
      is_published: true,
      display_order: 4,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'gal-5',
      album_id: 'album-domaines',
      title_fr: 'Atelier de renforcement des capacités',
      title_en: 'Capacity-Building Workshop',
      caption_fr: 'Axe 04 — Formation et développement du leadership.',
      caption_en: 'Pillar 04 — Training and leadership development.',
      image_url: '/src/assets/images/domain_capacity_building_1798470876001.jpg',
      consent_verified: true,
      is_published: true,
      display_order: 5,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'gal-6',
      album_id: 'album-domaines',
      title_fr: 'Restauration des mangroves et biodiversité',
      title_en: 'Mangrove Restoration & Biodiversity',
      caption_fr: 'Axe 05 — Protection de la vie, de la faune et de la flore.',
      caption_en: 'Pillar 05 — Protection of life, fauna and flora.',
      image_url: '/src/assets/images/domain_environment_1798470876000.jpg',
      consent_verified: true,
      is_published: true,
      display_order: 6,
      created_at: '2026-01-01T00:00:00Z',
    },
  ],
  messages: [],
  partnershipRequests: [],
};

export const ACTIVITY_CATEGORY_LABELS: Record<string, { fr: string; en: string }> = {
  activite_communautaire: { fr: 'Activité communautaire', en: 'Community activity' },
  conference: { fr: 'Conférence', en: 'Conference' },
  atelier: { fr: 'Atelier', en: 'Workshop' },
  formation: { fr: 'Formation', en: 'Training' },
  sensibilisation: { fr: 'Campagne de sensibilisation', en: 'Awareness campaign' },
  rencontre_institutionnelle: { fr: 'Rencontre institutionnelle', en: 'Institutional meeting' },
  seminaire: { fr: 'Séminaire', en: 'Seminar' },
  action_environnementale: { fr: 'Action environnementale', en: 'Environmental action' },
  evenement: { fr: 'Événement', en: 'Event' },
  mission: { fr: 'Mission', en: 'Mission' },
  autre: { fr: 'Autre initiative', en: 'Other initiative' },
};

export const NEWS_CATEGORY_LABELS: Record<string, { fr: string; en: string }> = {
  communique: { fr: 'Communiqué officiel', en: 'Official release' },
  annonce: { fr: 'Annonce', en: 'Announcement' },
  declaration: { fr: 'Déclaration', en: 'Statement' },
  rapport: { fr: 'Rapport public', en: 'Public report' },
  publication: { fr: 'Publication institutionnelle', en: 'Institutional publication' },
  information: { fr: 'Information importante', en: 'Important notice' },
  article: { fr: 'Article & nouvelle', en: 'Article & news' },
};

export const PROJECT_STATE_LABELS: Record<string, { fr: string; en: string }> = {
  en_cours: { fr: 'Projets en cours', en: 'Ongoing projects' },
  realise: { fr: 'Projets réalisés', en: 'Completed projects' },
  a_venir: { fr: 'Projets à venir', en: 'Upcoming projects' },
};

export const PARTNER_TYPE_LABELS: Record<string, { fr: string; en: string }> = {
  institutionnel: { fr: 'Partenariat institutionnel', en: 'Institutional partnership' },
  international: { fr: 'Coopération internationale', en: 'International cooperation' },
  financier: { fr: 'Financement de projets', en: 'Project funding' },
  technique: { fr: 'Appui technique', en: 'Technical support' },
  associatif: { fr: 'Partenariat associatif', en: 'Associative partnership' },
  environnemental: { fr: 'Collaboration environnementale', en: 'Environmental collaboration' },
};
