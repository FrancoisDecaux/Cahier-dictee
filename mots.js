// ============================================================
//  LISTES DE MOTS — c'est le seul fichier à modifier chaque semaine
// ============================================================
//
//  Pour chaque fille :
//    prenom : son prénom (affiché dans le jeu)
//    classe : sa classe
//    niveau : 1 = plus facile (CE1), 2 = plus difficile (CM1)
//    titre  : le titre de la liste de la semaine
//    mots   : la liste des mots
//
//  Un mot peut s'écrire simplement :       "la cathédrale",
//  ou avec des pièges et une phrase :
//     { mot: "vers", pieges: ["ver", "vert"], phrase: "Nous marchons {} la cathédrale." }
//  Dans la phrase, {} indique la place du mot.
//  Les pièges servent au jeu « Le bon mot ». Sans pièges, le jeu les invente tout seul.

const LISTES = {
  grande: {
    prenom: "",
    classe: "CM1",
    niveau: 2,
    titre: "Jaune-rouge-bleu",
    mots: [
      // noms
      { mot: "un jour", pieges: ["jours", "jourt", "joure"], phrase: "Un {}, le peintre a retourné son tableau." },
      { mot: "un atelier", pieges: ["attelier", "atelié", "atellier"], phrase: "Le peintre travaille dans son {}." },
      { mot: "le tableau", pieges: ["tablo", "tableaux", "tabeau"], phrase: "Ce {} est accroché au musée." },
      { mot: "l'envers", pieges: ["anvers", "envert", "enver"], phrase: "Le tableau était posé à l'{}." },
      { mot: "un sens", pieges: ["sans", "cens", "sence"], phrase: "Il a tourné le tableau dans l'autre {}." },
      { mot: "la réalité", pieges: ["réalitée", "réallité", "rèalité"], phrase: "Ce tableau ne montre pas la {}." },
      { mot: "une émotion", pieges: ["émossion", "émotsion", "èmotion"], phrase: "La musique me donne une {}." },
      { mot: "la couleur", pieges: ["couleure", "coulleur", "couleurs"], phrase: "Le jaune est une {} chaude." },
      { mot: "la composition", pieges: ["composision", "compausition", "composistion"], phrase: "Le peintre réfléchit à la {} de son tableau." },
      { mot: "la ligne", pieges: ["lignne", "lygne", "linje"], phrase: "Il trace une {} droite." },
      { mot: "la droite", pieges: ["droitte", "drouate", "droit"], phrase: "Le cercle est sur la {} du tableau." },
      { mot: "la gauche", pieges: ["gôche", "gauch", "goche"], phrase: "Le rectangle est sur la {}." },
      { mot: "un rectangle", pieges: ["rectengle", "rectangl", "réctangle"], phrase: "Le {} a quatre côtés." },
      { mot: "la croix", pieges: ["croi", "croit", "crois"], phrase: "Il a peint une {} noire." },
      { mot: "le cercle", pieges: ["cerkle", "sercle", "cercl"], phrase: "Le {} est rond." },
      { mot: "une image", pieges: ["imaje", "immage", "imag"], phrase: "Le tableau est une {} étrange." },
      { mot: "une imagination", pieges: ["imajination", "imaginassion", "immagination"], phrase: "Ce peintre a une grande {}." },
      { mot: "le cœur", pieges: ["cœr", "cœure", "queur"], phrase: "Le rouge me réchauffe le {}." },
      // verbes
      { mot: "raconter", pieges: ["racontter", "raconté", "rakonter"], phrase: "Ce tableau veut {} une histoire." },
      { mot: "chercher", pieges: ["cherché", "chercer", "chèrcher"], phrase: "Le peintre aime {} de nouvelles formes." },
      { mot: "représenter", pieges: ["reprèsenter", "représanter", "représenté"], phrase: "Ce cercle peut {} le soleil." },
      { mot: "traduire", pieges: ["traduir", "tradhuire", "tradduire"], phrase: "Les couleurs servent à {} les émotions." },
      { mot: "pouvoir", pieges: ["pouvoire", "pouvoar", "pouvoirs"], phrase: "Je voudrais {} peindre comme lui." },
      { mot: "voir", pieges: ["voire", "voar", "vouar"], phrase: "On peut {} ce tableau au musée." },
      // adjectifs et participes passés
      { mot: "subjugué", pieges: ["subjugé", "subjuguè", "subjuger"], phrase: "Le visiteur est resté {} devant ce tableau." },
      { mot: "intéressant", pieges: ["intérressant", "intéressent", "interessant"], phrase: "Ce tableau est très {}." },
      { mot: "débarrassé", pieges: ["débarassé", "débarrasé", "débarrassè"], phrase: "L'atelier est {} des vieux pinceaux." },
      { mot: "géométrique", pieges: ["géomètrique", "jéométrique", "géométrik"], phrase: "Le carré est une forme {}." },
      { mot: "organisé", pieges: ["organizé", "organisè", "orrganisé"], phrase: "Le tableau est bien {}." },
      { mot: "utilisé", pieges: ["utilizé", "utillisé", "utilisè"], phrase: "Le peintre a {} trois couleurs." },
      { mot: "brisé", pieges: ["brizé", "brisè", "brissé"], phrase: "Le trait est {} en deux." },
      { mot: "chaud", pieges: ["chau", "chaut", "chaude"], phrase: "Le rouge donne un effet {}." },
      { mot: "froid", pieges: ["froit", "froi", "frois"], phrase: "Le bleu donne un effet {}." },
      { mot: "jaune", pieges: ["jone", "jaunne", "jôn"], phrase: "Le soleil est {}." },
      { mot: "rouge", pieges: ["rouje", "rougue", "rouges"], phrase: "La croix est {}." },
      { mot: "bleu", pieges: ["bleux", "bleut", "bleue"], phrase: "Le cercle est {}." },
      // mots invariables
      { mot: "plus", pieges: ["plu", "pluss", "plut"], phrase: "Ce tableau est {} grand que l'autre." },
      { mot: "dans", pieges: ["dant", "dens", "dan"], phrase: "Le peintre travaille {} son atelier." },
      { mot: "pour", pieges: ["pours", "pourt", "poure"], phrase: "Il peint {} exprimer ses émotions." },
      { mot: "mais", pieges: ["mai", "mes", "maix"], phrase: "Le tableau est petit, {} très beau." },
      { mot: "selon", pieges: ["selont", "celon", "seulon"], phrase: "Les couleurs changent {} la lumière." }
    ]
  },

  petite: {
    prenom: "",
    classe: "CE1",
    niveau: 1,
    titre: "Les accents",
    mots: [
      { mot: "fêter", pieges: ["féter", "fèter", "feter"], phrase: "Nous allons {} l'anniversaire de Papi." },
      { mot: "décorer", pieges: ["dècorer", "decorer", "décoré"], phrase: "On va {} le sapin." },
      { mot: "déjà", pieges: ["déja", "dèjà", "deja"], phrase: "Il est {} l'heure de dormir." },
      { mot: "le lièvre", pieges: ["liévre", "lievre", "lièvr"], phrase: "Le {} court très vite." },
      { mot: "la Chine", pieges: ["chine", "Chinne", "Shine"], phrase: "La Grande Muraille est en {}." },
      { mot: "préparer", pieges: ["prèparer", "preparer", "préparé"], phrase: "Je vais {} mon cartable." },
      { mot: "là-bas", pieges: ["la-bas", "là bas", "là-ba"], phrase: "Regarde le bateau, {} !" },
      { mot: "un pétard", pieges: ["pètard", "pétar", "pétart"], phrase: "Le {} fait un grand bruit." },
      { mot: "le défilé", pieges: ["défilè", "défiler", "défillé"], phrase: "Le {} passe dans la rue." },
      { mot: "drôle", pieges: ["drole", "drolle", "drôl"], phrase: "Ce clown est très {}." }
    ]
  }
};
