import { citations, extraits } from './citations'
import { bibliotheque, lectures } from './lectures'
import { pieces, mesures, parcours } from './parcours'
import { votes, voteSources, type Ballot } from './votes'
import { documents, enquetes } from './enquetes'
export const chapters = [
  [
    'histoire',
    'Histoire',
    'Ordre nouveau, les fondateurs et le changement de nom',
    'Du projet d’Ordre nouveau au changement de nom, suivre ce que le parti conserve et ce qu’il abandonne.',
  ],
  [
    'programme',
    'Programme',
    'Emploi, logement, famille, nationalité et asile',
    'Emploi, logement, famille, asile et nationalité. Onze fiches comparent les propositions du FN et du RN, les textes déposés par Marine Le Pen et les droits en jeu.',
  ],
  [
    'votes',
    'Votes',
    '21 scrutins, les résultats par groupe et les votes de Marine Le Pen',
    '21 scrutins à l’Assemblée nationale, de 2023 à 2026. Quand le RN vote-t-il seul ? Quand la droite ou le centre le rejoignent-ils ?',
  ],
  [
    'elus',
    'Élus',
    'Les personnes, leurs déclarations et les réactions du parti',
    'Élus, candidats et cadres du FN et du RN ou de listes alliées. Chaque fiche précise leur rôle et les suites connues. Les fonctions indiquées sont celles de la période étudiée.',
  ],
  [
    'racisme-antisemitisme',
    'Racisme et antisémitisme',
    'Enquêtes collectives, groupes Facebook et décisions de justice',
    'Distinguer ce que rapportent les témoins, ce que sanctionne une assemblée et ce que retient un tribunal.',
  ],
  [
    'lectures',
    'Lectures',
    'Extrême droite, fascisme et exercice du pouvoir',
    'Six textes pour distinguer l’extrême droite du fascisme et comprendre comment une démocratie peut perdre ses protections. Chaque lecture revient à une décision, un discours ou un vote.',
  ],
]
const monde = 'https://www.lemonde.fr/'
const an = 'https://www.assemblee-nationale.fr/dyn/'
const seance = an + '16/comptes-rendus/seance/session-ordinaire-de-2022-2023/seance-du-'
export const sources = {
  ...extraits,
  ...bibliotheque,
  ...pieces,
  ...documents,
  ...voteSources,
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
  openingSource?: Ref
  blocks: [string, string][]
  person?: string
  theme?: string
  topics?: string[]
  vote?: [Ballot, string][]
}
export const heritage = {
  first: 'Moi, j’assume tout l’héritage du Front national.',
  last: 'Son histoire, c’est un tout, alors je prends tout !',
  lille:
    'Ce nom « Front National » est porteur d’une histoire épique et glorieuse que personne ne doit renier',
}
export const facts: Fact[] = [
  ...lectures,
  ...enquetes,
  {
    id: 'fondation',
    date: '5 octobre 1972',
    sections: [0],
    title: 'Ordre nouveau lance le projet',
    emphasis: 'qui donnera naissance au Front national',
    refs: ['archives', 'ordre'],
    blocks: [
      [
        'Les origines du FN',
        'En 1972, Ordre nouveau veut réunir les courants de l’extrême droite pour les législatives de 1973. Le 5 octobre, le Front national voit le jour avec Jean-Marie Le Pen à sa tête.',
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
  ...parcours,
  ...mesures,
  {
    id: 'preference',
    theme: 'Droits sociaux',
    date: '1985',
    sections: [0, 1],
    title: 'Du FN au RN, la nationalité reste',
    emphasis: 'un critère d’accès aux aides sociales',
    refs: ['preference', 'rn', 'apl', 'constitutionRN', 'marseille1991'],
    blocks: [
      [
        'Le principe revendiqué',
        '« Les Français d’abord » est le titre d’un livre de Jean-Marie Le Pen publié en 1985. Près de quarante ans plus tard, le programme du RN propose de donner la priorité aux Français jusque dans le versement des allocations familiales.',
      ],
      [
        'Comment comparer les textes',
        'En 1991, Bruno Mégret propose au FN de réserver les allocations familiales aux familles françaises. En janvier 2024, Marine Le Pen dépose un texte constitutionnel qui permettrait de réserver des prestations de solidarité aux nationaux. En juin, le programme du RN donne à cette idée un contenu précis en proposant de réserver les allocations familiales aux Français. En 2026, ses députés invoquent encore la priorité nationale à propos du logement étudiant.',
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
    title: 'Marine Le Pen dit assumer',
    emphasis: '« tout l’héritage du Front national »',
    refs: ['parisien', 'lille', 'nom', 'honneur', 'detail09', 'bruel14', 'exclu15'],
    openingSource: 'parisien',
    blocks: [
      [
        'Janvier 2011 · La succession à la tête du FN',
        `« ${heritage.first} ${heritage.last} » Le Parisien cite ces mots dans un article du 4 octobre 2013 et les situe au moment où Marine Le Pen prend la présidence du FN. Nous n’avons pas retrouvé l’enregistrement original qui permettrait de préciser le jour et les circonstances de cette déclaration.`,
      ],
      [
        'Ce qu’elle défend chez son père',
        'En 2009, Marine Le Pen récuse le mot « détail » tout en affirmant que son père n’a jamais nié les faits de la guerre. En 2014, elle lui reproche de ne pas avoir anticipé la réaction au mot « fournée » et conteste l’interprétation antisémite de ses propos. En août 2015, le bureau exécutif du parti qu’elle préside exclut Jean-Marie Le Pen.',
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
    title: 'Jean-Marie Le Pen condamné pour avoir qualifié',
    emphasis: 'les chambres à gaz de « détail »',
    refs: ['cour', 'identite', 'honneur', 'detail09', 'pereFille'],
    openingSource: 'cour',
    blocks: [
      [
        'Les mots qui ont conduit à la condamnation',
        'En 2015, Jean-Marie Le Pen parle des chambres à gaz comme d’un « détail de l’histoire de la guerre ». Sa défense soutient qu’il n’en a pas nié l’existence. Les juges retiennent la minimisation de leur rôle dans l’extermination.',
      ],
      [
        'La décision définitive',
        'La chambre criminelle rejette son pourvoi. Elle retient que la minimisation outrancière du rôle des chambres à gaz dans l’extermination peut constituer une contestation de crime contre l’humanité. L’amende de 30 000 euros est confirmée.',
      ],
      [
        'Comment Marine Le Pen a défendu son père',
        'Le 27 mars 2009 sur France 5, Marine Le Pen refuse le mot « détail » mais explique que son père chercherait à mettre toutes les victimes de la guerre sur le même plan. Après la répétition de ses propos en avril 2015, elle exprime publiquement son désaccord sur la forme et sur le fond.',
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
    title: 'En 2018, le FN change de nom',
    emphasis: 'et garde la flamme',
    refs: ['nom', 'lille', 'honneur', 'doctrine'],
    openingSource: 'lille',
    blocks: [
      [
        'Ce que Marine Le Pen veut conserver',
        '« Nous garderons donc notre flamme stylisée », annonce Marine Le Pen à Lille le 11 mars. Le 1ᵉʳ juin, elle annonce le résultat de la consultation des adhérents. Le Front national devient le Rassemblement national.',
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
    title: '« Qu’il retourne en Afrique ! »',
    emphasis: 'L’Assemblée exclut temporairement Grégoire de Fournas',
    refs: ['sanction', 'seance', 'reponse'],
    openingSource: 'seance',
    blocks: [
      [
        'L’interruption du 3 novembre 2022',
        '« Qu’il retourne en Afrique ! » lance le député RN pendant que Carlos Martens Bilongo évoque les 234 rescapés de l’Ocean Viking. Grégoire de Fournas affirme qu’il parlait du bateau.',
      ],
      [
        'La réponse de Carlos Martens Bilongo',
        'Carlos Martens Bilongo dénonce le racisme des propos et demande en quoi ils auraient été plus acceptables s’ils visaient les personnes secourues.',
      ],
      [
        'Le motif de la sanction',
        'Le lendemain, l’Assemblée prononce une censure avec exclusion temporaire pour trouble à l’ordre des débats. Le compte rendu indique que des députés RN se lèvent contre la sanction. Ce vote disciplinaire ne tranche pas pénalement la question du racisme.',
      ],
    ],
  },
  ...votes,
  {
    id: 'classement',
    date: '11 mars 2024',
    sections: [0],
    title: 'Le RN conteste son classement à l’extrême droite.',
    emphasis: 'Le Conseil d’État rejette son recours',
    refs: ['ce'],
    blocks: [
      [
        'La décision du 11 mars 2024',
        'Pour les sénatoriales de 2023, le ministère de l’Intérieur a rattaché le RN au bloc « extrême droite ». Le parti a demandé l’annulation de cette partie de la circulaire électorale. Le classement reste en vigueur pour ce scrutin.',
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
    theme: 'Famille',
    date: 'Juin 2024',
    sections: [1],
    title: 'Le RN propose de réserver',
    emphasis: 'les allocations familiales aux Français',
    refs: ['rn', 'droit', 'constitutionRN'],
    openingSource: 'rn',
    blocks: [
      [
        'La proposition écrite du RN',
        '« Réserver les allocations familiales aux Français » figure dans le programme des législatives de juin 2024. Le parti envisage un référendum constitutionnel si nécessaire. Dès janvier, les motifs de la proposition n° 2120 signée par Marine Le Pen citent ces allocations comme exemple de prestations que la loi pourrait réserver aux Français.',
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
    theme: 'Droits sociaux',
    date: 'Juin 2024',
    sections: [1],
    title: 'Le RN propose d’exiger cinq ans de travail',
    emphasis: 'pour accéder au RSA',
    refs: ['rn', 'constitutionRN', 'marseille1991'],
    openingSource: 'rn',
    blocks: [
      [
        'La condition prévue dans le programme',
        'Dans son chapitre sur l’immigration, le RN propose de « conditionner à 5 années de travail en France » l’accès aux prestations sociales non contributives. Il cite explicitement le RSA.',
      ],
      [
        '1991 et 2024 · Deux formes de restriction',
        'En 1991, le plan présenté au FN à Marseille envisage d’exclure les immigrés du revenu minimum d’insertion (RMI). En 2024, la proposition constitutionnelle de Marine Le Pen permet de fixer des conditions de travail. Le programme législatif retient cinq années pour le RSA. Une personne étrangère pourrait donc, dans cette seconde hypothèse, finir par remplir la condition.',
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
    id: 'grenon',
    date: '16 avril 2026',
    sections: [3, 4],
    theme: 'Racisme et origine',
    person: 'Daniel Grenon · Député de l’Yonne, élu sous l’étiquette RN en 2024',
    title: 'Propos sur les binationaux maghrébins.',
    emphasis: 'Daniel Grenon condamné en appel pour injure discriminatoire',
    refs: ['grenon', 'appel', 'binationaux'],
    openingSource: 'binationaux',
    blocks: [
      [
        'Les propos enregistrés',
        '« Des Maghrébins sont arrivés au pouvoir en 2016, ces gens-là n’ont pas leur place dans les hauts lieux », déclare Daniel Grenon pendant les législatives de 2024, selon l’enregistrement cité par Le Monde. Il conteste avoir visé les seuls Franco-Maghrébins. Le RN l’a ensuite exclu.',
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
    theme: 'Logement',
    date: '19 octobre 2026',
    sections: [1],
    title: 'Aides au logement étudiant.',
    emphasis: 'Le RN défend la « priorité nationale »',
    refs: ['apl'],
    openingSource: 'apl',
    blocks: [
      [
        'Deux conditions selon la nationalité',
        'Dans les motifs de l’amendement II-528, les députés RN proposent de réserver les aides aux étudiants français ou à ceux qui justifient d’une durée minimale de résidence régulière en France. Seuls les seconds auraient à prouver cette durée.',
      ],
      [
        'Le texte soumis au vote',
        '« Supprimer cet article. » C’est tout le dispositif proposé par Jean-Philippe Tanguy et son groupe. L’article 78 du projet de loi de finances pour 2027 visait à restreindre les aides de certains étudiants selon les revenus familiaux. Le RN conteste ce seuil et évoque une autre condition dans les motifs, sans en préciser la durée.',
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
    'marine-ebola',
    'marine-prieres',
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
    'marine-detail',
    'marine-fournee',
    'marine-vel-hiv',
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
    'marine-detail',
    'marine-fournee',
    'marine-prieres',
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
for (const f of facts) {
  const [quote] = citations[f.id]
  if (!f.refs.includes(quote.source)) f.refs.push(quote.source)
}
for (const f of facts) f.topics = Object.keys(subjects).filter((topic) => subjects[topic].includes(f.id))
export const link = (f: Fact) => '/faits/' + f.id + '/'
export const title = (f: Fact) => f.title + ' ' + f.emphasis
