import type { Ref } from './archive'

export const extraits = {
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
    pax,
    'En 1972, que fait Ordre nouveau pour élargir son audience ? Le choix de lancer un front électoral renseigne sur sa stratégie. La composition de ce premier rassemblement ne suffit pas à définir le RN actuel.',
  ],
  heritage: [
    pax,
    'Face à une déclaration aussi générale que « j’assume tout », deux décisions permettent de préciser ce que recouvre l’héritage. Le FN exclut son fondateur en 2015 et conserve son emblème au moment de changer de nom.',
  ],
  'changement-de-nom': [
    pax,
    'Le changement de nom est un acte réel. Pour savoir ce qu’il change dans la vie d’une famille, il faut lui comparer un autre acte, la publication en 2024 d’un programme qui réserve les allocations familiales aux Français.',
  ],
  'marine-le-pen': [
    pax,
    'Les fonctions occupées par Marine Le Pen disent ce qu’elle pouvait décider. La proposition constitutionnelle qu’elle signe en janvier 2024 permet de lire ce qu’elle a choisi de défendre elle-même.',
  ],
  emploi: [
    mudde,
    'Mudde décrit ici le nativisme dans sa version la plus exclusive. Le RN propose une préférence plus circonscrite. Les deux candidats ont le droit de travailler, mais une fois leurs mérites jugés égaux, l’appartenance nationale déciderait de l’embauche.',
  ],
  classement: [
    mudde,
    'C’est la définition du nativisme étudié par Mudde. Elle invite à regarder comment un parti définit la nation. Le Conseil d’État devait, lui, apprécier le classement retenu pour une élection. Ces deux démarches ne produisent pas le même type de preuve.',
  ],
  preference: [
    pax,
    'Pour comparer le FN au RN, suivons une même opération dans le temps. Qui toucherait la prestation ? Cette question fait apparaître ce que la nouvelle appellation de « priorité » conserve de l’ancienne préférence nationale.',
  ],
  allocations: [
    toc,
    'Une majorité pourrait approuver la condition de nationalité. Il resterait à justifier devant deux enfants aux mêmes besoins pourquoi le passeport de leurs parents doit déterminer la différence de soutien public.',
  ],
  rsa: [
    pax,
    'Compter les années de travail produit un effet différent d’une exclusion permanente. La comparaison entre le RMI de 1991 et le RSA de 2024 montre à la fois la persistance d’un traitement distinct et la modification de son critère.',
  ],
  logement: [
    pax,
    'Ici, le geste parlementaire et sa justification méritent deux lectures. Le texte de l’amendement demande une suppression. C’est dans les motifs que les députés exposent la condition de séjour qu’ils préféreraient appliquer.',
  ],
  hlm: [
    mudde,
    'Mudde définit le nativisme par un idéal d’exclusivité. Dans le projet du RN, la restriction prendrait une autre forme. Un ménage étranger resterait éligible mais pourrait attendre davantage parce que des nationaux passeraient devant lui.',
  ],
  'droit-du-sol': [
    mudde,
    'Mudde décrit une conception de la nation fondée sur l’origine. Le projet de Marine Le Pen privilégie la filiation. Il laisse ouverte la naturalisation, mais grandir en France ne suffirait plus pour acquérir la nationalité de plein droit.',
  ],
  mayotte: [
    pax,
    'L’amendement et le vote final répondent à deux questions différentes. Le premier montre que Marine Le Pen souhaite la suppression du droit du sol à Mayotte. Le second indique le compromis plus limité qu’elle accepte après le rejet de cette suppression.',
  ],
  immigration: [
    pax,
    'Si l’on ne retenait que la victoire revendiquée, on manquerait les deux motions de rejet. Suivre la version du texte à chaque scrutin permet de comprendre comment des députés RN ont pu voter le rejet puis l’adoption en huit jours.',
  ],
  accord: [
    pax,
    'Pour mesurer le résultat obtenu, regardons le pouvoir que l’Assemblée a exercé. Elle a demandé une dénonciation. Les 185 voix favorables n’ont pas, par elles-mêmes, mis fin à l’accord.',
  ],
  'aide-medicale': [
    toc,
    'La résolution donne une voix aux parlementaires qui veulent restreindre les soins. L’expérience de pensée de Tocqueville invite à adopter le point de vue du malade dont le traitement est nécessaire mais jugé non urgent. Comment pourrait-il faire réexaminer cette décision ?',
  ],
  'regroupement-familial': [
    toc,
    'L’arrêt de 1978 illustre la possibilité de contester une restriction décidée par les gouvernants. Inscrire dans la Constitution la faculté d’interdire le regroupement familial modifierait précisément le cadre dans lequel le juge examine la règle.',
  ],
  'defenseur-droits': [
    toc,
    'Si la décision contestée est un refus de séjour, faire du séjour autorisé une condition de protection risque de fermer le recours au moment où il est utile. D’où l’importance de la tension entre les deux phrases de l’article 71-1 proposé.',
  ],
  binationaux: [
    toc,
    'Le nombre restreint de postes annoncé pendant la campagne n’est pas garanti par le texte constitutionnel. Pour le citoyen binational, la question est de savoir quelles limites s’imposeraient aussi à une future majorité qui voudrait étendre la liste.',
  ],
  asile: [
    toc,
    'Une voie de recours peut rester inscrite dans le droit et devenir difficile à exercer. Que ferait une personne déjà en France si elle devait quitter le pays pour demander sa protection ? Le texte proposé ne précise pas son parcours.',
  ],
  expulsion: [
    toc,
    'L’obligation d’expulser aurait réduit la marge d’appréciation de l’administration. Une décision plus prévisible peut néanmoins être injuste si elle traite de la même façon des situations individuelles très différentes.',
  ],
  retention: [
    toc,
    'La censure de 2025 montre à quoi sert un regard indépendant après le vote. Le texte de 2026 exige de caractériser la menace actuelle, alors que certaines condamnations passées auraient suffi dans le premier texte.',
  ],
  'tests-discrimination': [
    pax,
    'Le scrutin final ne porte aucun vote au nom de Marine Le Pen. Les votes article par article révèlent pourtant trois oppositions au dispositif. La précision change ce que l’on peut lui attribuer.',
  ],
  'antisemitisme-universite': [
    pax,
    'Prendre les actes au sérieux impose aussi de conserver ceux qui nuancent une hypothèse. Les voix RN en faveur du signalement à l’université contredisent celle d’un rejet systématique des politiques antidiscriminatoires.',
  ],
  chudeau: [
    toc,
    'Un citoyen peut être minoritaire par une particularité de son état civil, ici la double nationalité. La proposition personnelle de Roger Chudeau soulève la question des limites à la capacité de lui fermer une fonction. Marine Le Pen l’a désavouée sur ce point.',
  ],
  souverainete: [
    eco,
    'Le seuil décrit par Eco est exigeant. Demander à un juge de faire prévaloir une norme nationale ne signifie pas que le RN traite tout désaccord en trahison. Il faudrait établir ce que deviendrait la liberté du juge de lui donner tort.',
  ],
  'marine-prieres': [
    eco5,
    'Qui devient étranger dans le récit ? Parler d’Occupation à propos de prières dans la rue place les fidèles dans le rôle de ceux qui envahissent un pays, quelle que soit leur nationalité. La relaxe de Marine Le Pen reste acquise dans le jugement rapporté ici.',
  ],
  'marine-ebola': [
    kle,
    'Dans « régler ça », le pronom fait disparaître les personnes qu’une épidémie pourrait tuer. La défense de Marine Le Pen porte sur ce que désigne « ça ». Elle laisse de côté l’effet produit par le verbe « régler ».',
  ],
  fournas: [
    kle,
    'Le singulier et le pluriel s’entendent de la même façon dans cette interruption. Mais pourquoi choisir l’Afrique comme destination ? C’est ce présupposé que la réponse de Carlos Martens Bilongo invite à examiner, même dans la version défendue par Grégoire de Fournas.',
  ],
  musulmans: [
    eco5,
    'En opposant les musulmans aux Français, la formule de Jean-Marie Le Pen fait disparaître les citoyens qui sont les deux à la fois. C’est par cette opposition que des habitants du pays peuvent être présentés comme des intrus.',
  ],
  grenon: [
    eco5,
    'La formule « n’ont pas leur place » change la question posée. Au lieu de discuter les décisions de responsables politiques, elle fait de leur appartenance supposée à un groupe la raison de contester leur présence au pouvoir.',
  ],
  jacobelli: [
    kle,
    'Traiter un collègue de « racaille » déplace le débat vers la valeur de la personne. Le sens social d’un mot et les preuves exigées pour retenir une injure liée à l’origine sont deux questions distinctes. Sur ce chef, le tribunal a relaxé Jacobelli.',
  ],
  odoul: [
    eco5,
    'Demander à une mère accompagnatrice de retirer son voile fait de sa tenue la question centrale de sa présence dans l’assemblée. Qui est tenu de se justifier pour pouvoir assister à une séance publique ?',
  ],
  'marine-fournee': [
    kle,
    '« Fournée » appartient au vocabulaire courant. C’est la proximité avec le nom de Patrick Bruel qui lui donne ici une résonance historique. Défendre l’intention du locuteur, comme le fait Marine Le Pen, laisse ouverte la question de ce que le public entend.',
  ],
  'marine-detail': [
    kle,
    'Il suffit du mot « détail » pour changer l’importance attribuée à un fait sans nier son existence. La défense de Marine Le Pen en 2009 répond à la question de l’existence des chambres à gaz. Elle ne règle pas celle de la minimisation de leur rôle.',
  ],
  'chambres-a-gaz': [
    kle,
    'Dans le propos de Jean-Marie Le Pen, le mot « détail » opère un classement. Il indique ce qui serait secondaire dans le récit de la guerre. C’est précisément la place accordée aux chambres à gaz dans l’extermination que les juges ont examinée.',
  ],
  'marine-vel-hiv': [
    kle,
    'Dans la réponse de Marine Le Pen, « France » désigne la France libre. Chez Jacques Chirac, le mot engage aussi le pays dont les administrations ont participé aux arrestations. Changer le sens du sujet change la responsabilité dont on peut rendre compte.',
  ],
  'octobre-1961': [
    kle,
    'La catégorie administrative « Français musulmans d’Algérie » désignait les personnes visées par le couvre-feu. Relire cette expression permet de voir ce qui disparaît quand le débat porte seulement sur les motivations du FLN.',
  ],
  parmentier: [
    kle,
    'La formule « lobby juif » réunit en un acteur unique des personnes qui peuvent avoir des intérêts opposés. La discussion sur l’ancienneté des écrits de Caroline Parmentier laisse ouverte la question du stéréotype que cette expression véhicule.',
  ],
  'facebook-rn': [
    io2,
    'Bérenger éprouve le désir d’imiter ceux qui l’entourent avant de leur résister. Cette hésitation aide à formuler une question que la liste des 34 élus ne tranche pas. Qui a approuvé, qui a protesté et qui ignorait ce qui se publiait ?',
  ],
  'administrateurs-facebook': [
    io,
    'Un membre isolé peut craindre de protester. Les administrateurs, eux, disposent de moyens de modération. Pour apprécier leur responsabilité, il faut rechercher à quel moment ils ont eu connaissance des messages et ce qu’ils ont fait ensuite.',
  ],
  'cadres-rn': [
    pax,
    'Que recouvrent les 127 notices ? Un propos signé, une décision de recrutement et une relation avec un tiers engagent des responsabilités différentes. Il faut revenir aux actes de chaque personne avant de qualifier sa conduite.',
  ],
  'instances-rn': [
    pax,
    'Le nombre de responsables cités dans une instance dit où regarder. Pour comprendre l’action de cette instance, il faudrait encore identifier les décisions prises en commun et le rôle de chacun dans ces décisions.',
  ],
  'direction-2027': [
    io2,
    'Les 64 réactions positives sont visibles par les autres membres. Les désaccords restés silencieux ne se comptent pas. Cet écart peut créer une impression de consensus sans que l’on sache ce que les quinze élus ont vu ou pensé.',
  ],
  barjols: [
    pax,
    'Le nom d’un compte dans le groupe des Barjols permet de documenter une inscription. Pour établir une participation aux activités du groupe, il faudrait identifier des interventions ou des décisions attribuables à la personne.',
  ],
  'france-avec-bardella': [
    eco,
    'Selon Les Jours, un désaccord politique pouvait entraîner une exclusion rapide alors que des messages racistes restaient visibles. Cette différence de traitement révèle quelle parole les modérateurs jugeaient intolérable dans les cas observés.',
  ],
  'resistance-patriote': [
    eco5,
    'Le questionnaire demande aux nouveaux membres ce qu’ils pensent de l’islam. Rapprochée des injures relevées, cette question invite à examiner comment se dessine la frontière du groupe. Elle ne dit pas ce que les six parlementaires ont répondu.',
  ],
  sanchez: [
    io,
    'La pièce s’intéresse au prix d’un refus public. Sur la page de Julien Sanchez, une autre question s’ajoute à celle du silence. Qui disposait du pouvoir de retirer les commentaires, et dans quel délai ?',
  ],
  lioret: [
    pax,
    'Les publications attribuées à René Lioret et sa présence dans un groupe ne renseignent pas au même degré sur ses convictions. Ses propres écrits permettent une analyse que la seule liste des membres ne permettrait pas.',
  ],
  'bardella-messenger': [
    kle,
    'Le message publié associe les banques à un groupe supposé agir de concert. On peut décrire ce mécanisme de langage sans trancher la question contestée de l’auteur du message. Celle-ci demande des preuves distinctes.',
  ],
  'legislatives-2024': [
    pax,
    'Le RN invoque le calendrier de la dissolution. Les dates des auditions de candidats permettent de tester cette explication concrètement, circonscription par circonscription.',
  ],
  'municipales-2026': [
    pax,
    'Pour savoir ce que change le contrôle annoncé des réseaux sociaux, suivons le sort des candidatures après un signalement. Les retraits d’investiture et les reconductions sont ici plus instructifs qu’un total de noms.',
  ],
  macullo: [
    eco5,
    'En classant des prénoms selon leur consonance, Quentin Macullo fait apparaître des étrangers là où le bulletin ne donne que des noms. Le retrait de son investiture par le RN fait aussi partie de l’histoire.',
  ],
  pugnac: [
    kle,
    'Le candidat invoque la légèreté. La question que pose la répétition de ces plaisanteries est de savoir qui revient dans le rôle de la cible et ce que le public finit par trouver ordinaire.',
  ],
  gnaedig: [
    kle,
    'Le mot « détail » circule une seconde fois lorsque le candidat commente la formule du fondateur. La question devient alors celle des expressions qu’un représentant du RN considère encore comme défendables en 2024.',
  ],
  daoudi: [
    pax,
    'Une photographie ne reconstitue pas à elle seule une trajectoire politique. Le retrait de l’investiture, lui, permet de dater une décision concrète du parti après la publication de l’image.',
  ],
  gollnisch: [
    pax,
    'Un examen des actes oblige aussi à suivre la procédure jusqu’à son terme. Citer la condamnation de 2008 sans son annulation en 2009 donnerait une image fausse du dossier de Bruno Gollnisch.',
  ],
  jalkh: [
    kle,
    'Une citation change de sens lorsqu’on perd la trace de celui qui parle. Dans cet entretien, il faut distinguer la phrase rapportée, les mots de Jalkh et le commentaire du journaliste qui republie le passage.',
  ],
  perpignan: [
    kle,
    '« Honneur » et « fidélité » peuvent sembler anodins séparément. C’est leur réunion dans une devise historiquement identifiable qui donne au tatouage sa signification. L’histoire d’une formule fait partie de ce qu’on lit.',
  ],
}
