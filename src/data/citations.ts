import { oeuvres } from './oeuvres'
import type { Ref } from './archive'

export const extraits = {
  ...oeuvres,
  sourceMudde: [
    'Government and Opposition',
    'Supplying the Insatiable Demand · Citation de Mudde, p. 19',
    'https://www.cambridge.org/core/journals/government-and-opposition/article/supplying-the-insatiable-demand-europes-populist-radical-right/FE799C8D60B81BBA0329AD2079E9B9FB',
  ],
  sourceIonesco: [
    'Ministère de l’Éducation nationale',
    'CRPE 2017, français, groupe 2 · Texte 4, p. 5, copie sur Vocation CRPE',
    'https://www.vocation-crpe.fr/wp-content/uploads/2020/04/s2017_crpe_francais_gr2_754616.pdf#page=5',
  ],
  sourceKlemperer: [
    'Le SauteRhin',
    'Victor Klemperer, de LTI à LQI · Extrait de la traduction française',
    'https://www.lesauterhin.eu/victor-klemperer-de-lti-a-lqi-lecture-du-journal-1945-1959/',
  ],
}
type Extrait = {
  auteur: string
  ouvrage: string
  repere: string
  source: Ref
  texte: string
  original?: string
  contexte?: string
}
const mudde: Extrait = {
  auteur: 'Cas Mudde',
  contexte: 'La doctrine nativiste, telle que la définit Cas Mudde',
  ouvrage: 'Populist Radical Right Parties in Europe',
  repere: 'Cambridge University Press, 2007, p. 19. Extrait cité dans Government and Opposition',
  source: 'sourceMudde',
  texte:
    'les États devraient être habités exclusivement par des membres du groupe autochtone (« la nation »)',
  original: 'states should be inhabited exclusively by members of the native group (“the nation”)',
}
const toc: Extrait = {
  auteur: 'Alexis de Tocqueville',
  ouvrage: 'De la démocratie en Amérique',
  repere: '1835, deuxième partie, chap. VII, « Tyrannie de la majorité », éd. Pagnerre, 1848',
  source: 'tocqueville',
  texte: 'La tyrannie peut s’exercer au moyen de la loi même, et alors elle n’est point arbitraire.',
}
const kle: Extrait = {
  auteur: 'Victor Klemperer',
  contexte: 'Klemperer sur le langage sous le nazisme',
  ouvrage: 'LTI, la langue du IIIᵉ Reich',
  repere:
    '1947, trad. Élisabeth Guillot, Albin Michel, 1996, p. 40–41. Extrait reproduit par Le SauteRhin',
  source: 'sourceKlemperer',
  texte: 'Les mots peuvent être comme de minuscules doses d’arsenic […]',
}
const io: Extrait = {
  auteur: 'Eugène Ionesco',
  contexte: 'Bérenger, seul face au troupeau',
  ouvrage: 'Rhinocéros',
  repere: 'Gallimard, 1959, acte III, monologue final de Bérenger. Extrait reproduit au CRPE 2017, p. 5',
  source: 'sourceIonesco',
  texte: 'Malheur à celui qui veut conserver son originalité !',
}
const io2: Extrait = { ...io, texte: 'Si je pouvais faire comme eux.' }
const pax: Extrait = {
  auteur: 'Robert O. Paxton',
  contexte: 'La méthode de Paxton pour étudier les mouvements fascistes historiques',
  ouvrage: 'The Five Stages of Fascism',
  repere: 'The Journal of Modern History, vol. 70, n° 1, mars 1998, p. 7',
  source: 'paxton',
  texte:
    'C’est en observant leurs actes que l’on découvre le mieux ce qu’ils veulent réellement changer.',
  original: 'one discovers best by their actions what they really want to change.',
}
const eco: Extrait = {
  auteur: 'Umberto Eco',
  contexte: 'Un signe à examiner dans son contexte, selon Eco',
  ouvrage: 'Ur-Fascism',
  repere: 'The New York Review of Books, 22 juin 1995, point 4',
  source: 'eco',
  texte: 'Pour le fascisme éternel, le désaccord est une trahison.',
  original: 'For Ur-Fascism, disagreement is treason.',
}
const eco5: Extrait = {
  ...eco,
  repere: eco.repere.replace('point 4', 'point 5'),
  texte: 'Le premier appel d’un mouvement fasciste ou préfasciste est un appel contre les intrus.',
  original:
    'The first appeal of a fascist or prematurely fascist movement is an appeal against the intruders.',
}
function passage(
  source: keyof typeof oeuvres,
  position: string,
  texte: string,
  original?: string,
): Extrait {
  const [auteur, reference] = oeuvres[source]
  const [ouvrage, edition] = reference.split(' · ')
  return { auteur, ouvrage, repere: [edition, position].join(' · '), texte, source, original }
}

export const citations: Record<string, [Extrait, string]> = {
  'definir-extreme-droite': [
    mudde,
    'Mudde résume ici le nativisme, une doctrine qu’il étudie. La proposition du RN sur l’emploi ne va pas jusqu’à exclure toute présence étrangère. Elle trace une frontière entre candidats déjà autorisés à travailler, au moment précis où leurs mérites sont égaux.',
  ],
  majorite: [
    toc,
    'Tocqueville distingue deux questions. Une décision respecte-t-elle la procédure ? Que peut faire celui qui en subit une injustice ? La seconde se pose avant même de connaître le résultat d’un éventuel référendum du RN.',
  ],
  langue: [
    kle,
    'L’image de la dose attire l’attention sur la répétition. Quand le programme parle de submersion, le lecteur est invité à voir un danger avant de savoir qui arrive, en quel nombre et pour combien de temps.',
  ],
  rhinoceros: [
    io2,
    'Avant son refus final, Bérenger voudrait rejoindre le troupeau. Ce revirement invite à distinguer ce que l’on pense de ce que l’on laisse paraître. Une inscription dans un groupe Facebook ne permet de reconstituer ni l’un ni l’autre.',
  ],
  fascisme: [
    pax,
    'Paxton parle ici des fascistes qui se présentent comme révolutionnaires. Pour étudier le RN, on peut reprendre son geste de comparaison. Mettons la promesse de rupture avec le FN en regard des critères d’accès au travail et au logement repris dans les textes de 2024.',
  ],
  alternance: [
    eco,
    'Eco vise le refus de reconnaître un adversaire légitime. L’amendement Le Pen de 2023 sur les juges internationaux permet justement de poser une limite à l’analogie. Il conteste la portée de décisions judiciaires sans qualifier leurs auteurs de traîtres.',
  ],
  fondation: [
    passage(
      'livre_blo',
      'I, sur le travail de l’historien',
      'Mais l’œuvre critique n’est pas tout pour l’historien.',
    ),
    'Bloch propose de dépasser la vérification d’un document pour expliquer comment une représentation collective prend forme. À propos du FN, les archives établissent une date. Il reste à expliquer pourquoi Ordre nouveau voulait réunir plusieurs courants sous un même nom.',
  ],
  heritage: [
    passage('livre_ren', 'III', 'Dans le passé, un héritage de gloire et de regrets à partager […]'),
    'Renan parle d’une nation, Marine Le Pen d’un parti. Rapprocher leurs deux emplois du mot « héritage » fait apparaître une différence. À Lille, la présidente invoque la gloire du FN. Quelle place laisse-t-elle, dans ce récit, aux regrets ?',
  ],
  'changement-de-nom': [
    passage(
      'livre_or4',
      'paragraphe « What is above all needed »',
      '[…] laisser le sens choisir le mot […]',
      'let the meaning choose the word',
    ),
    'En 2018, le FN adopte un nom nouveau et garde sa flamme. Essayons la méthode d’Orwell en sens inverse. Si l’on cache les noms des deux partis, quelles différences entre leurs propositions sur les allocations permettent encore de les distinguer ?',
  ],
  'marine-le-pen': [
    passage(
      'livre_ar3',
      'sur les fautes des générations précédentes',
      'La culpabilité, à la différence de la responsabilité, individualise toujours.',
      'Guilt, unlike responsibility, always singles out',
    ),
    'Une filiation ne transmet aucune culpabilité. Pour apprécier la responsabilité de Marine Le Pen, on peut en revanche dater le moment où elle dirige la stratégie de campagne de son père, puis examiner les textes qu’elle signe elle-même.',
  ],
  emploi: [
    passage(
      'livre_ben',
      'définition de la liberté moderne',
      '[…] de choisir son industrie et de l’exercer […]',
    ),
    'Par « industrie », Constant vise ici l’activité que l’on choisit. Deux candidats sont déjà autorisés à exercer le même métier. À mérite égal, la priorité prévue par Marine Le Pen ferait de la nationalité le critère qui les départage.',
  ],
  classement: [
    passage(
      'livre_ar6',
      'sur la diversité des jugements',
      'Les faits éclairent les opinions […]',
      'Facts inform opinions',
    ),
    'Le fait établi est le rejet du recours du RN contre une circulaire électorale. Notre classement politique demande une démonstration supplémentaire, fondée sur les programmes et les actes. Le jugement ne peut pas faire ce travail à la place du lecteur.',
  ],
  preference: [
    passage('livre_ren', 'III', 'Une nation est donc une grande solidarité […]'),
    'Le mot décisif est « donc ». Renan vient de parler de ce que des personnes ont fait et accepté de sacrifier ensemble. Les programmes du FN puis du RN posent une autre question. Une personne qui contribue à la vie commune sans être française peut-elle bénéficier de cette solidarité ?',
  ],
  allocations: [
    passage('livre_hug', 'ouverture', '[…] on peut détruire la misère.'),
    'Hugo fixe un objectif aux législateurs. Si l’on mesure le projet du RN à la réduction de la pauvreté des enfants, comment justifier que deux familles ayant les mêmes besoins reçoivent une aide différente selon la nationalité des parents ?',
  ],
  rsa: [
    passage(
      'livre_hug',
      'exemple de l’homme de lettres',
      '[…] la misère n’épargne pas plus les professions libérales que les professions manuelles […]',
    ),
    'Hugo raconte la mort d’un homme qui travaillait. Le RN propose de compter les années de travail pour ouvrir un droit au RSA. Ce critère mesure un parcours professionnel passé. Que dit-il des ressources qui restent aujourd’hui pour vivre ?',
  ],
  logement: [
    passage(
      'livre_ar6',
      'sur l’information factuelle',
      'La liberté d’opinion est une farce si l’information factuelle n’est pas garantie […]',
      'Freedom of opinion is a farce unless factual information is guaranteed',
    ),
    'Pour juger cet amendement, il faut avoir accès à deux textes. La préférence nationale figure dans l’argumentaire. Le dispositif demande une suppression. Attribuer au vote la totalité de l’argumentaire ferait disparaître le fait sur lequel doit porter le débat.',
  ],
  hlm: [
    passage(
      'livre_hug',
      'description des faubourgs de Paris',
      '[…] des familles, des familles entières, vivent pêle-mêle […]',
    ),
    'Pour rendre le mal-logement visible à l’Assemblée, Hugo décrit la promiscuité. La priorité nationale introduirait un second classement, indépendant du nombre de personnes par pièce. Le projet ne précise pas lequel l’emporterait en cas d’urgence.',
  ],
  'droit-du-sol': [
    passage(
      'livre_ren',
      'III',
      '[…] le consentement, le désir clairement exprimé de continuer la vie commune.',
    ),
    'Comment reconnaître ce désir chez une personne née et scolarisée en France ? Le droit du sol tient compte de ses années de résidence. Le projet Le Pen lui demanderait de convaincre l’administration qu’elle est assimilée. Renan n’arbitre pas entre ces procédures, il permet d’interroger ce qu’elles mesurent.',
  ],
  mayotte: [
    passage(
      'livre_pas2',
      'fragment sur la diversité des coutumes',
      'Vérité au deçà des Pyrénées, erreur au delà.',
    ),
    'Deux enfants nés en France peuvent relever de règles différentes selon l’endroit de leur naissance. À Mayotte, la durée de séjour régulier des parents entre dans le calcul. Le vote de Marine Le Pen permet de voir jusqu’où elle souhaitait pousser cette différence territoriale.',
  ],
  immigration: [
    passage(
      'livre_or2',
      'sur la mémoire politique',
      'Tout nationaliste est hanté par la croyance que le passé peut être modifié.',
      'Every nationalist is haunted by the belief that the past can be altered.',
    ),
    'Une victoire revendiquée réorganise le récit des événements. Pour éprouver celui du RN, remettons côte à côte la motion de rejet, le compromis et la censure de l’article 19. La chronologie permet de distinguer gain politique et effet juridique.',
  ],
  accord: [
    passage('livre_fa', 'vers sur le grelot', 'La difficulté fut d’attacher le grelot.'),
    'Dans la fable, l’accord sur le projet ne suffit pas à l’exécuter. Ici, une voix de majorité suffit à faire adopter une résolution. La décision de mettre fin à l’accord franco-algérien appartient encore aux autorités compétentes.',
  ],
  'aide-medicale': [
    passage(
      'livre_cam3',
      'Rieux répond à Rambert sur l’honnêteté',
      'Mais dans mon cas, je sais qu’elle consiste à faire mon métier.',
    ),
    'Rambert demande ce qu’est l’honnêteté. Rieux lui répond en médecin. Pour le soignant qui suit une maladie chronique, attendre qu’elle devienne urgente peut signifier renoncer à prévenir la crise. C’est la frontière entre suivi et urgence que la résolution soutenue par le RN laisse à définir.',
  ],
  'regroupement-familial': [
    passage(
      'livre_ben',
      'comparaison des deux libertés',
      'Le but des modernes est la sécurité dans les jouissances privées […]',
    ),
    'En 1977, le droit de rejoindre son conjoint dépendait de la renonciation à un emploi. La proposition du RN autoriserait une interdiction générale. Ces deux cas montrent comment une décision publique entre jusque dans le choix du lieu où une famille peut vivre.',
  ],
  'defenseur-droits': [
    passage(
      'livre_ar7',
      'sur l’apatridie',
      '[…] un droit d’avoir des droits […]',
      'a right to have rights',
    ),
    'Arendt étudie les apatrides. Une personne à qui la préfecture refuse un titre de séjour peut parfaitement posséder une nationalité. La question commune est celle de l’interlocuteur. Qui acceptera d’examiner sa plainte si sa protection dépend du statut même qu’elle conteste ?',
  ],
  binationaux: [
    passage(
      'livre_odg',
      'sur l’accès aux fonctions publiques',
      '[…] toutes les citoyennes et tous les citoyens, étant égaux à ses yeux, doivent être également admissibles à toutes dignités, places et emplois publics […]',
    ),
    'Olympe de Gouges conteste l’exclusion des femmes. En 2024, c’est un autre critère qui intervient entre citoyens français, la possession d’une seconde nationalité. Pourquoi celle-ci suffirait-elle à écarter une candidature avant un examen individuel ?',
  ],
  asile: [
    passage(
      'livre_ka',
      'définition de l’hospitalité',
      '[…] le droit qu’a tout étranger de ne pas être traité en ennemi dans le pays où il arrive.',
    ),
    'Kant distingue l’accueil à l’arrivée du droit de s’installer. La proposition de Marine Le Pen pose une difficulté dès la première étape. Comment une personne qui arrive en danger pourrait-elle faire connaître ce danger si le dépôt des demandes devait se faire hors du territoire ?',
  ],
  expulsion: [
    passage(
      'livre_ka',
      'limite du refus d’accueil',
      'On peut refuser de le recevoir, si l’on ne compromet point par là son existence […]',
    ),
    'Kant parle de l’arrivée d’un étranger. Une expulsion concerne une personne déjà présente. Sa réserve invite à poser une question concrète au projet d’automaticité. À quel moment les risques encourus par cette personne au retour seraient-ils examinés ?',
  ],
  retention: [
    passage(
      'livre_mon',
      'sur les limites du pouvoir',
      '[…] il faut que, par la disposition des choses, le pouvoir arrête le pouvoir.',
    ),
    'La comparaison entre les textes de 2025 et 2026 donne un contenu précis au verbe « arrêter ». Après la censure du Conseil constitutionnel, le législateur a ajouté notamment l’exigence d’une menace actuelle particulièrement grave.',
  ],
  'tests-discrimination': [
    passage('livre_sci', 'sur la méthode expérimentale', 'Le savant doit ordonner […]'),
    'Un CV resté sans réponse ne révèle pas à lui seul pourquoi il a été écarté. Les tests rejetés par les députés RN visent à organiser la comparaison de candidatures pour isoler un facteur possible de discrimination.',
  ],
  'antisemitisme-universite': [
    passage(
      'livre_drey',
      'ouverture, affaire Dreyfus',
      'Mon devoir est de parler, je ne veux pas être complice.',
    ),
    'Zola choisit de signer publiquement une accusation et d’en courir le risque. Le dispositif voté par le RN permet au contraire aux témoins de conserver l’anonymat. Deux situations où le coût personnel de la parole détermine ce qui pourra être signalé.',
  ],
  chudeau: [
    passage(
      'livre_arta',
      'article VI',
      'Tous les Citoyens étant égaux à ses yeux, sont également admissibles à toutes dignités, places et emplois publics […]',
    ),
    'Roger Chudeau propose de fermer les fonctions ministérielles à des personnes qui possèdent la citoyenneté française. La question est de savoir pourquoi une nationalité supplémentaire modifierait leur aptitude. Marine Le Pen a désavoué cette proposition.',
  ],
  souverainete: [
    passage(
      'livre_arta',
      'article XVI',
      'Toute Société dans laquelle la garantie des Droits n’est pas assurée, ni la séparation des Pouvoirs déterminée, n’a point de Constitution.',
    ),
    'L’amendement de Marine Le Pen invoque la suprématie de la Constitution. L’article XVI invite à examiner aussi les garanties qu’elle organise. Quel juge déciderait qu’une décision internationale doit être écartée, et quel recours conserverait le justiciable ?',
  ],
  'marine-prieres': [
    passage(
      'livre_mth',
      'passage sur les usages du pays',
      '[…] chacun appelle barbarie ce qui n’est pas de son usage […]',
    ),
    'Montaigne nous invite à regarder qui choisit les mots. En comparant des prières de rue à une occupation, Marine Le Pen donne aux fidèles le rôle d’une puissance étrangère. Que sait-on pourtant de leur nationalité à la seule vue de leur pratique religieuse ?',
  ],
  'marine-ebola': [
    passage(
      'livre_or4',
      'sur les lieux communs de la prose politique',
      '[…] le concret se dissout dans l’abstrait […]',
      'the concrete melts into the abstract',
    ),
    'Dans « régler ça », le pronom fait disparaître les personnes qu’une épidémie pourrait tuer. Marine Le Pen explique que son père parlait de démographie. Remplacer « ça » par « la démographie » laisse entière la question de ce que signifie ici « régler ».',
  ],
  fournas: [
    passage(
      'livre_ka',
      'ouverture de la discussion sur l’hospitalité',
      '[…] il ne s’agit pas de philanthropie, mais de droit […]',
    ),
    'Grégoire de Fournas dit avoir visé le navire. Prenons cette explication au sérieux. Même adressé à un bateau, l’ordre de repartir engage le sort des 234 personnes à bord. Quels droits chacune pourrait-elle faire valoir avant le retour demandé ?',
  ],
  musulmans: [
    passage(
      'livre_ren',
      'II, troisième critère examiné',
      'La religion ne saurait non plus offrir une base suffisante à l’établissement d’une nationalité moderne.',
    ),
    'Renan envisage la possibilité d’appartenir à une même nation sans partager une foi. Quand Jean-Marie Le Pen oppose les musulmans aux Français, où place-t-il un citoyen français de confession musulmane ?',
  ],
  grenon: [
    eco5,
    'La formule « n’ont pas leur place » change la question posée. Au lieu de discuter les décisions de responsables politiques, elle fait de leur appartenance supposée à un groupe la raison de contester leur présence au pouvoir.',
  ],
  jacobelli: [
    passage(
      'livre_or4',
      'première des quatre questions de l’écrivain',
      'Qu’est-ce que j’essaie de dire ?',
      'What am I trying to say?',
    ),
    'Appliquons la question au mot « racaille ». Quelle décision de Belkhir Belhaddad Laurent Jacobelli critique-t-il par ce terme ? L’invective vise la personne. Établir que l’injure visait son origine supposée exige des preuves supplémentaires, comme le montre la relaxe sur ce point.',
  ],
  odoul: [
    passage(
      'livre_arta',
      'article X',
      'Nul ne doit être inquiété pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l’ordre public établi par la Loi.',
    ),
    'Julien Odoul réclame le retrait du voile d’une accompagnatrice. L’article X invite à regarder la scène dans l’ordre inverse. Avant son intervention, quel trouble la présence de cette mère dans le public avait-elle causé ?',
  ],
  'marine-fournee': [
    passage(
      'livre_or4',
      'début du paragraphe « But if thought »',
      '[…] la langue peut aussi corrompre la pensée.',
      'language can also corrupt thought.',
    ),
    'Marine Le Pen se prononce sur ce que son père aurait voulu dire. Orwell invite à suivre aussi l’autre direction. Quand le nom de Patrick Bruel précède le mot « fournée », quelle association historique la phrase suggère-t-elle à ceux qui l’entendent ?',
  ],
  'marine-detail': [
    passage(
      'livre_ar6',
      'sur la légitimité des opinions',
      '[…] tant qu’elles respectent la vérité de fait.',
      'as long as they respect factual truth.',
    ),
    'Arendt parle ici des opinions. En 2009, Marine Le Pen défend son père en rappelant qu’il n’a pas nié l’existence des chambres à gaz. Reconnaître leur existence suffit-il à rendre compte de leur place dans l’extermination des Juifs ? C’est sur cette place que porte le mot « détail ».',
  ],
  'chambres-a-gaz': [
    passage(
      'livre_camfr',
      'les deux engagements de l’écrivain',
      '[…] le refus de mentir sur ce que l’on sait […]',
    ),
    'Camus lie l’exigence de vérité aux connaissances dont on dispose. L’histoire de la destruction des Juifs d’Europe permet de mesurer ce que le mot « détail » minimise. Les chambres à gaz furent un instrument central de cette extermination.',
  ],
  'marine-vel-hiv': [
    passage(
      'livre_ar3',
      'sur l’Allemagne d’après-guerre',
      'Quand tous sont coupables, personne ne l’est.',
      'Where all are guilty, nobody is.',
    ),
    'Arendt s’élève contre une culpabilité indistincte qui efface les auteurs des actes. Pour la rafle du Vél’ d’Hiv, on peut nommer les administrations françaises qui ont arrêté les familles. Reconnaître cette responsabilité de l’État engage-t-il la culpabilité de chaque Français ? La distinction éclaire le désaccord entre Marine Le Pen et Jacques Chirac.',
  ],
  'octobre-1961': [
    passage(
      'livre_camfr',
      'paragraphe « Le rôle de l’écrivain »',
      '[…] il est au service de ceux qui la subissent.',
    ),
    '« Il », c’est l’écrivain. Ce que les autres subissent, c’est l’histoire. Relisons ainsi la résolution à laquelle onze députés RN se sont opposés. Pour les familles des Algériens tués le 17 octobre 1961, que change le fait que l’Assemblée désigne nommément le préfet Maurice Papon ?',
  ],
  parmentier: [
    passage(
      'livre_blo',
      'conclusion sur la naissance des rumeurs',
      'Une fausse nouvelle naît toujours de représentations collectives qui préexistent à sa naissance […]',
    ),
    'Bloch étudie les rumeurs de guerre. La formule « lobby juif » mobilise elle aussi une représentation préalable. Elle prête à des personnes très différentes un intérêt commun et une capacité d’action concertée sur la seule foi d’une appartenance supposée.',
  ],
  'facebook-rn': [
    passage(
      'livre_ar3',
      'définition de la culpabilité',
      'Elle se rapporte à un acte, non à des intentions ou à des actes possibles.',
      'It refers to an act, not to intentions or potentialities.',
    ),
    '« Elle » désigne la culpabilité. L’enquête identifie 34 élus parmi les membres de groupes Facebook. Pour attribuer un propos raciste à l’un d’eux, il faudrait encore retrouver son intervention. Une liste de membres ne dit même pas qui a lu le message.',
  ],
  'administrateurs-facebook': [
    io,
    'Un membre isolé peut craindre de protester. Les administrateurs, eux, disposent de moyens de modération. Pour apprécier leur responsabilité, il faut rechercher à quel moment ils ont eu connaissance des messages et ce qu’ils ont fait ensuite.',
  ],
  'cadres-rn': [
    passage(
      'livre_sci',
      'ouverture du chapitre',
      '[…] une accumulation de faits n’est pas plus une science qu’un tas de pierres n’est une maison.',
    ),
    'Que comptent les 127 notices ? Un propos signé, une décision de recrutement et une relation avec un tiers engagent des responsabilités différentes. Les réunir dans un même recensement ne permet pas de calculer la proportion de cadres ayant personnellement tenu des propos racistes.',
  ],
  'instances-rn': [
    passage(
      'livre_ben',
      'conclusion sur le système représentatif',
      '[…] exercer une surveillance active et constante sur leurs représentants […]',
    ),
    'Constant s’adresse aux citoyens qui délèguent le pouvoir. Le bureau d’un parti a une autre fonction. Pour savoir ce que les huit noms relevés parmi onze membres changent à la conduite du RN, il faut rechercher qui a proposé, validé ou maintenu chaque investiture.',
  ],
  'direction-2027': [
    passage(
      'livre_la',
      'passage sur le dressage des chevaux',
      '[…] la première raison de la servitude volontaire, c’est la coutume […]',
    ),
    'Comment un message violent peut-il finir par sembler ordinaire ? Dans ce groupe, les 64 réactions positives sont visibles à côté du message. Les objections silencieuses n’y laissent aucune trace. Rien ne permet d’attribuer ces réactions aux députés sur la seule base de leur inscription.',
  ],
  barjols: [
    passage('livre_wolf', 'dernière accusation du loup', 'C’est donc quelqu’un des tiens […]'),
    'Le loup change de coupable chaque fois que l’agneau répond. La fable met en garde contre le même raccourci dans la lecture de cette enquête. L’inscription de sept responsables RN dans le groupe ne permet d’attribuer à aucun d’eux les actes d’un autre membre.',
  ],
  'france-avec-bardella': [
    passage(
      'livre_bea',
      'acte V, scène III, monologue de Figaro',
      '[…] sans la liberté de blâmer, il n’est point d’éloge flatteur […]',
    ),
    'Si les critiques sont écartés, que vaut l’unanimité des soutiens qui restent ? Selon Les Jours, un désaccord politique pouvait valoir une exclusion rapide du groupe alors que des propos racistes restaient visibles. Figaro invite à lire ensemble ces deux choix de modération.',
  ],
  'resistance-patriote': [
    passage(
      'livre_vol',
      'dernier paragraphe',
      'Puissent tous les hommes se souvenir qu’ils sont frères !',
    ),
    'Voltaire choisit la forme d’une prière pour inclure ceux qui prient autrement. À l’entrée du groupe Résistance patriote, on demande aux candidats leur opinion sur l’islam. Quelles réponses ouvrent la porte ? Les injures relevées à l’intérieur donnent du poids à la question sans révéler les critères des administrateurs.',
  ],
  sanchez: [
    passage(
      'livre_fa',
      'deux derniers vers',
      'Est-il besoin d’exécuter ? L’on ne rencontre plus personne.',
    ),
    'Les rats savent quelle mesure prendre, mais personne ne veut s’en charger. Sur la page de Julien Sanchez, supprimer un commentaire suppose de l’avoir repéré et de pouvoir intervenir. Le délai entre la publication et le retrait permet de comprendre pourquoi les juges se sont intéressés à la modération effective.',
  ],
  lioret: [
    passage(
      'livre_ar7',
      'sur l’appartenance à une communauté politique',
      '[…] un cadre où chacun est jugé sur ses actes et ses opinions […]',
      'a framework where one is judged by one’s actions and opinions',
    ),
    'Arendt décrit ce que les apatrides ont perdu. Retenons ici son critère du jugement individuel. Pour connaître les opinions de René Lioret, ses propres publications ont une valeur que les messages d’autres membres du groupe n’ont pas.',
  ],
  'bardella-messenger': [
    passage(
      'livre_blo',
      'discussion de la critique du témoignage',
      '[…] sur quels points un témoin sincère et qui pense dire vrai mérite-t-il d’être cru ?',
    ),
    'Bloch cherche ce qu’un témoin peut savoir de première main. Ici, séparer deux questions permet de lire l’enquête du Monde malgré la contestation. Quels mots apparaissent dans les échanges conservés ? Quelles pièces permettent d’identifier la personne qui a écrit le message ?',
  ],
  'legislatives-2024': [
    passage(
      'livre_sou',
      'dernier mouvement du discours',
      'Le courage c’est de chercher la vérité et de la dire […]',
    ),
    'La difficulté tient ici au verbe « chercher ». Le RN invoque le calendrier de la dissolution. Pour tester cette explication, on peut comparer les dates des auditions et celles des premières alertes. Quels éléments le parti pouvait-il déjà connaître lorsqu’il a investi chaque candidat ?',
  ],
  'municipales-2026': [
    passage('livre_fa', 'vers précédant la morale finale', 'La cour en conseillers foisonne […]'),
    'Dans la fable, les conseillers s’accordent sur une précaution qui reste à prendre. Le RN annonce un contrôle des réseaux sociaux. Parmi les publications signalées, lesquelles étaient déjà accessibles à la date du contrôle, et qui pouvait alors écarter une candidature ?',
  ],
  macullo: [
    passage(
      'livre_ren',
      'III, conclusion de la conférence',
      'L’homme n’est esclave ni de sa race, ni de sa langue, ni de sa religion […]',
    ),
    'Renan récuse l’idée qu’un trait culturel suffise à fixer l’appartenance nationale. En classant des prénoms selon leur consonance, Quentin Macullo fait apparaître des étrangers là où le bulletin ne donne que des noms.',
  ],
  pugnac: [
    passage(
      'livre_berg',
      'chap. I, section I, troisième observation',
      'Notre rire est toujours le rire d’un groupe.',
    ),
    'Le candidat invoque la légèreté. Bergson déplace l’attention vers le public de la plaisanterie. Qui est invité à rire avec le candidat et qui revient, de publication en publication, dans le rôle de la cible ?',
  ],
  gnaedig: [
    passage(
      'livre_sou',
      'passage sur les fautes personnelles',
      'Le courage c’est de dominer ses propres fautes, d’en souffrir, mais de n’en pas être accablé […]',
    ),
    'Laurent Gnaedig présente ses excuses le soir même. Le RN l’exclut environ deux mois après. La distinction de Jaurès entre éprouver le poids d’une faute et la surmonter invite à relire le communiqué. Que corrige-t-il de l’appréciation portée sur les propos de Jean-Marie Le Pen ?',
  ],
  daoudi: [
    passage('livre_mon', 'passage sur les limites du pouvoir', '[…] la vertu même a besoin de limites.'),
    'Montesquieu se méfie des garanties qui reposent sur les seules qualités des personnes. Dans le Calvados, le RN retire l’investiture après la diffusion du cliché. De quel moyen de contrôle disposait-il avant le premier tour pour examiner les candidatures ?',
  ],
  gollnisch: [
    passage(
      'livre_or3',
      'dernier paragraphe',
      'Si la liberté a le moindre sens, c’est le droit de dire aux gens ce qu’ils ne veulent pas entendre.',
      'If liberty means anything at all it means the right to tell people what they do not want to hear.',
    ),
    'Le souci d’Orwell de rendre publics les faits embarrassants oblige aussi celui qui critique le FN. Un récit arrêté à la condamnation de 2008 laisserait le lecteur dans l’erreur. En 2009, la Cour de cassation l’a annulée sans renvoi.',
  ],
  jalkh: [
    passage(
      'livre_or2',
      'passage sur les réécritures du passé',
      '[…] des citations arrachées à leur contexte […]',
      'quotations removed from their context',
    ),
    'Orwell décrit une manipulation délibérée. Sans prêter cette intention au journaliste, replaçons l’extrait dans l’entretien. Jalkh rapporte les paroles d’un tiers. La Cour de cassation, elle, examine la base factuelle du travail journalistique. Confondre ces deux niveaux changerait le sens de l’arrêt.',
  ],
  perpignan: [
    passage(
      'livre_roch',
      'maxime CCXLVII',
      'La fidélité qui paroît en la plupart des hommes n’est qu’une invention de l’amour-propre, pour attirer la confiance […]',
    ),
    'La Rochefoucauld se demande ce que l’affichage d’une vertu fait croire à celui qui la lit. Ici, à qui va la fidélité proclamée ? C’est en rapprochant la phrase complète du tatouage de la devise de la SS qu’on saisit la portée historique de ces mots.',
  ],
}
