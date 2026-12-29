// Données inventées, pour voir et tester l’interface sans back end (npm run demo). Rien d’ici ne part en production.
// Les vraies données viennent de la base. Chapitres et durées ne sont pas repris des programmes officiels.

// Une leçon : [titre, durée en secondes, part déjà vue (0 à 1), miniature, enregistrée, description]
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
      ['La réciproque', 500, 0, 'thales-reciproque', true, 'Tu compares deux rapports pour prouver que deux droites sont parallèles.'],
      ['Agrandissement et réduction', 425, 0, 'agrandissement-reduction', false, 'Ce que deviennent les longueurs, les aires et les angles quand une figure change de taille.'],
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
      ['La loi d’Ohm', 525, 0, 'loi-ohm', true, 'Tension, résistance, intensité : une relation, U = R × I, et trois façons de l’utiliser.'],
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
      ['La mitose', 550, 0, 'mitose', false, 'Comment une cellule se partage en deux cellules identiques.'],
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
      ['La subordonnée relative', 450, 0, 'subordonnee-relative', true, 'Tu repères le pronom relatif et le nom qu’il remplace.'],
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
      ['For ou since ?', 380, 0, 'for-since', false, 'Une durée ou un point de départ : tu choisis le bon mot à chaque fois.'],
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
      ['Le traité germano-douala de 1884', 665, 0, 'traite-1884', false, 'Qui signe, quoi, et ce que le texte change pour les Douala.'],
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
      ['Le profil d’un cours d’eau', 485, 0, 'cours-eau', true, 'De la source à l’embouchure : pente, débit et dépôts, avec l’exemple de la Sanaga.'],
      ['Le bassin de la Sanaga', 530, 0],
      ['Exercice type BEPC', 555, 0, 'exercice-bepc'],
    ] },
    { titre: 'Climats et végétation', lecons: [
      [null, 460, 0],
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
      ['Lire un organigramme', 415, 0, 'organigramme', false, 'Départ, action, question, arrivée : tu suis les flèches et tu trouves le résultat.'],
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
