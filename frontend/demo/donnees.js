// Données inventées, pour voir et tester l’interface sans back end (npm run demo). Rien d’ici ne part en production.
// Les vraies données viennent de la base. Chapitres et durées ne sont pas repris des programmes officiels.

// Clips de démonstration externes, réutilisés sans lien avec le sujet des leçons.
const videosDemo = {
  fleur: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  vendredi: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
  arbre: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
  rien: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_2MB.mp4',
}

// Une leçon : [titre, durée en secondes, part déjà vue (0 à 1), miniature, enregistrée, description, URL vidéo]
export const programme3e = {
  Mathématiques: [
    { titre: 'Nombres réels et racines carrées', lecons: [
      [null, 370, 1],
      [null, 465, 1],
      [null, 510, 1],
      [null, 540, 1],
      [null, 680, 1],
    ] },
    { titre: 'Calcul littéral', lecons: [
      [null, 440, 1],
      [null, 485, 1],
      [null, 400, 1],
      [null, 555, 1],
      [null, 530, 1],
      [null, 725, 1],
    ] },
    { titre: 'Équations et inéquations', lecons: [
      ['Mettre un problème en équation', 480, 1],
      ['Résoudre une équation', 550, 1],
      ['Équation produit nul', 455, 1],
      ['Résoudre une inéquation', 505, 1, 'inequation', false, 'Tu isoles x, puis tu représentes les solutions sur une droite graduée.'],
      ['Exercice type BEPC', 750, 0, 'exercice-bepc'],
    ] },
    { titre: 'Propriété de Thalès', lecons: [
      ['Reconnaître une configuration de Thalès', 408, 1, 'thales-configuration', false, 'Deux droites qui se coupent, deux droites parallèles : tu apprends à les repérer dans une figure.'],
      ['Calculer une longueur', 575, 0.4383, 'thales-longueur', false, 'Tu écris les trois rapports égaux, tu gardes les deux utiles, puis tu calcules la longueur qui manque.'],
      ['La réciproque', 500, 0, 'thales-reciproque', true, 'Tu vérifies les alignements, puis tu compares les rapports de longueurs correspondants. Lorsqu’ils sont égaux dans le bon ordre, tu peux utiliser la réciproque du théorème de Thalès pour démontrer que deux droites sont parallèles. La leçon t’aide aussi à présenter une justification claire.', videosDemo.arbre],
      ['Agrandissement et réduction', 425, 0, 'agrandissement-reduction', false, 'Tu étudies comment un coefficient transforme une figure en agrandissement ou en réduction. En comparant les longueurs correspondantes, tu peux prévoir ce qui change pour les dimensions et les aires, et ce qui reste identique pour les angles. Des exemples t’aident à interpréter le rapport choisi.', videosDemo.arbre],
      ['Exercice type BEPC', 760, 0, 'exercice-bepc', false, 'Un sujet complet corrigé pas à pas, avec la rédaction attendue.'],
    ] },
    { titre: 'Triangle rectangle et trigonométrie', lecons: [
      ['Rappel : Pythagore', 435, 0],
      ['Sinus, cosinus, tangente', 615, 0, 'trigonometrie', true, 'Tu nommes les côtés par rapport à un angle aigu, puis tu écris les trois rapports.'],
      ['Calculer un angle', 520, 0],
      ['Calculer un côté', 545, 0],
      ['Relations entre sinus et cosinus', 470, 0],
      ['Exercice type BEPC', 790, 0, 'exercice-bepc'],
    ] },
    { titre: 'Angles inscrits', lecons: [
      [null, 415, 0],
      [null, 490, 0],
      [null, 560, 0],
    ] },
    { titre: 'Vecteurs et coordonnées', lecons: [
      [null, 425, 0],
      [null, 510, 0],
      [null, 565, 0],
      [null, 495, 0],
      [null, 720, 0],
    ] },
    { titre: 'Statistiques', lecons: [
      [null, 390, 0],
      [null, 470, 0],
      [null, 485, 0],
      [null, 645, 0],
    ] },
  ],
  'Physique-Chimie': [
    { titre: 'Masse, poids et forces', lecons: [
      [null, 400, 1],
      [null, 495, 1],
      [null, 545, 1],
      [null, 630, 1],
    ] },
    { titre: 'Le courant électrique', lecons: [
      ['Le circuit simple', 420, 1],
      ['Mesurer l’intensité', 500, 1, 'intensite', false, 'Où placer l’ampèremètre dans le circuit et comment lire le bon calibre.'],
      ['Mesurer la tension', 405, 0],
      ['La loi d’Ohm', 525, 0, 'loi-ohm', true, 'Tu relies la tension U, l’intensité I et la résistance R grâce à la formule U = R × I. Tu apprends à choisir la grandeur à calculer, à isoler l’inconnue et à vérifier les unités avant de donner le résultat. Les exemples montrent comment appliquer la relation à des situations de circuit.', videosDemo.vendredi],
      ['Exercice type BEPC', 690, 0, 'exercice-bepc'],
    ] },
    { titre: 'L’énergie électrique', lecons: [
      [null, 450, 0],
      [null, 480, 0],
      [null, 585, 0],
    ] },
    { titre: 'Les réactions chimiques', lecons: [
      [null, 410, 0],
      [null, 550, 0],
      [null, 515, 0],
      [null, 440, 0],
    ] },
    { titre: 'Acides et bases', lecons: [
      [null, 430, 0],
      [null, 505, 0],
      [null, 605, 0],
    ] },
  ],
  SVT: [
    { titre: 'La cellule', lecons: [
      ['Les parties d’une cellule', 470, 0.7021, 'cellule', false, 'Membrane, cytoplasme, noyau : à quoi sert chaque partie et comment la reconnaître au microscope.'],
      ['La mitose', 550, 0, 'mitose', false, 'Après la copie de l’ADN, la cellule répartit ses chromosomes et se divise en deux cellules filles. Tu suis les principales étapes de cette division et observes comment l’information génétique est conservée. La leçon relie la mitose à la croissance et au renouvellement des tissus.', videosDemo.fleur],
      ['ADN et chromosomes', 495, 0],
      ['Exercice type BEPC', 620, 0, 'exercice-bepc'],
    ] },
    { titre: 'La reproduction humaine', lecons: [
      [null, 480, 0],
      [null, 560, 0],
      [null, 460, 0],
      [null, 535, 0],
    ] },
    { titre: 'Le système nerveux', lecons: [
      [null, 425, 0],
      [null, 525, 0],
      [null, 570, 0],
    ] },
    { titre: 'L’immunité', lecons: [
      [null, 490, 0],
      [null, 540, 0],
      [null, 445, 0],
      [null, 615, 0],
    ] },
  ],
  Français: [
    { titre: 'La phrase complexe', lecons: [
      ['Analyser une phrase', 365, 1, 'analyse-phrase', false, 'Tu découpes la phrase en groupes et tu donnes la fonction de chacun.'],
      ['La subordonnée relative', 450, 0, 'subordonnee-relative', true, 'Tu apprends à repérer une proposition relative et à retrouver le nom qu’elle complète, appelé son antécédent. Tu observes le rôle des pronoms relatifs comme qui, que, dont et où, puis tu t’entraînes à délimiter la proposition dans une phrase complexe. Cela t’aide à mieux comprendre et construire tes phrases.', videosDemo.vendredi],
      ['La subordonnée complétive', 490, 0],
      ['Exercice type BEPC', 580, 0, 'exercice-bepc'],
    ] },
    { titre: 'Le discours rapporté', lecons: [
      [null, 420, 0],
      [null, 500, 0],
      [null, 410, 0],
    ] },
    { titre: 'Les figures de style', lecons: [
      [null, 385, 0],
      [null, 465, 0],
      [null, 480, 0],
    ] },
    { titre: 'La rédaction', lecons: [
      [null, 550, 0],
      [null, 510, 0],
      [null, 600, 0],
      [null, 740, 0],
    ] },
  ],
  Anglais: [
    { titre: 'The present perfect', lecons: [
      ['Former le present perfect', 340, 0],
      ['For ou since ?', 380, 0, 'for-since', false, 'Avec le present perfect, for introduit une durée (for three years), tandis que since indique le point de départ (since 2022). Tu compares des exemples pour comprendre la différence et choisir le bon mot selon l’information donnée. À la fin, tu peux expliquer pourquoi l’un convient mieux que l’autre.', videosDemo.fleur],
      ['Present perfect ou simple past ?', 435, 0],
      ['Exercice type BEPC', 510, 0, 'exercice-bepc'],
    ] },
    { titre: 'The passive voice', lecons: [
      [null, 390, 0],
      [null, 440, 0],
      [null, 480, 0],
    ] },
    { titre: 'Reported speech', lecons: [
      [null, 430, 0],
      [null, 405, 0],
      [null, 515, 0],
    ] },
  ],
  Histoire: [
    { titre: 'Le Cameroun sous protectorat allemand', lecons: [
      ['Le traité germano-douala de 1884', 665, 0, 'traite-1884', false, 'Tu situes l’accord du 12 juillet 1884 dans la période d’installation allemande au Cameroun. Tu identifies les acteurs qui le signent, étudies ce que prévoit le texte et examines ses conséquences politiques pour les populations douala. Le document est replacé dans son contexte historique pour en comprendre les enjeux.', videosDemo.vendredi],
      ['Les résistances', 570, 0],
      ['L’économie des plantations', 525, 0],
      ['Exercice type BEPC', 610, 0, 'exercice-bepc'],
    ] },
    { titre: 'La Première Guerre mondiale au Cameroun', lecons: [
      [null, 500, 0],
      [null, 555, 0],
      [null, 475, 0],
    ] },
    { titre: 'Mandats français et britannique', lecons: [
      [null, 540, 0],
      [null, 520, 0],
      [null, 625, 0],
    ] },
    { titre: 'Vers l’indépendance', lecons: [
      [null, 575, 0],
      [null, 610, 0],
      [null, 530, 0],
      [null, 660, 0],
    ] },
  ],
  Géographie: [
    { titre: 'Relief et cours d’eau du Cameroun', lecons: [
      ['Les grands ensembles de relief', 445, 0],
      ['Le profil d’un cours d’eau', 485, 0, 'cours-eau', true, 'Tu suis un cours d’eau de sa source à son embouchure et lis les variations de pente le long de son parcours. Tu observes comment l’écoulement façonne le relief, transporte des matériaux et peut les déposer dans les zones où le courant ralentit. L’exemple de la Sanaga permet de relier le profil aux paysages du Cameroun.', videosDemo.fleur],
      ['Le bassin de la Sanaga', 530, 0],
      ['Exercice type BEPC', 555, 0, 'exercice-bepc'],
    ] },
    { titre: 'Climats et végétation', lecons: [
      [
        'Observer les plantes à fleurs',
        460,
        0,
        null,
        false,
        'Observe de près une plante à fleurs et prends le temps de décrire ses formes, ses couleurs et les parties visibles. Tu apprendras à repérer les organes de la plante et à relier leur structure à leur rôle. La séquence sert de support d’observation : essaie de nommer les éléments que tu distingues avant de poursuivre.',
        'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      ],
      [null, 510, 0],
      [null, 545, 0],
    ] },
    { titre: 'La population', lecons: [
      [null, 415, 0],
      [null, 490, 0],
      [null, 450, 0],
    ] },
    { titre: 'L’agriculture', lecons: [
      [null, 480, 0],
      [null, 565, 0],
      [null, 435, 0],
    ] },
  ],
  Informatique: [
    { titre: 'Les algorithmes', lecons: [
      ['Qu’est-ce qu’un algorithme ?', 350, 0],
      ['Lire un organigramme', 415, 0, 'organigramme', false, 'Tu apprends à reconnaître les symboles d’un organigramme : début et fin, action ou question. En suivant les flèches, tu repères les différentes étapes et les chemins possibles selon les réponses. Des exemples t’aident à comprendre ce que l’algorithme produit sans avoir à lire du code.', videosDemo.rien],
      ['Variables et conditions', 515, 0],
      ['Exercice pratique', 560, 0],
    ] },
    { titre: 'Le tableur', lecons: [
      [null, 400, 0],
      [null, 475, 0],
      [null, 500, 0],
    ] },
    { titre: 'Réseaux et Internet', lecons: [
      [null, 435, 0],
      [null, 485, 0],
      [null, 390, 0],
    ] },
  ],
}

// Les autres classes n’ont que les mathématiques, avec des leçons sans titre propre.
export const mathematiques = {
  '6e': [
    'Nombres entiers et décimaux',
    'Droites, segments et cercles',
    'Fractions',
    'Symétrie axiale',
    'Périmètres et aires',
    'Proportionnalité',
  ],
  '5e': [
    'Nombres décimaux relatifs',
    'Symétrie centrale',
    'Angles et parallèles',
    'Addition de fractions',
    'Triangles',
    'Prismes et cylindres',
  ],
  '4e': [
    'Nombres rationnels',
    'Puissances',
    'Triangles et droites',
    'Théorème de Pythagore',
    'Calcul littéral',
    'Translation et vecteurs',
  ],
  '2nde': [
    'Ensembles de nombres',
    'Équations et systèmes',
    'Fonctions : premiers pas',
    'Vecteurs du plan',
    'Homothéties',
    'Statistiques',
  ],
  '1re': [
    'Second degré',
    'Limites et continuité',
    'Dérivation',
    'Suites numériques',
    'Produit scalaire',
    'Dénombrement',
  ],
  'Terminale': [
    'Fonctions logarithmes',
    'Fonctions exponentielles',
    'Calcul intégral',
    'Nombres complexes',
    'Suites',
    'Probabilités',
  ],
  'Form 1': [
    'Sets',
    'Whole numbers and integers',
    'Fractions and decimals',
    'Angles and lines',
    'Perimeter and area',
  ],
  'Form 2': [
    'Ratio and proportion',
    'Algebraic expressions',
    'Simple equations',
    'Triangles and polygons',
    'Statistics',
  ],
  'Form 3': [
    'Indices and standard form',
    'Linear equations',
    'Pythagoras’ theorem',
    'Circles',
    'Probability',
  ],
  'Form 4': [
    'Factorisation',
    'Simultaneous equations',
    'Similarity and enlargement',
    'Trigonometry',
    'Vectors',
  ],
  'Form 5': [
    'Quadratic equations',
    'Functions and graphs',
    'Matrices',
    'Circle theorems',
    'GCE O Level practice',
  ],
  'Lower Sixth': [
    'Polynomials',
    'Coordinate geometry',
    'Trigonometric functions',
    'Differentiation',
    'Sequences and series',
  ],
  'Upper Sixth': [
    'Integration',
    'Complex numbers',
    'Differential equations',
    'Vectors in three dimensions',
    'GCE A Level practice',
  ],
}
