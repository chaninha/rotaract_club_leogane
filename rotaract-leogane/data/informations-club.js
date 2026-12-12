/* DONNÉES : informations du club. Modifiez uniquement les valeurs (guillemets doubles, virgules, null si inconnu). */
window.DATA = window.DATA || {};
DATA['informations-club'] = {
  nom: 'Rotaract Club de Léogâne',
  slogan: 'Jeunes leaders en action',
  promesse: 'Un impact réel, au-delà des mots',
  fondation: '2015-11-15T00:00:00',
  district: 'District 7020',
  siteDistrict: 'https://rotaract7020.org/',

  /* Liens affichés dans la section « Thème de l'année » */
  liensTheme: {
    rotary: 'https://www.rotary.org/',
    district: 'https://rotaract7020.org/',
  },

  /* THÈMES PAR ANNÉE ROTARIENNE (1er juillet -> 30 juin).
     Le site choisit tout seul l'année en cours.
     Chaque 1er juillet, ajoutez une ligne pour la nouvelle année, par exemple "2027-2028".
     Sans entrée, le site affiche « Thème à annoncer » avec les liens vers rotary.org. */
  themes: {
    '2026-2027': {
      titre: 'ROOTED IN L.O.V.E.',
      lettres: [
        ['L', 'Leadership'],
        ['O', 'Opportunities'],
        ['V', 'Vibe'],
        ['E', 'Excellence'],
      ],
    },
  },

  heroImage: null,
  contact: {
    tel: '+50948541693',
    telAffiche: '+509 48 54 1693',
    email: 'clubrotaractleogane@gmail.com',
    adresse: "Hôtel Arawak, 801, rue de l'Hôpital, centre-ville, Léogâne, Haïti",
  },
  lieu: {
    nom: 'Hôtel Arawak',
    adresse: "801, rue de l'Hôpital, centre-ville, Léogâne, Haïti",
    requeteCarte: 'Hôtel Arawak Léogâne Haïti',
    frequence: 'Premier et troisième samedi du mois',
    heure: "16h",
    infos: null,
  },
  formEndpoint: '',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/share/1Mhq8BXf11/?mibextid=wwXIfr'},
    { nom: 'Instagram', url: 'https://www.instagram.com/rotaractleogane?dmpr=bW05NjQyanRsbnVp&utm_source=qr' },
    { nom: 'TikTok', url: 'https://www.tiktok.com/@club.rotaract.leo?_r=1&_t=ZS-9C2qNoHZGDe' },

  ],
  mentionsLegales: { editeur: 'Rotaract Club de Léogâne', responsable: 'Chaninha Emma Pierre', hebergeur: null },
};
