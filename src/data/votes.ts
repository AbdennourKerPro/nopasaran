import type { Fact } from './archive'
import scrutins from './scrutins.json'
export type Ballot = keyof typeof scrutins
export const voteSources = {
  alger85: [
    'Le Monde',
    '13 février 1985 · Les témoignages recueillis par Libération',
    'https://www.lemonde.fr/archives/article/1985/02/13/m-le-pen-est-accuse-d-avoir-torture-en-algerie_2749811_1819218.html',
  ],
  alger02: [
    'Le Monde',
    '3 juin 2002 · L’enquête de Florence Beaugé à Alger',
    'https://www.lemonde.fr/archives/article/2002/06/03/quatre-nouveaux-temoins-accusent-jean-marie-le-pen-de-torture_278520_1819218.html',
  ],
  alger18: [
    'Le Monde',
    '21 février 2018 · Le démenti de Jean-Marie Le Pen',
    'https://www.lemonde.fr/politique/article/2018/02/21/torture-en-algerie-jean-marie-le-pen-dement-une-nouvelle-fois_5260134_823448.html',
  ],
  alger05: [
    'Cour de cassation',
    '27 septembre 2005 · Diffamation, pourvoi n° 04-85.956',
    'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007607564',
  ],
  marseille1991: [
    'Le Monde',
    '19 novembre 1991 · Les cinquante mesures présentées à Marseille par le FN',
    'https://www.lemonde.fr/archives/article/1991/11/19/au-cours-d-un-colloque-a-marseille-le-front-national-presente-cinquante-mesures-pour-regler-le-probleme-de-l-immigration_4039151_1819218.html',
  ],
  ...(Object.fromEntries(
    Object.entries(scrutins).map(([key, { leg, num, date }]) => [
      key,
      [
        'Assemblée nationale',
        new Date(date).toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }) +
          ' · Scrutin n° ' +
          num +
          ' · ' +
          leg +
          'ᵉ législature',
        'https://' +
          (key === 'v16_3213' ? 'questions' : 'www') +
          '.assemblee-nationale.fr/dyn/' +
          leg +
          '/scrutins/' +
          num,
      ],
    ]),
  ) as Record<Ballot, string[]>),
  ...{
    am: [
      'Assemblée nationale',
      '22 mai 2023 · Résolution n° 1245, points 2 à 4',
      'https://www.assemblee-nationale.fr/dyn/opendata/PNREANR5L16B1245.html',
    ],
    testing: [
      'Sénat',
      '6 décembre 2023 · Texte transmis, articles 1 à 3',
      'https://www.senat.fr/leg/ppl23-183.html',
    ],
    suprematie: [
      'Assemblée nationale',
      '1ᵉʳ décembre 2023 · Amendement Le Pen n° 21',
      'https://www.assemblee-nationale.fr/dyn/16/amendements/1322/AN/21',
    ],
    sarran: [
      'Conseil d’État',
      '30 octobre 1998 · Arrêt Sarran et Levacher',
      'https://www.conseil-etat.fr/decisions-de-justice/jurisprudence/les-grandes-decisions-depuis-1873/conseil-d-etat-assemblee-30-octobre-1998-sarran-et-levacher',
    ],
    octobre: [
      'Assemblée nationale',
      '28 mars 2024 · Résolution n° 273',
      'https://www.assemblee-nationale.fr/dyn/docs/RIONANR5L16BTA0273.raw',
    ],
    giletti: [
      'Assemblée nationale',
      '28 mars 2024 · Intervention de Frank Giletti',
      'https://www.assemblee-nationale.fr/dyn/16/comptes-rendus/seance/session-ordinaire-de-2023-2024/seance-du-jeudi-28-mars-2024',
    ],
    gillet: [
      'Assemblée nationale',
      '6 février 2025 · Amendements n° 7 et 85',
      'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2024-2025/premiere-seance-du-jeudi-06-fevrier-2025',
    ],
    mayotte: [
      'Légifrance',
      '12 mai 2025 · Loi n° 2025-412, article unique',
      'https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051582189',
    ],
    derogation: [
      'Sénat',
      '2025 · Rapport n° 466, p. 18 sur la réforme de 2018',
      'https://www.senat.fr/rap/l24-466/l24-4661.pdf#page=18',
    ],
    nationalite: [
      'Vie publique',
      'Histoire du droit de la nationalité, p. 119',
      'https://www.vie-publique.fr/var/storage/rapports-publics/024000071.pdf#page=119',
    ],
    expulser: [
      'Assemblée nationale',
      '31 octobre 2024 · Deuxième séance, article premier',
      'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2024-2025/deuxieme-seance-du-jeudi-31-octobre-2024',
    ],
    imm19: [
      'Conseil constitutionnel',
      '25 janvier 2024 · Décision 2023-863 DC, § 91 à 96',
      'https://www.legifrance.gouv.fr/cons/id/CONSTEXT000049184156?isSuggest=true',
    ],
    victoire: [
      'Le Monde',
      '20 décembre 2023 · La réaction de Marine Le Pen',
      'https://www.lemonde.fr/politique/article/2023/12/20/projet-de-loi-immigration-le-baiser-de-la-mort-de-marine-le-pen-qui-revendique-une-victoire-ideologique_6206819_823448.html',
    ],
    alg23: [
      'Assemblée nationale',
      '6 juin 2023 · Proposition de résolution n° 1325',
      'https://www.assemblee-nationale.fr/dyn/opendata/PNREANR5L16B1325.html',
    ],
    alg25: [
      'Assemblée nationale',
      '30 octobre 2025 · Résolution n° 177',
      'https://www.assemblee-nationale.fr/dyn/docs/RIONANR5L17BTA0177.raw',
    ],
    consulat: [
      'Sénat',
      'Question n° 01567 · Réponse sur les éloignements',
      'https://www.senat.fr/questions/base/2024/qSEQ241001567.html',
    ],
    univ: [
      'Légifrance',
      '31 juillet 2025 · Loi n° 2025-732, article 2',
      'https://www.legifrance.gouv.fr/UnTexteDeJorf.do?numjo=MENX2505055L',
    ],
    ret25: [
      'Conseil constitutionnel',
      '7 août 2025 · Décision 2025-895 DC, § 2 à 14',
      'https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000052076374',
    ],
    ret26: [
      'Légifrance',
      '27 juillet 2026 · Loi n° 2026-667, article L. 742-6 modifié',
      'https://www.legifrance.gouv.fr/eli/loi/2026/7/27/INTX2608182L/jo/texte',
    ],
    holeindre: [
      'Assemblée nationale',
      'Roger Holeindre · Notice biographique',
      'https://www2.assemblee-nationale.fr/sycomore/fiche/3851',
    ],
  },
}
type Vote = Omit<Fact, 'sections' | 'vote'> & { vote: [Ballot, string][] }
const dossiers: Vote[] = [
  {
    id: 'mayotte',
    date: '6 février – 8 avril 2025',
    theme: 'Nationalité',
    title: '99 députés RN votent pour supprimer',
    emphasis: 'le droit du sol à Mayotte',
    vote: [
      ['v17_697', 'Amendements n° 7 et 85 · Suppression'],
      ['v17_738', 'Première lecture · Ensemble du texte'],
      ['v17_1308', 'Compromis entre députés et sénateurs'],
    ],
    refs: ['gillet', 'mayotte', 'derogation', 'nationalite', 'marseille1991'],
    blocks: [
      [
        'Le choix du RN avant le compromis',
        'À Mayotte, « le droit du sol entraîne un appel d’air », affirme Yoann Gillet. Pour le député RN, la possibilité de devenir français inciterait des étrangers à venir y avoir des enfants. Il propose de supprimer cette voie d’accès à la nationalité sur l’île. Estelle Youssouffa défend un amendement identique. Leurs textes réunissent 119 voix, dont 99 du RN. Marine Le Pen vote pour la suppression, puis pour le compromis du 8 avril. Aucun député de la Droite républicaine ne vote pour.',
      ],
      [
        'Ce qui change pour deux enfants nés le même jour',
        'Prenons deux enfants de parents étrangers, nés à Mayotte et élevés sur l’île. Dans une famille, les deux parents résident régulièrement en France depuis deux ans à la naissance. Dans l’autre, seul le père remplit cette condition. La loi du 12 mai 2025 permet au premier enfant de bénéficier du droit du sol sous les autres conditions prévues par le code civil. Elle ferme cette voie au second, même si sa mère régularise sa situation dès le lendemain. Dans cet exemple, les deux filiations sont établies.',
      ],
      [
        'De trois mois à plus d’un an',
        'Depuis 2018, un seul parent devait justifier à la naissance de plus de trois mois de résidence régulière et ininterrompue en France. La loi de 2025 exige plus d’un an pour les deux parents. Si la filiation n’est établie qu’à l’égard d’un parent, lui seul doit remplir cette condition. La naissance à Mayotte ne suffisait donc déjà pas à rendre ces enfants français.',
      ],
      [
        'Marseille, 1991 · Le projet de Bruno Mégret',
        'Lors d’un colloque du FN, Bruno Mégret propose de supprimer l’acquisition automatique de la nationalité et de faire de la naturalisation la seule voie d’acquisition. Le Monde précise que ce plan ne fait pas encore partie du programme officiel. En 2025, Gillet reprend un élément de cette logique en voulant fermer la voie liée à la naissance et à la résidence. Son amendement se limite à Mayotte et ne reprend pas tout le projet de Mégret.',
      ],
      [
        '1993, 1998, 2025 · Qui doit faire ses preuves ?',
        'En 1993, la France impose aux jeunes concernés de manifester leur volonté de devenir français entre 16 et 21 ans. En 1998, elle rétablit l’acquisition de plein droit à la majorité sous conditions de résidence. À Mayotte, le critère porte désormais aussi sur les titres de séjour des parents au jour de la naissance. Le RN voulait aller plus loin encore et supprimer cette voie, quelle que soit la durée de vie de l’enfant en France. C’est sur cette suppression que le vote le distingue le mieux de la droite parlementaire.',
      ],
    ],
  },
  {
    id: 'immigration',
    date: '11 – 19 décembre 2023',
    theme: 'Droits sociaux',
    title: '88 députés RN approuvent un délai de cinq ans',
    emphasis: 'pour certaines aides aux étrangers',
    vote: [
      ['v16_3203', 'Première lecture · Motion de rejet de Cyrielle Chatelain'],
      ['v16_3212', 'Après le compromis · Motion de rejet de Mathilde Panot'],
      ['v16_3213', 'Vote sur l’ensemble du compromis'],
    ],
    refs: ['imm19', 'victoire', 'preference', 'rn', 'marseille1991'],
    openingSource: 'v16_3213',
    blocks: [
      [
        'Les prestations familiales dans le viseur',
        'L’article 19 du compromis impose en principe aux étrangers hors Union européenne cinq ans de résidence en France ou trente mois d’affiliation au titre d’une activité professionnelle pour accéder notamment aux prestations familiales. Le 19 décembre, les 88 voix RN favorables portent sur le projet de loi entier. Il n’y a pas de vote séparé sur cet article dans ce scrutin.',
      ],
      [
        'Huit jours, trois votes',
        'Le 11 décembre, 87 députés RN aident à faire adopter la motion de rejet de l’écologiste Cyrielle Chatelain. L’Assemblée écarte le texte avant l’examen des articles. Députés et sénateurs négocient ensuite une version commune. Le 19, 80 élus RN repoussent une nouvelle motion de rejet, puis 88 votent le compromis. Les deux motions visent donc des versions différentes.',
      ],
      [
        'Une victoire revendiquée, sans voix décisives',
        'Marine Le Pen revendique une « victoire idéologique ». Même en retirant les 88 voix RN du total favorable, il reste 261 pour et 186 contre. L’enjeu pour le parti tient à ce que 131 députés Renaissance et 62 LR acceptent un texte qui différencie les conditions d’accès aux prestations selon la nationalité. Ce calcul garde tous les autres votes constants.',
      ],
      [
        'De 1985 au programme de 2024',
        'En 1985, Jean-Marie Le Pen publie Les Français d’abord. En 1991, Bruno Mégret donne à la formule un contenu précis dans un plan présenté au FN à Marseille, alors distinct du programme officiel. Il veut réserver les allocations familiales aux familles françaises. En 2024, cette condition de nationalité figure dans le programme du RN. Le compromis de 2023 va dans le sens de cette préférence en imposant une attente supplémentaire à certains étrangers, tout en leur laissant la possibilité de remplir la condition. Le programme les exclurait même après trente ans de travail.',
      ],
      [
        '25 janvier 2024 · Le délai est censuré',
        'Le Conseil constitutionnel écarte l’article 19 pour défaut de lien avec le projet initial. Ces délais ne sont donc pas entrés en vigueur par cette loi. Les paragraphes 91 à 96 de la décision laissent ouverte la question de leur conformité au principe d’égalité.',
      ],
    ],
  },
  {
    id: 'octobre-1961',
    date: '28 mars 2024',
    theme: 'Mémoire',
    title: 'Les 11 voix contre la condamnation du massacre du 17 octobre 1961',
    emphasis: 'viennent toutes du RN',
    vote: [['v16_3623', 'Résolution sur le massacre des Algériens à Paris']],
    refs: ['octobre', 'giletti', 'holeindre', 'alger85', 'alger02', 'alger18', 'alger05'],
    blocks: [
      [
        'La condamnation soumise au vote',
        'Le 17 octobre 1961, des familles algériennes manifestent à Paris contre le couvre-feu qui les vise. En 2024, l’Assemblée condamne la répression meurtrière menée sous l’autorité du préfet Maurice Papon et rend hommage aux victimes. Sur 82 votants, 67 approuvent la résolution, 4 s’abstiennent et 11 s’y opposent. Ces onze députés sont tous membres du groupe RN. Marine Le Pen ne figure pas parmi eux.',
      ],
      [
        'La justification de Frank Giletti',
        'À la tribune, le député RN dénonce les « repentances continues » et affirme que le FLN a contraint de nombreux Algériens à participer. Il évoque aussi la fusillade de la rue d’Isly à Alger, le 26 mars 1962. Son argument consiste à contester le récit et le choix de la commémoration. Le texte soumis au vote vise précisément la responsabilité de la préfecture dans la répression à Paris.',
      ],
      [
        'L’Algérie française dans l’histoire du FN',
        `En 1972, Roger Holeindre, ancien de l’Organisation armée secrète (OAS), participe au lancement du Front national aux côtés de Jean-Marie Le Pen, son premier président. En 1985, Holeindre fonde le Cercle national des combattants, qui rassemble les anciens combattants du parti.

Le rôle de Jean-Marie Le Pen pendant la bataille d’Alger a fait l’objet de plusieurs enquêtes. En 1984, Le Canard enchaîné l’accuse d’avoir participé à des actes de torture. En 1985, des Algériens racontent à Libération que Le Pen, alors lieutenant au 1ᵉʳ régiment étranger de parachutistes, a supervisé les sévices qu’ils ont subis pendant des interrogatoires. Certains l’accusent d’y avoir pris part. En juin 2002, Florence Beaugé publie dans Le Monde quatre nouveaux témoignages qui le mettent en cause, notamment pour des tortures pratiquées au domicile de familles algériennes en 1957.

Jean-Marie Le Pen a nié avoir torturé et a poursuivi Le Monde en diffamation. Le 27 septembre 2005, la Cour de cassation a rejeté son pourvoi. Les juges ont retenu la bonne foi des journalistes. Cette décision ne constitue pas une condamnation de Jean-Marie Le Pen pour torture.

Ces accusations concernent Alger en 1957. Le vote de 2024 porte sur la répression à Paris en 1961. Le lien entre les deux épisodes tient à la mémoire de la guerre d’Algérie au sein du parti. Pour justifier le refus du RN de condamner la répression policière, Frank Giletti insiste notamment sur les violences du FLN.`,
      ],
      [
        'Ce que le décompte permet de dire',
        'Le groupe RN est seul à fournir des voix contre. Les onze votes ne représentent qu’une partie de son effectif. On ne peut en déduire que chaque député du groupe nie le massacre, ni que les absents auraient voté de la même façon.',
      ],
    ],
  },
  {
    id: 'aide-medicale',
    date: '7 juin 2023',
    theme: 'Droits sociaux',
    title: '43 députés RN veulent limiter l’aide médicale de l’État',
    emphasis: 'aux soins urgents',
    vote: [['v16_1780', 'Résolution sur la couverture maladie des étrangers']],
    refs: ['am', 'rn'],
    blocks: [
      [
        'Des soins urgents et un fichier plus détaillé',
        'Au point 2, la résolution propose de limiter l’aide médicale de l’État (AME) aux soins urgents. Au point 3, elle suggère que l’assurance maladie recueille la nationalité des demandeurs et des bénéficiaires ainsi que les pathologies soignées. Le point 4 porte sur l’enregistrement du statut administratif des étrangers qui demandent ou reçoivent une greffe.',
      ],
      [
        'Qui serait concerné ?',
        'Pour une personne sans titre de séjour couverte par l’AME, la question deviendrait celle de l’urgence du soin. Un suivi médical nécessaire mais non urgent pourrait sortir de la prise en charge. La résolution ne définit pas la liste des soins conservés et ne propose pas d’interdire les greffes.',
      ],
      [
        'Un vote commun à la droite et au RN',
        'Les 43 voix RN et les 30 voix LR représentent 73 des 77 soutiens. Le lien avec la préférence nationale a une limite précise. Ici, le critère central pour restreindre les soins est la régularité du séjour. Réserver les allocations familiales aux Français, comme le propose le RN, exclurait aussi les étrangers en situation régulière. La résolution a été rejetée et n’aurait de toute façon pas modifié directement la couverture maladie.',
      ],
    ],
  },
  {
    id: 'expulsion',
    date: '31 octobre 2024',
    theme: 'Éloignement',
    title: '121 députés RN défendent',
    emphasis: 'l’expulsion obligatoire en cas de menace grave',
    vote: [['v17_218', 'Amendements de suppression de l’article premier']],
    refs: ['expulser', 'marseille1991'],
    blocks: [
      [
        'Pourquoi le RN vote contre',
        'Élisa Martin et d’autres députés demandent la suppression de l’article premier. En votant contre leurs amendements, 121 élus RN cherchent à maintenir l’obligation d’expulser les étrangers dont la présence constitue une menace grave pour l’ordre public. Par 186 voix contre 144, l’Assemblée supprime l’article.',
      ],
      [
        'La peine encourue et la peine prononcée',
        'Le dispositif vise notamment une condamnation définitive pour un crime ou un délit que la loi punit d’au moins trois ans de prison. C’est le maximum prévu pour l’infraction qui sert de repère. Une personne condamnée à une peine bien inférieure aurait donc pu entrer dans le champ de la mesure.',
      ],
      [
        '1991 · L’expulsion avant la sortie de prison',
        'À Marseille, dans un plan que le FN n’a pas encore adopté comme programme, Bruno Mégret propose d’expulser les délinquants étrangers avant leur libération. En 2024, on retrouve la volonté de lier condamnation pénale et départ forcé. Le mécanisme diffère. L’article premier fixe notamment un seuil de peine encourue et ne fait pas de la sortie de prison le moment du départ.',
      ],
      [
        'La place laissée à l’examen individuel',
        'Le droit permet déjà à l’administration de prononcer une expulsion en cas de menace grave. Le changement défendu ici consiste à rendre cette décision obligatoire et à définir des condamnations qui suffiraient à caractériser la menace. Pour les étrangers concernés, la condamnation aurait ainsi déterminé aussi leur droit de rester en France. Huit députés de la Droite républicaine ont également défendu le maintien de cet article. Le scrutin ne porte pas sur les autres articles, notamment celui qui concerne les mineurs.',
      ],
    ],
  },
  {
    id: 'retention',
    date: '8 juillet 2025 – 16 juin 2026',
    theme: 'Éloignement',
    title: 'Après une censure, 117 députés RN votent de nouveau',
    emphasis: 'pour prolonger la rétention au-delà de 90 jours',
    vote: [
      ['v17_2958', '2025 · Première lecture du texte sur la rétention'],
      ['v17_6318', '2026 · Première lecture du nouveau texte'],
      ['v17_7405', '2026 · Compromis entre députés et sénateurs'],
    ],
    refs: ['ret25', 'ret26'],
    openingSource: 'v17_7405',
    blocks: [
      [
        'Une privation de liberté après la peine',
        'La rétention administrative permet de maintenir un étranger dans un lieu fermé pendant que l’administration organise son éloignement. Une personne qui a terminé sa peine de prison peut donc rester privée de liberté. En juillet 2025, 108 députés RN votent pour un texte qui étend les cas où cette rétention peut atteindre 180 jours, voire 210.',
      ],
      [
        '7 août 2025 · Ce que reprochent les juges',
        'Le Conseil constitutionnel censure l’article premier. Dans certains cas, une interdiction du territoire encore susceptible de recours aurait suffi. Dans d’autres, l’administration n’aurait même pas eu à établir que la personne ayant purgé sa peine présentait encore une menace particulièrement grave. La distinction entre une condamnation passée et un danger actuel est centrale dans la décision.',
      ],
      [
        '27 juillet 2026 · Une condition nouvelle',
        'La loi de 2026 permet à titre exceptionnel de dépasser 90 jours pour des personnes définitivement condamnées pour certaines infractions punies d’au moins cinq ans de prison, dont le vol aggravé avec violences. Elle exige aussi une menace réelle, actuelle et particulièrement grave pour l’ordre public. Ce critère répond à l’une des objections de 2025.',
      ],
      [
        'Une majorité beaucoup plus large que le RN',
        'Le vote confirme que le groupe soutient à deux reprises une extension de la privation de liberté liée à l’éloignement. En juin 2026, 47 élus de la Droite républicaine et 86 d’Ensemble pour la République votent aussi le compromis. Celui-ci couvre également la prévention des attentats. Ces votes d’ensemble ne permettent pas d’isoler le poids de chaque mesure dans la décision des députés.',
      ],
    ],
  },
  {
    id: 'accord',
    date: '7 décembre 2023 – 30 octobre 2025',
    theme: 'Immigration',
    title: 'Avec 122 voix RN, l’appel à dénoncer l’accord franco-algérien',
    emphasis: 'passe à une voix près',
    vote: [
      ['v16_3183', '2023 · Résolution des Républicains'],
      ['v17_3260', '2025 · Résolution du RN'],
    ],
    refs: ['alg25', 'alg23', 'consulat'],
    openingSource: 'v17_3260',
    blocks: [
      [
        '185 voix contre 184',
        'Le 30 octobre 2025, l’Assemblée demande aux autorités compétentes de dénoncer les accords franco-algériens du 27 décembre 1968. Le RN apporte 122 voix sur les 185 favorables. Cinq députés s’abstiennent. La résolution exprime une demande politique. Elle ne met pas fin à l’accord.',
      ],
      [
        'Ce que règle l’accord de 1968',
        'Six ans après l’indépendance, la France et l’Algérie fixent par accord les conditions de circulation, d’emploi et de séjour des ressortissants algériens et de leurs familles en France. Dans une réponse publiée au Sénat, le gouvernement rappelle que cet accord ne règle pas l’éloignement des personnes en situation irrégulière. Sa dénonciation ne suffirait donc pas à résoudre les difficultés de délivrance des laissez-passer consulaires.',
      ],
      [
        'Deux ans plus tôt, la droite avait déjà essayé',
        'En décembre 2023, 48 députés RN soutiennent la résolution des Républicains aux côtés de 50 députés LR. Elle échoue par 114 voix contre 151. En 2025, la composition de l’Assemblée a changé et le RN porte lui-même la demande. Le rapprochement établit la continuité d’une campagne visant le régime particulier des Algériens. La revendication d’un retour au droit commun traverse plusieurs groupes et ne prouve pas à elle seule une hostilité envers les Algériens.',
      ],
    ],
  },
  {
    id: 'souverainete',
    date: '7 décembre 2023',
    theme: 'Institutions',
    title: 'Les 25 voix pour l’amendement Le Pen',
    emphasis: 'sur les décisions des juges internationaux viennent du RN',
    vote: [['v16_3193', 'Amendement constitutionnel n° 21 après l’article premier']],
    refs: ['suprematie', 'sarran'],
    blocks: [
      [
        'Ce que le juge aurait dû écarter',
        'Marine Le Pen propose d’imposer à tout juge de laisser inappliquée une règle internationale ou une décision de justice internationale qui remettrait en cause la Constitution. Le texte prévoit aussi que les citoyens puissent invoquer en justice une atteinte aux principes de la souveraineté nationale. Les 25 votes favorables viennent tous du RN. Marine Le Pen a signé cet amendement. Le relevé du scrutin n° 3193 ne lui attribue aucun vote.',
      ],
      [
        '1998 · Un principe déjà reconnu',
        'Dans l’arrêt Sarran et Levacher, le Conseil d’État juge que la supériorité des traités sur les lois ne s’étend pas à la Constitution dans l’ordre interne. Présenter cette hiérarchie comme une invention du RN serait donc historiquement faux. L’amendement vise aussi, de façon explicite, les décisions des juridictions internationales et crée une voie de contestation pour les citoyens.',
      ],
      [
        'Pourquoi regarder cet amendement dans un dossier sur l’immigration ?',
        'Marine Le Pen dépose ce texte dans le débat sur la nationalité, l’immigration et l’asile. Elle indique dans ses motifs reprendre une disposition de son projet référendaire de 2022. On voit ici comment elle entend donner aux juges nationaux le moyen d’écarter certaines contraintes internationales. La proposition a une portée générale. Elle ne contient aucune liste de droits sociaux à réserver aux Français.',
      ],
    ],
  },
  {
    id: 'tests-discrimination',
    date: '6 décembre 2023',
    theme: 'Discriminations',
    title: '31 députés RN votent contre',
    emphasis: 'le dispositif de tests de discrimination',
    vote: [
      ['v16_3139', 'Article 1 · Organisation des tests'],
      ['v16_3141', 'Article 2 · Comité des parties prenantes'],
      ['v16_3143', 'Article 3 · Suites des tests'],
      ['v16_3144', 'Première lecture · Ensemble du texte'],
    ],
    refs: ['testing'],
    openingSource: 'v16_3144',
    blocks: [
      [
        'Deux candidatures, une seule réponse',
        'Imaginons deux CV équivalents envoyés à un employeur. Seul le nom change et un candidat reçoit une réponse positive. Reproduire ce test à grande échelle permet de rechercher un écart systématique lié à l’origine supposée. La proposition adoptée en première lecture organise des tests statistiques et un accompagnement pour les tests individuels. Elle concerne plusieurs motifs de discrimination.',
      ],
      [
        'Ce que les articles prévoyaient',
        'L’article premier confie notamment à un service de l’État la réalisation ou le financement des tests statistiques. L’article 2 organise leur suivi par un comité. L’article 3 prévoit d’informer l’employeur lorsque les résultats suggèrent une discrimination et, dans les cas prévus, de négocier des mesures correctrices ou de préparer un plan d’action. Un écart statistique ne déclenche pas automatiquement une condamnation.',
      ],
      [
        'Une opposition à chaque étape',
        'Les trois articles recueillent respectivement 30, 30 et 33 voix RN contre, sans voix RN pour. Sur l’article 3, les 33 voix RN et les 11 voix LR représentent la totalité de l’opposition. Sur l’ensemble, le refus est plus large. Seuls 31 des 81 votes contre viennent du RN. Marine Le Pen vote contre chacun des trois articles. Aucun vote à son nom ne figure dans le scrutin sur l’ensemble.',
      ],
      [
        'Ce qu’on peut en conclure',
        'Ces résultats documentent une opposition répétée aux moyens de détection et de correction prévus par ce texte. Ils ne donnent pas la raison de chaque vote. En déduire une approbation des discriminations serait injustifié. Le scrutin suivant à examiner est celui sur le signalement du racisme à l’université, que le groupe a soutenu.',
      ],
    ],
  },
  {
    id: 'antisemitisme-universite',
    date: '7 mai – 2 juillet 2025',
    theme: 'Discriminations',
    title: '117 députés RN votent pour la loi contre',
    emphasis: 'l’antisémitisme à l’université',
    vote: [
      ['v17_1601', 'Première lecture · Ensemble du texte'],
      ['v17_2880', 'Compromis entre députés et sénateurs'],
    ],
    refs: ['univ'],
    openingSource: 'v17_2880',
    blocks: [
      [
        'Un dispositif de signalement anonyme',
        'La loi du 31 juillet 2025 confie à la mission « égalité et diversité » des établissements concernés un dispositif qui protège l’anonymat des victimes et des témoins. Il couvre les faits d’antisémitisme, de racisme, de discrimination, de violence et de haine. Le 2 juillet, le groupe RN apporte 117 voix au compromis, dont celle de Marine Le Pen, sans vote contre ni abstention.',
      ],
      [
        'Deux lectures, le même soutien',
        'Dès le 7 mai, 27 députés RN votent pour la proposition en première lecture. Le 2 juillet, 366 députés au total approuvent la version commune aux deux chambres. Entre les deux scrutins, le nombre de votants augmente fortement. Soustraire 27 de 117 ne donnerait pas un nombre de députés ayant changé d’avis.',
      ],
      [
        'Pourquoi inclure ce contre-exemple ?',
        'En décembre 2023, les députés RN rejettent le dispositif de tests qui permet d’aller chercher des discriminations, par exemple dans le recrutement. En 2025, ils approuvent un dispositif qui permet aux victimes et aux témoins de signaler des faits dans le supérieur. Ces deux votes contredisent l’idée d’un refus systématique des politiques antidiscriminatoires. Ils ne tranchent pas la question des propos tenus individuellement par des élus.',
      ],
    ],
  },
]
export const votes: Fact[] = dossiers.map((f) => ({
  ...f,
  sections: [2],
  refs: [...f.vote.map(([key]) => key), ...f.refs],
}))
