import { documents, enquetes } from './enquetes'
export const chapters = [
  [
    'histoire',
    'Histoire',
    'Qui a fondé le Front national en 1972 ?',
    'Du projet d’Ordre nouveau au changement de nom, suivre ce que le parti conserve et ce qu’il abandonne.',
  ],
  [
    'programme',
    'Programme',
    'Qui aurait droit aux allocations familiales ?',
    'Lire les conditions une à une. Nationalité, durée de travail et durée de résidence ne désignent pas les mêmes personnes.',
  ],
  [
    'votes',
    'Votes',
    'Comment les députés RN ont-ils voté ?',
    'Deux scrutins sur l’immigration. Les résultats portent sur le texte indiqué, à l’étape indiquée.',
  ],
  [
    'elus',
    'Élus',
    'Que s’est-il passé à l’Assemblée le 4 novembre 2022 ?',
    'Élus, candidats et cadres du FN et du RN ou de listes alliées. Chaque fiche précise leur rôle et les suites connues. Les fonctions indiquées sont celles de la période étudiée.',
  ],
  [
    'racisme-antisemitisme',
    'Racisme et antisémitisme',
    'Que révèlent les enquêtes sur les groupes Facebook ?',
    'Distinguer ce que rapportent les témoins, ce que sanctionne une assemblée et ce que retient un tribunal.',
  ],
]
const monde = 'https://www.lemonde.fr/'
const an = 'https://www.assemblee-nationale.fr/dyn/'
const seance = an + '16/comptes-rendus/seance/session-ordinaire-de-2022-2023/seance-du-'
export const sources = {
  ...documents,
  archives: [
    'Le Monde',
    '28 février 1973 · Archives',
    monde +
      'archives/article/1973/02/28/vii-une-nouvelle-tentative-de-regroupement-de-l-extreme-droite_2570093_1819218.html',
  ],
  ordre: [
    'Le Monde',
    '5 octobre 2022 · Ordre nouveau',
    monde +
      'politique/article/2022/10/05/en-1972-ordre-nouveau-pose-les-fondations-ideologiques-du-front-national_6144564_823448.html',
  ],
  preference: [
    'Le Monde · Tribune',
    '21 juin 2024 · Préférence nationale',
    monde +
      'idees/article/2024/06/21/la-preference-nationale-pronee-par-le-rn-une-posture-anticonstitutionnelle_6242155_3232.html',
  ],
  parisien: [
    'Le Parisien',
    '4 octobre 2013 · Propos rapportés de janvier 2011',
    'https://www.leparisien.fr/archives/marine-le-pen-a-mal-a-son-extreme-droite-04-10-2013-3194823.php',
  ],
  lille: [
    'Rassemblement national',
    '11 mars 2018 · Discours de Marine Le Pen au congrès de Lille',
    'https://rassemblementnational.fr/discours/discours-de-marine-le-pen-au-congres-du-front-national-a-lille',
  ],
  nom: [
    'Le Monde',
    '1ᵉʳ juin 2018 · Le nouveau nom du FN',
    monde +
      'politique/article/2018/06/01/marine-le-pen-annonce-que-le-front-national-devient-rassemblement-national_5308450_823448.html',
  ],
  doctrine: [
    'Le Monde · Entretien',
    '1ᵉʳ juin 2018 · La doctrine du parti',
    monde +
      'politique/article/2018/06/01/changement-de-nom-du-fn-on-est-loin-d-une-revolution-doctrinale_5308456_823448.html',
  ],
  honneur: [
    'Le Monde',
    '11 mars 2018 · Présidence d’honneur',
    monde +
      'politique/article/2018/03/11/marine-le-pen-reelue-presidente-du-front-national-jean-marie-le-pen-dechu-de-sa-presidence-d-honneur_5269102_823448.html',
  ],
  cour: [
    'Cour de cassation',
    '27 mars 2018 · Pourvoi 17-82.637',
    'https://www.legifrance.gouv.fr/juri/id/JURITEXT000036780035',
  ],
  identite: [
    'Le Parisien',
    '27 mars 2018 · Jean-Marie Le Pen',
    'https://www.leparisien.fr/politique/chambres-a-gaz-qualifiees-de-detail-jean-marie-le-pen-definitivement-condamne-27-03-2018-7631748.php',
  ],
  seance: [
    'Assemblée nationale',
    '3 novembre 2022 · Questions au gouvernement',
    seance + 'jeudi-03-novembre-2022',
  ],
  sanction: ['Assemblée nationale', '4 novembre 2022 · Censure', seance + 'vendredi-04-novembre-2022'],
  reponse: [
    'Le Monde',
    '4 novembre 2022 · Versions des députés',
    monde +
      'politique/article/2022/11/04/propos-a-teneur-raciste-a-l-assemblee-la-strategie-de-dediabolisation-du-rn-mise-a-mal_6148455_823448.html',
  ],
  vote: [
    'Assemblée nationale',
    '19 décembre 2023 · Scrutin 3213',
    'https://questions.assemblee-nationale.fr/dyn/16/scrutins/3213',
  ],
  suite: [
    'Ministère de la Justice',
    'Rapport 2024 · Mineurs non accompagnés, p. 31',
    'https://www.vie-publique.fr/files/rapport/pdf/300564_0.pdf#page=31',
  ],
  ce: [
    'Conseil d’État',
    '11 mars 2024 · Décision 488378, § 5',
    'https://conseil-etat.fr/fr/arianeweb/CE/decision/2024-03-11/488378',
  ],
  rn: [
    'Rassemblement national',
    'Juin 2024 · Programme législatif, PDF p. 6',
    'https://rassemblementnational.fr/documents/202406-programme.pdf?first_article=legislatives-2024-ecologie#page=6',
  ],
  droit: [
    'Code de la sécurité sociale',
    'Articles L. 512-1 et L. 512-2',
    'https://www.legifrance.gouv.fr/affichCode.do?cidTexte=LEGITEXT000006073189&idSectionTA=LEGISCTA000006156161',
  ],
  grenon: [
    'Le Monde',
    '18 avril 2025 · Audience de Sens',
    monde +
      'societe/article/2025/04/18/contre-un-depute-desormais-exclu-du-rn-une-amende-de-1-500-euros-requise-pour-ses-propos-sur-les-binationaux_6597351_3224.html',
  ],
  appel: [
    'PoliTrust · Suivi judiciaire',
    '16 avril 2026 · Arrêt d’appel rapporté',
    'https://www.politrust.fr/affaires/propos-racistes-tenus-en-juin-2024-et-condamnation-pour-discours-discriminatoire-d44e0b30',
  ],
  accord: ['Assemblée nationale', '30 octobre 2025 · Scrutin 3260', an + '17/scrutins/3260'],
  apl: [
    'Assemblée nationale',
    '19 octobre 2026 · Amendement II-528, p. 1–2',
    an + '17/amendements/3210C/AN/528.pdf#page=2',
  ],
}
export type Ref = keyof typeof sources
export interface Fact {
  id: string
  date: string
  sections: number[]
  title: string
  emphasis: string
  refs: Ref[]
  blocks: [string, string][]
  person?: string
  theme?: string
  topics?: string[]
  vote?: string[]
}
export const heritage = {
  first: 'Moi, j’assume tout l’héritage du Front national.',
  last: 'Son histoire, c’est un tout, alors je prends tout !',
  lille:
    'Ce nom « Front National » est porteur d’une histoire épique et glorieuse que personne ne doit renier',
}
export const facts: Fact[] = [
  ...enquetes,
  {
    id: 'fondation',
    date: '5 octobre 1972',
    sections: [0],
    title: 'Le Front national',
    emphasis: 'et Ordre nouveau',
    refs: ['archives', 'ordre'],
    blocks: [
      [
        'Un projet électoral',
        'En 1972, le mouvement nationaliste Ordre nouveau cherche à rassembler plusieurs courants de l’extrême droite pour les législatives de 1973. Le Front national naît le 5 octobre. Jean-Marie Le Pen en prend la présidence.',
      ],
      [
        'Deux regards sur la fondation',
        'En février 1973, Le Monde décrit déjà cette tentative de regroupement. Cinquante ans plus tard, une enquête du même journal revient sur le rôle d’Ordre nouveau dans la préparation du projet.',
      ],
      [
        'La question de la filiation',
        'Cette histoire situe la famille politique d’origine. Pour savoir ce qui en subsiste, il faut aussi comparer les choix du parti au fil du temps.',
      ],
    ],
  },
  {
    id: 'preference',
    date: '1985',
    sections: [0, 1],
    title: 'Des « Français d’abord »',
    emphasis: 'à la priorité nationale',
    refs: ['preference', 'rn', 'apl'],
    blocks: [
      [
        'Une formule de campagne devenue titre',
        'Jean-Marie Le Pen publie Les Français d’abord en 1985. La formule place la nationalité au premier rang pour décider à qui donner la priorité.',
      ],
      [
        'Comment comparer les textes',
        'En 2024, le programme du RN donne à cette idée un contenu précis en proposant de réserver les allocations familiales aux Français. En 2026, ses députés invoquent encore la priorité nationale à propos du logement étudiant.',
      ],
      [
        'Une différence de taille',
        'Dans le second cas, une résidence régulière suffisamment longue serait aussi acceptée. Une condition supplémentaire et une exclusion complète ont des effets différents.',
      ],
    ],
  },
  {
    id: 'heritage',
    date: 'Janvier 2011 — mars 2018',
    sections: [0, 3],
    person: 'Marine Le Pen · Présidente du FN',
    title: 'Marine Le Pen et l’héritage',
    emphasis: 'du Front national',
    refs: ['parisien', 'lille', 'nom', 'honneur'],
    blocks: [
      [
        'Janvier 2011 · La succession à la tête du FN',
        `« ${heritage.first} ${heritage.last} » Le Parisien cite ces mots dans un article du 4 octobre 2013 et les situe au moment où Marine Le Pen prend la présidence du FN. Nous n’avons pas retrouvé l’enregistrement original qui permettrait de préciser le jour et les circonstances de cette déclaration.`,
      ],
      [
        '11 mars 2018 · Le choix du nom',
        `« ${heritage.lille} […] » Au congrès de Lille, Marine Le Pen poursuit la même phrase en expliquant que le nom du FN constitue pour beaucoup de Français un « frein psychologique » à l’adhésion ou au vote. Elle souhaite garder la flamme du parti et soumettre le nouveau nom aux adhérents. Le texte de ce discours est publié par le RN.`,
      ],
      [
        '1ᵉʳ juin 2018 · Le résultat du vote',
        'Marine Le Pen annonce que le Front national devient le Rassemblement national. Les deux déclarations sur l’héritage précèdent cette annonce. Elles éclairent la façon dont elle présente l’histoire du parti, sans établir qu’elle approuve chacun des propos de son père. Le parti l’avait exclu en 2015.',
      ],
    ],
  },
  {
    id: 'chambres-a-gaz',
    date: '27 mars 2018',
    sections: [4, 3, 0],
    person: 'Jean-Marie Le Pen · Fondateur du FN',
    theme: 'Antisémitisme et négationnisme',
    title: 'Les chambres à gaz',
    emphasis: 'qualifiées de « détail »',
    refs: ['cour', 'identite', 'honneur'],
    blocks: [
      [
        'Les propos en cause',
        'En 2015, Jean-Marie Le Pen réitère sa présentation des chambres à gaz comme un « détail » de l’histoire de la guerre. La défense soutient notamment qu’il n’a pas nié leur existence.',
      ],
      [
        'La décision définitive',
        'La chambre criminelle rejette son pourvoi. Elle retient que la minimisation outrancière du rôle des chambres à gaz dans l’extermination peut constituer une contestation de crime contre l’humanité. L’amende de 30 000 euros est confirmée.',
      ],
      [
        'Qui a été condamné ?',
        'La condamnation vise Jean-Marie Le Pen personnellement. Le FN l’a exclu en 2015 et a supprimé sa présidence d’honneur en mars 2018. La qualification pénale précise importe pour comprendre ce que la justice a tranché.',
      ],
    ],
  },
  {
    id: 'changement-de-nom',
    date: '1ᵉʳ juin 2018',
    sections: [0],
    title: 'Le Front national devient',
    emphasis: 'Rassemblement national',
    refs: ['nom', 'lille', 'honneur', 'doctrine'],
    blocks: [
      [
        'Un changement voté',
        'Marine Le Pen annonce le résultat de la consultation des adhérents. Le Front national adopte le nom de Rassemblement national.',
      ],
      [
        'Une rupture avec le fondateur',
        'Le parti a déjà exclu Jean-Marie Le Pen en 2015. En mars 2018, ses nouveaux statuts suppriment la fonction de président d’honneur.',
      ],
      [
        'Comment mesurer la suite ?',
        'Le changement de dirigeants et de nom est documenté. Pour mesurer une rupture doctrinale, on peut chercher les critères d’attribution des prestations dans les programmes postérieurs à 2018.',
      ],
    ],
  },
  {
    id: 'fournas',
    date: '4 novembre 2022',
    sections: [3, 4],
    person: 'Grégoire de Fournas · Député RN de la Gironde',
    theme: 'Racisme et débat parlementaire',
    title: 'Une interpellation',
    emphasis: 'dans l’hémicycle',
    refs: ['sanction', 'seance', 'reponse'],
    blocks: [
      [
        'La phrase consignée',
        'Le 3 novembre, Carlos Martens Bilongo évoque les 234 rescapés à bord de l’Ocean Viking. Le compte rendu attribue à Grégoire de Fournas l’interruption « Qu’il retourne en Afrique ! »',
      ],
      [
        'La cible de la phrase est contestée',
        'Grégoire de Fournas dit avoir parlé du bateau. Carlos Martens Bilongo dénonce le racisme des propos et conteste aussi qu’ils puissent être acceptables s’ils visent les personnes secourues.',
      ],
      [
        'Le motif de la sanction',
        'Le lendemain, l’Assemblée prononce une censure avec exclusion temporaire pour trouble à l’ordre des débats. Le compte rendu indique que des députés RN se lèvent contre la sanction. Ce vote disciplinaire ne tranche pas pénalement la question du racisme.',
      ],
    ],
  },
  {
    id: 'immigration',
    date: '19 décembre 2023',
    sections: [2],
    vote: ['3213', '88', '349', '186'],
    title: 'Loi immigration',
    emphasis: '88 voix RN pour',
    refs: ['vote', 'suite'],
    blocks: [
      [
        'Le texte du scrutin',
        'Les députés se prononcent sur l’ensemble du compromis élaboré en commission mixte paritaire. Le groupe RN apporte 88 voix à son adoption.',
      ],
      [
        'Une majorité plus large',
        'Le texte obtient 349 voix pour et 186 contre. Parmi les soutiens figurent aussi 62 députés du groupe Les Républicains. Un vote commun ne suffit pas à classer un parti.',
      ],
      [
        'Après le vote',
        'Le Conseil constitutionnel censure ensuite plusieurs dispositions pour des raisons de procédure. Le scrutin renseigne sur le texte soutenu ce soir-là. Pour connaître les règles entrées en vigueur, il faut consulter la loi promulguée.',
      ],
    ],
  },
  {
    id: 'classement',
    date: '11 mars 2024',
    sections: [0],
    title: 'Le classement du RN',
    emphasis: 'au Conseil d’État',
    refs: ['ce'],
    blocks: [
      [
        'La demande du parti',
        'Le RN demande l’annulation de la partie de la circulaire électorale qui le rattache au bloc « extrême droite » pour les sénatoriales de 2023. Il conteste ce choix du ministère de l’Intérieur.',
      ],
      [
        'Le point 5',
        'Le Conseil d’État écarte les arguments relatifs à la sincérité du scrutin et à une erreur manifeste d’appréciation. Il rejette la requête du RN.',
      ],
      [
        'La portée de la décision',
        'Le juge contrôle ici une grille de présentation des résultats électoraux. Il n’établit aucune définition générale de l’extrême droite. La discussion sur les idées du parti reste à mener.',
      ],
    ],
  },
  {
    id: 'allocations',
    date: 'Juin 2024',
    sections: [1],
    title: 'Les allocations familiales',
    emphasis: 'réservées aux Français ?',
    refs: ['rn', 'droit'],
    blocks: [
      [
        'Le programme législatif',
        'Le RN propose de « réserver les allocations familiales aux Français ». Le document envisage un référendum constitutionnel si nécessaire.',
      ],
      [
        'Qui serait concerné ?',
        'Les articles L. 512-1 et L. 512-2 du Code de la sécurité sociale ouvrent sous conditions les prestations familiales à des personnes étrangères. La régularité du séjour compte notamment pour les ressortissants de pays tiers.',
      ],
      [
        'Notre analyse',
        'Prenons deux familles remplissant les autres conditions, l’une avec deux parents français, l’autre avec deux parents étrangers en situation régulière. La proposition introduirait entre elles une différence fondée sur la nationalité des parents. Nous la jugeons injuste au regard des besoins égaux des enfants. Le programme ne détaille pas le cas des familles mixtes.',
      ],
    ],
  },
  {
    id: 'rsa',
    date: 'Juin 2024',
    sections: [1],
    title: 'Cinq ans de travail',
    emphasis: 'pour accéder au RSA',
    refs: ['rn'],
    blocks: [
      [
        'Une condition distincte',
        'Dans le passage sur l’immigration, le programme du RN propose de conditionner l’accès aux prestations non contributives, dont le RSA, à cinq années de travail en France.',
      ],
      [
        'Travail et résidence',
        'Résider cinq ans et travailler cinq ans sont deux choses différentes. Des périodes consacrées aux études ou à un proche peuvent compter dans la première durée sans être des années d’emploi.',
      ],
      [
        'Ce qui manque',
        'Le passage ne précise ni la totalité des situations visées, ni les périodes assimilées à du travail, ni les dérogations. Il ne suffit donc pas pour chiffrer les personnes qui perdraient un droit.',
      ],
    ],
  },
  {
    id: 'accord',
    date: '30 octobre 2025',
    sections: [2],
    vote: ['3260', '122', '185', '184'],
    title: 'L’accord franco-algérien',
    emphasis: 'à une voix près',
    refs: ['accord'],
    blocks: [
      [
        'Le texte',
        'Une proposition de résolution demande la dénonciation des accords franco-algériens du 27 décembre 1968. Elle est présentée sur le fondement de l’article 34-1 de la Constitution.',
      ],
      [
        'Le résultat',
        '122 députés RN votent pour. L’Assemblée adopte la résolution par 185 voix contre 184. Les suffrages du groupe représentent près des deux tiers des voix favorables.',
      ],
      [
        'La limite du vote',
        'La résolution exprime une position de l’Assemblée. Son adoption ne met pas par elle-même fin à l’accord international.',
      ],
    ],
  },
  {
    id: 'grenon',
    date: '16 avril 2026',
    sections: [3, 4],
    theme: 'Racisme et origine',
    person: 'Daniel Grenon · Député de l’Yonne, élu sous l’étiquette RN en 2024',
    title: 'Les propos de Daniel Grenon',
    emphasis: 'sur les binationaux',
    refs: ['grenon', 'appel', 'binationaux'],
    blocks: [
      [
        'En campagne dans l’Yonne',
        'Pendant les législatives de 2024, Daniel Grenon met en cause la place de binationaux d’origine maghrébine dans les hautes fonctions. À l’audience, il conteste avoir voulu viser uniquement les Franco-Maghrébins. Le Monde rapporte son exclusion du RN.',
      ],
      [
        'Deux qualifications différentes',
        'Selon le suivi de PoliTrust, la cour d’appel prononce la relaxe pour provocation à la discrimination et retient l’injure à caractère discriminatoire. Elle ramène l’amende à 1 000 euros avec sursis.',
      ],
      [
        'État de la vérification',
        'Nous disposons du compte rendu de presse et d’une synthèse judiciaire secondaire. Faute de disposer du texte intégral de l’arrêt et de connaître les suites éventuelles en cassation, nous ne présentons pas cette décision comme définitive.',
      ],
    ],
  },
  {
    id: 'logement',
    date: '19 octobre 2026',
    sections: [1],
    title: 'La « priorité nationale »',
    emphasis: 'dans les aides au logement',
    refs: ['apl'],
    blocks: [
      [
        'Le texte proposé',
        '« Supprimer cet article. » L’article 78 du projet de loi de finances pour 2027 visait à restreindre l’accès aux aides au logement de certains étudiants selon les revenus familiaux.',
      ],
      [
        'La position défendue dans les motifs',
        'Jean-Philippe Tanguy et les membres du groupe RN critiquent le seuil de revenus choisi. Ils suggèrent de réserver les aides aux étudiants français ou justifiant d’une durée minimale de résidence régulière en France. Ils ne précisent pas cette durée.',
      ],
      [
        'Ce que l’on peut en conclure',
        'Les auteurs revendiquent la priorité nationale. Dans leur alternative, seuls les étudiants étrangers auraient à justifier de cette durée de résidence. L’adoption de cet amendement seul n’aurait pas instauré cette différence de traitement.',
      ],
    ],
  },
]
// One story can belong to several subjects. These are navigation labels, not legal findings.
export const subjects: Record<string, string[]> = {
  Chiffres: ['cadres-rn', 'instances-rn', 'facebook-rn', 'legislatives-2024', 'municipales-2026'],
  Racisme: [
    'cadres-rn',
    'instances-rn',
    'facebook-rn',
    'direction-2027',
    'barjols',
    'france-avec-bardella',
    'administrateurs-facebook',
    'resistance-patriote',
    'sanchez',
    'lioret',
    'parmentier',
    'legislatives-2024',
    'municipales-2026',
    'macullo',
    'pugnac',
    'chudeau',
    'odoul',
    'jacobelli',
    'musulmans',
    'grenon',
    'fournas',
  ],
  Facebook: [
    'barjols',
    'facebook-rn',
    'direction-2027',
    'france-avec-bardella',
    'administrateurs-facebook',
    'resistance-patriote',
    'sanchez',
    'lioret',
    'pugnac',
    'bardella-messenger',
  ],
  Antisémitisme: [
    'barjols',
    'bardella-messenger',
    'chambres-a-gaz',
    'jalkh',
    'gollnisch',
    'gnaedig',
    'parmentier',
    'france-avec-bardella',
    'resistance-patriote',
    'daoudi',
    'macullo',
    'perpignan',
    'cadres-rn',
  ],
  Justice: [
    'barjols',
    'grenon',
    'jacobelli',
    'chambres-a-gaz',
    'sanchez',
    'gollnisch',
    'jalkh',
    'musulmans',
    'bardella-messenger',
    'direction-2027',
    'france-avec-bardella',
    'administrateurs-facebook',
  ],
  Candidatures: [
    'legislatives-2024',
    'municipales-2026',
    'macullo',
    'gnaedig',
    'pugnac',
    'daoudi',
    'chudeau',
    'grenon',
  ],
}
for (const f of facts) f.topics = Object.keys(subjects).filter((topic) => subjects[topic].includes(f.id))
export const link = (f: Fact) => '/faits/' + f.id + '/'
export const title = (f: Fact) => f.title + ' ' + f.emphasis
