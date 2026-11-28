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
    titre: "Le château de Bonaguil",
    mots: [
      // noms
      { mot: "Moyen Âge", pieges: ["Moyen Age", "moyen âge", "Moyent Âge"], phrase: "Ce château a été construit au {}." },
      { mot: "le château", pieges: ["chateau", "châtau", "châteaux"], phrase: "Le {} domine la vallée." },
      { mot: "les châteaux", pieges: ["châteaus", "chateaux", "châtaux"], phrase: "Les {} forts protégeaient les villages." },
      { mot: "un habitant", pieges: ["abitant", "habitent", "habittant"], phrase: "Chaque {} du village travaillait pour le seigneur." },
      { mot: "la hauteur", pieges: ["auteur", "hauteure", "hoteur"], phrase: "Le donjon a une grande {}." },
      { mot: "la vue", pieges: ["vu", "vus", "vûe"], phrase: "Du haut de la tour, la {} est superbe." },
      { mot: "la tour", pieges: ["toure", "tourr", "tourt"], phrase: "Le guetteur monte en haut de la {}." },
      { mot: "la région", pieges: ["réjion", "rèjion", "régeon"], phrase: "Ce château est le plus grand de la {}." },
      { mot: "un rempart", pieges: ["rempar", "rampart", "remparre"], phrase: "Les soldats marchent sur le {}." },
      { mot: "un ennemi", pieges: ["énemi", "ennemie", "enemi"], phrase: "Le château résiste à l'attaque de l'{}." },
      { mot: "le donjon", pieges: ["dongeon", "donjont", "donjan"], phrase: "Le seigneur vit dans le {}." },
      { mot: "la famille", pieges: ["famile", "famiye", "familles"], phrase: "Le seigneur habite avec sa {}." },
      { mot: "l'argent", pieges: ["argant", "argen", "harjent"], phrase: "Le seigneur garde son {} dans un coffre." },
      { mot: "un seigneur", pieges: ["seigneure", "segneur", "sègneur"], phrase: "Le {} commande le château." },
      { mot: "le cas", pieges: ["ca", "cat", "cass"], phrase: "En {} d'attaque, on ferme la porte." },
      { mot: "le villageois", pieges: ["vilageois", "villajois", "villageoi"], phrase: "Le {} se réfugie dans le château." },
      { mot: "le danger", pieges: ["dangé", "dangers", "danjer"], phrase: "Les gardes surveillent le {}." },
      { mot: "la puissance", pieges: ["puisance", "puissence", "puissanse"], phrase: "Ce château montre la {} du seigneur." },
      { mot: "le travail", pieges: ["travaille", "travai", "travaile"], phrase: "Construire un château est un long {}." },
      { mot: "les travaux", pieges: ["travails", "travau", "travaus"], phrase: "Les {} ont duré quarante ans." },
      // verbes
      { mot: "protéger", pieges: ["protèger", "protégé", "protéjer"], phrase: "Les murs servent à {} le village." },
      { mot: "être", pieges: ["etre", "ètre", "aitre"], phrase: "Le seigneur veut {} le plus puissant." },
      { mot: "permettre", pieges: ["permetre", "permètre", "permettres"], phrase: "Le pont-levis va {} d'entrer." },
      { mot: "voir", pieges: ["voire", "voar", "vouar"], phrase: "Du donjon, on peut {} très loin." },
      { mot: "surgir", pieges: ["surgire", "surjir", "surgirr"], phrase: "Les ennemis peuvent {} de la forêt." },
      { mot: "loger", pieges: ["logé", "lojer", "logger"], phrase: "Le château peut {} cent soldats." },
      { mot: "se réfugier", pieges: ["se réfugié", "ce réfugier", "se réfujier"], phrase: "Les villageois vont {} dans le château." },
      // adjectifs et participes passés
      { mot: "fort", pieges: ["for", "fors", "fore"], phrase: "Le château est très {}." },
      { mot: "construit", pieges: ["construi", "construis", "constrouit"], phrase: "Ce château a été {} sur un rocher." },
      { mot: "plongeant", pieges: ["plonjant", "plongant", "plongeent"], phrase: "Les archers ont une vue {} sur la vallée." },
      { mot: "large", pieges: ["larje", "larg", "larges"], phrase: "Le fossé est très {}." },
      { mot: "haut", pieges: ["hau", "haute", "ho"], phrase: "Le donjon est très {}." },
      { mot: "grand", pieges: ["gran", "grant", "grend"], phrase: "C'est un {} château." },
      { mot: "prestigieux", pieges: ["prestijieux", "prestigieu", "préstigieux"], phrase: "Bonaguil est un château {}." },
      // mots invariables
      { mot: "ainsi", pieges: ["ainssi", "insi", "einsi"], phrase: "C'est {} que vivaient les seigneurs." },
      { mot: "plusieurs", pieges: ["plusieur", "plusieures", "plusieurre"], phrase: "Le château a {} tours." },
      { mot: "sans", pieges: ["san", "sens", "sent"], phrase: "On ne peut pas entrer {} clé." },
      { mot: "lorsque", pieges: ["lorsqe", "lorske", "lorceque"], phrase: "Les portes se ferment {} l'ennemi arrive." },
      { mot: "quelquefois", pieges: ["quelque fois", "quelquesfois", "quelquefoi"], phrase: "Le seigneur part {} à la chasse." },
      { mot: "souvent", pieges: ["souvant", "souvend", "souven"], phrase: "Les gardes font {} le tour des remparts." },
      { mot: "aussi", pieges: ["ausi", "ossi", "aussie"], phrase: "Les enfants vivaient {} au château." },
      { mot: "parfois", pieges: ["parfoi", "parfoit", "parsfois"], phrase: "Le château était {} attaqué." },
      { mot: "plus", pieges: ["plu", "pluss", "plut"], phrase: "Le donjon est {} haut que les tours." }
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
