// Contenu du chapitre 1.5 - Technique d'application
// Source : Technologie pour Peintre, pages 283-302

const DATA = {
  // ========== 1.5.1 CLASSIFICATION DES SUPPORTS ==========
  classification: {
    title: "1.5.1 Classification des supports",
    intro: "Les supports sont toutes les matières premières et matériaux de construction traités par le peintre avec des agents d'imprégnation ou des peintures, à des fins de protection, embellissement, marquage ou publicité.",
    categories: [
      {
        type: "Supports inorganiques",
        subcategories: [
          {
            name: "Matières d'origine minérale",
            items: ["Pierre naturelle", "Enduit à l'argile", "Pierre reconstituée", "Béton coulé", "Éléments en béton", "Brique", "Brique silicocalcaire", "Pierres et panneaux fibro-ciment", "Carreaux de plâtre massif", "Enduit au ciment", "Enduit à la chaux hydraulique", "Enduit à la chaux blanche", "Enduit au plâtre", "Verre et céramique", "Peinture à la chaux", "Peinture aux silicates", "Enduit au silicate"]
          },
          {
            name: "Métaux",
            items: ["Métaux ferreux : Fonte, Acier", "Alliages d'acier : Acier au chrome, Acier chrome-nickel, Acier Corten", "Métaux non ferreux : Aluminium, Cuivre, Zinc, Étain, Plomb", "Alliages non ferreux : Laiton, Alliages d'aluminium, Alliages de zinc"]
          }
        ]
      },
      {
        type: "Supports organiques",
        subcategories: [
          {
            name: "Matières végétales",
            items: ["Bois massif", "Matériaux à base de bois", "Placages", "Bois stratifié", "Panneaux sandwich", "Panneaux de particules de bois", "Matériaux à base de fibres de bois", "Papier, carton", "Tissu de coton, jute", "Anciennes peintures avec liant à base d'huile ou de résine naturelle"]
          },
          {
            name: "Matières plastiques",
            items: ["Thermoplastes", "Duroplastes", "Élastomères", "Tissus synthétiques", "Anciennes peintures avec liant à base de résine synthétique", "Enduit dispersion", "Enduit à base de silicone"]
          }
        ]
      }
    ],
    keyPoints: [
      "Classification selon la structure des pores : étanches, à pores fins, à larges pores",
      "Matériaux poreux : peu ou très absorbants",
      "Sur matériau étanche : la peinture reste à la surface → adhérence cruciale",
      "Sur matériau poreux : la peinture pénètre dans le réseau capillaire"
    ],
    appret: {
      poreux: [
        "Liants de faible poids moléculaire (pénétration dans les pores)",
        "Bonne capacité de pénétration, fluidité, séchage lent",
        "Pas ou peu de pigments (n'obstruent pas les pores)",
        "Effet hydrofuge",
        "Couche fine et perméable à la vapeur d'eau",
        "Bonne adhérence des couches successives",
        "Substances anti-parasites possibles (insectes, champignons, algues)"
      ],
      nonPoreux: [
        "Forte adhérence",
        "Pigmentation (anti-corrosion sur métaux)",
        "Apprêt épais : augmente la protection, réduit les opérations",
        "Séchage rapide possible",
        "Bon promoteur d'adhérence pour les couches successives"
      ]
    }
  },

  // ========== 1.5.2 EXAMEN DES SUPPORTS ==========
  examen: {
    title: "1.5.2 Examen des supports",
    intro: "La qualité de la peinture dépend avant tout de celle du support. Il est impossible de réaliser un revêtement impeccable si le support présente des défauts.",
    responsabilite: [
      "Le peintre doit vérifier l'état de chaque support",
      "Signaler par écrit les défauts au mandant",
      "Sans cette notification, le peintre endosse tacitement la responsabilité des défauts futurs",
      "Les vices cachés peuvent justifier un recours contre les entrepreneurs précédents",
      "Les tests et solutions sont définis dans les normes SIA"
    ],
    methodes: [
      {
        nom: "Examen visuel",
        defauts: ["Défaut du matériau", "Défaut d'exécution", "Détérioration", "Salissure", "Rouille", "Efflorescences", "Aspérités", "Arêtes", "Champignons, algues, insectes", "Vrilles de plantes grimpantes"],
        conditions: ["Matériau sans défaut", "Exécution conforme et dans les délais", "Absence de poussière, salissures, graisse, agents de séparation, résidus de transpiration, rouille, résine et efflorescence", "Rendre rugueux les supports trop lisses, poncer les supports trop rugueux", "Absence d'arêtes vives à l'extérieur", "Pas d'insectes ou de champignons actifs", "Absence d'algues, lichen, champignons et vrilles"]
      },
      {
        nom: "Vérification de l'humidité",
        techniques: ["Examen visuel", "Avec appareil de mesure", "En fixant un film plastique"],
        defauts: ["Forte teneur en eau des matériaux poreux", "Condensation à la surface des éléments froids"],
        conditions: ["Respect des limites d'humidité admissibles", "Séchage de la condensation", "Élévation de la température et aération pour éviter la reformation de condensation"]
      },
      {
        nom: "Vérifier la solidité",
        techniques: ["Essai de rayure", "Tapoter, frapper", "Essai d'entaille"],
        defauts: ["Solidité et dureté insuffisantes", "Matériau minéral friable", "Cavités, adhérence insuffisante de l'enduit", "Bois pourri"],
        conditions: ["La solidité et l'adhérence du support sont des critères impératifs", "Les apprêts pénétrants n'apportent qu'une solidification faible et superficielle"]
      },
      {
        nom: "Vérifier la capacité d'absorption",
        techniques: ["Mouillage de la surface"],
        defauts: ["Absorption insuffisante (laitance, huile de décoffrage)", "Forte absorption (eau immédiatement absorbée)", "Absorption inégale (fissures, retouches, matériaux divers)"],
        conditions: ["Élimination de la laitance et huiles de décoffrage", "Régulation de l'absorption grâce à un apprêt approprié"]
      },
      {
        nom: "Vérifier l'alcalinité",
        techniques: ["Solutions indicatrices", "Papiers indicateurs", "Test à la phénolphtaléine (coloration rose si pH > 8.5)"],
        defauts: ["Carbonatation insuffisante (chaux et ciment)", "Risque de destruction de la peinture", "Risque d'efflorescences"],
        conditions: ["Respect du délai nécessaire pour la carbonatation"]
      }
    ]
  },

  // ========== DEFAUTS DU BOIS ==========
  defautsBois: {
    title: "Défauts du bois et matériaux à base de bois",
    humiditeAdmissible: {
      interieur: "6-11%",
      exterieurResineux: "10-15%",
      maximumFeuillu: "12%"
    },
    items: [
      {
        id: "bois-1",
        cause: "Écoulement de résine provenant de poches de résine dans le bois d'épicéa, de pin et de mélèze",
        solution: "Évider ou fraiser la poche de résine et coller un morceau de bois correspondant. Les rangées de trous et chevilles ne sont pas autorisées sur la face extérieure",
        image: "ecoulement_resine"
      },
      {
        id: "bois-2",
        cause: "Suintement de petites gouttes de résine provenant de fines veines de résine dans le bois de mélèze et de pin",
        solution: "Nettoyer avec des produits spécialisés anti-résine. Les diluants ne sont pas appropriés pour l'élimination de la résine",
        image: "suintement_resine"
      },
      {
        id: "bois-3",
        cause: "Bois altéré par les intempéries. Décoloré puis virant au gris/noir à cause des champignons. Le bois de printemps est plus abîmé par les UV que le bois tardif",
        solution: "Poncer entièrement la couche noircie et grisée",
        image: "bois_grise"
      },
      {
        id: "bois-4",
        cause: "Crevasses le long des fibres du bois, causées par retrait et gonflement constants sur bois exposé aux intempéries",
        solution: "Après imprégnation ou apprêt, combler les crevasses avec un mastic élastique",
        image: "crevasses_fibres"
      },
      {
        id: "bois-5",
        cause: "Crevasses de retrait sur les éléments en bois médulleux de grandes dimensions",
        solution: "Sur éléments exposés aux intempéries, combler avec mastic élastique après apprêt",
        image: "crevasses_retrait"
      },
      {
        id: "bois-6",
        cause: "Joints ouverts, pourriture",
        solution: "Remplacer le bois, utiliser un agent d'imprégnation fongicide, étanchéifier les joints",
        image: "joints_pourriture"
      },
      {
        id: "bois-7",
        cause: "Coloration sombre autour des pièces métalliques (réaction acide tannique + métal)",
        solution: "Déposer les pièces métalliques, enlever vernis/lasure, traiter avec éclaircisseur de bois",
        image: "tache_metal"
      },
      {
        id: "bois-8",
        cause: "Tache avec bord sombre laissée par eau stagnante qui a dissout les composants du bois",
        solution: "Traiter toute la surface avec un éclaircisseur de bois approprié",
        image: "tache_eau"
      },
      {
        id: "bois-9",
        cause: "Craquelures longitudinales du contreplaqué ou lamellé-collé, couche extérieure écaillée",
        solution: "Aucune solution possible, les craquelures réapparaissent",
        image: "craquelures_contreplaque"
      },
      {
        id: "bois-10",
        cause: "Humidité du bois trop élevée — vérifier avec appareil de mesure",
        solution: "Sécher jusqu'à : intérieur 6-11%, extérieur résineux 10-15%, max feuillu 12%",
        image: "humidite_bois"
      },
      {
        id: "bois-11",
        cause: "Panneaux MDF gonflés (contact avec l'eau)",
        solution: "Remplacer les panneaux concernés",
        image: "mdf_gonfle"
      },
      {
        id: "bois-12",
        cause: "Petites taches sombres sur le chêne poncé à la laine d'acier (fibres réagissent avec acide tannique)",
        solution: "Bois massif : poncer et éventuellement décolorer. Placage : éventuellement décolorer. Pas de solution assurée",
        image: "tache_laine_acier"
      },
      {
        id: "bois-13",
        cause: "Alignement de tenons, inapproprié sur face extérieure",
        solution: "Pas acceptable en neuf. Dans l'ancien : remplacer la pièce ou poncer 2mm, appliquer fongicide et mastic plasto-élastique",
        image: "tenons"
      }
    ]
  },

  // ========== DEFAUTS DES METAUX ==========
  defautsMetaux: {
    title: "Défauts des métaux",
    items: [
      {
        id: "metal-1",
        cause: "Couche oxydée légère, fine, jaune-orangée sur l'acier blanc après courte exposition à l'humidité (couche de rouille initiale)",
        solution: "Méthode d'élimination dépend du degré de pureté exigé. Degré St3 s'obtient facilement avec produits abrasifs",
        image: "rouille_initiale"
      },
      {
        id: "metal-2",
        cause: "Petits points de rouille sur revêtements métalliques. Film de protection trop fin avec pores. Présence de sels sur le support",
        solution: "Ponçage mécanique ou sablage selon profondeur. Risque de corrosion sous-jacente : enlever toute la couche de protection",
        image: "points_rouille"
      },
      {
        id: "metal-3",
        cause: "Corrosion avancée de l'acier sur toute la surface. Couche de rouille épaisse, brun-rouge",
        solution: "Ponçage mécanique et brossage = degré St2. Le sablage produit un meilleur résultat",
        image: "corrosion_avancee"
      },
      {
        id: "metal-4",
        cause: "Corrosion dans les interstices entre deux pièces en acier (eau de pluie, eau salée par capillarité)",
        solution: "Séparer les pièces, éliminer la rouille, protéger les points de contact",
        image: "corrosion_interstices"
      },
      {
        id: "metal-5",
        cause: "Perforations par corrosion galvanique sur revêtements électrochimiquement plus nobles (cathodes) endommagés (ex: calamine)",
        solution: "Sablage de la calamine/peintures/rouille. Souder, braser ou mastiquer les perforations. Remplacer si sécurité compromise",
        image: "corrosion_galvanique"
      },
      {
        id: "metal-6",
        cause: "Calamine : pellicule d'oxyde de fer gris-bleu, cassante, sur acier laminé à chaud. Mauvaise adhérence, fissures, pores",
        solution: "Ponçage mécanique, sablage ou nettoyage à la flamme",
        image: "calamine"
      },
      {
        id: "metal-7",
        cause: "Rouille blanche sur zinc/pièces zinguées (gaz d'échappement + pluies acides). Composée de chlorure, sulfate, sulfure de zinc",
        solution: "Poncer au corindon avec solution : 10L eau + 0.5L ammoniaque + 3ml agent mouillant, jusqu'à mousse grise, puis rincer abondamment",
        image: "rouille_blanche"
      }
    ]
  },

  // ========== DEFAUTS MATERIAUX MINERAUX ==========
  defautsMineraux: {
    title: "Défauts des matériaux d'origine minérale",
    items: [
      {
        id: "min-1",
        cause: "Humidité trop élevée. Causes multiples : pluie, vapeur d'eau, humidité du sol, joints non étanches, condensation",
        solution: "Laisser sécher. Empêcher l'absorption d'eau, étanchéifier joints, bloquer humidité du sol, pare-vapeur, agent d'imprégnation, peinture hydrofuge",
        image: "humidite_facade"
      },
      {
        id: "min-2",
        cause: "Enduit de chaux blanche récent, friable. Carbonatation incomplète. Grains se détachent au frottement, ongle laisse profond sillon",
        solution: "Attendre que carbonatation soit plus avancée (4 semaines après pose). Imprégner d'eau de chaux, stabiliser avec fond pénétrant ou ester silicique",
        image: "chaux_friable"
      },
      {
        id: "min-3",
        cause: "Enduit ou grès ancien rendu tendre/friable par réaction chimique avec gaz d'échappement et pluies acides",
        solution: "Surface tendre uniquement : imprégner avec fond pénétrant ou apprêt dilué de peinture silicate. Très absorbant : remplacer. Grès très friable : produit consolidant ester silicique",
        image: "gres_friable"
      },
      {
        id: "min-4",
        cause: "Cavités, couches d'enduit décollées. Causes : efflorescences, gel, fissures, mauvaise adhérence, laitance. Bruit creux à la frappe",
        solution: "Petites cavités peu nombreuses : ouvrir et reboucher. Grandes cavités nombreuses : remplacer l'enduit",
        image: "cavites_enduit"
      },
      {
        id: "min-5",
        cause: "Formation de gravier. Mauvaise répartition des composants dans le béton, mélange insuffisant",
        solution: "Selon taille, lisser avec mastic à liant dispersion ou ciment, ou mortier de réparation spécial",
        image: "gravier_beton"
      },
      {
        id: "min-6",
        cause: "Laitance : concentration de liant à la surface. Mélange/humidification/ponçage trop longs. Surface brillante, gouttes perlant",
        solution: "Enlever la laitance (brossage, ponçage, sablage). Préparer avec apprêt de faible poids moléculaire adapté",
        image: "laitance"
      },
      {
        id: "min-7",
        cause: "Résidus d'huile de décoffrage. Séchage insuffisant des agents de séparation. Taches non toujours visibles, absorption irrégulière",
        solution: "Nettoyer avec eau, agents mouillants, ammoniaque, ou peinture isolante",
        image: "huile_decoffrage"
      },
      {
        id: "min-8",
        cause: "Taches semblables à des nœuds. Coloration sombre du béton aux nœuds des planches de coffrage",
        solution: "Peinture isolante uniquement sur les taches ou sur toute la surface",
        image: "noeuds_beton"
      },
      {
        id: "min-9",
        cause: "Capacité d'absorption excessive. Composition mauvaise, application défectueuse, transformation chimique. Gouttes absorbées en moins de 5 sec",
        solution: "Si enduit adhère et non tendre : saturer avec apprêt de faible poids moléculaire. Si tendre/mauvaise adhérence : remplacer",
        image: "absorption_excessive"
      },
      {
        id: "min-10",
        cause: "Craquelures : fines fissures (jusqu'à 0.2mm) à la surface de l'enduit et béton",
        solution: "Aucune mesure particulière nécessaire (considéré comme normal)",
        image: "craquelures_fines"
      },
      {
        id: "min-11",
        cause: "Fissures de retrait : irrégulières >0.2mm. Mauvaise composition, enduit trop dur, séchage rapide. Dépôts blancs de carbonate de calcium",
        solution: "Remplir avec enduit, peinture hydrofuge sur treillis d'armature + nouvel enduit, ou peinture plasto-élastique sur dispersion",
        image: "fissures_retrait"
      },
      {
        id: "min-12",
        cause: "Fissures statiques : traversent tout le mur, en escalier le long des joints, partant des angles. Défauts de construction, tremblements, absence joints de dilatation",
        solution: "Ouvrir à la tronçonneuse, dépoussiérer, apprêt sur bords, mastic élastique. Ou treillis sur fissure + mastic + nouvel enduit",
        image: "fissures_statiques"
      },
      {
        id: "min-13",
        cause: "Joints ouverts entre éléments différents. Étanchéité manquante ou trop ancienne",
        solution: "Enlever enduit fissuré, apprêt sur bords, mastic de jointoiement",
        image: "joints_ouverts"
      },
      {
        id: "min-14",
        cause: "Dégâts causés par le gel. Écaillage de l'enduit, briques abîmées. Eau dans joints/fissures gèle <0°C",
        solution: "Empêcher infiltration d'eau, boucher joints, enlever enduit endommagé, laisser sécher, remplacer briques et enduit",
        image: "gel"
      },
      {
        id: "min-15",
        cause: "Corrosion des fers à béton. Armatures insuffisamment recouvertes, carbonatation trop profonde, béton écaillé, fissures avec rouille",
        solution: "Ouvrir fissures, mettre armatures à nu, dérouiller (jet haute pression), peinture antirouille, mortier spécial, peinture avec assainissement",
        image: "corrosion_armatures"
      },
      {
        id: "min-16",
        cause: "Alcalinité trop élevée. Carbonatation temporairement insuffisante sur matériaux neufs (chaux/ciment). Test phénolphtaléine : rose = pH >8.5",
        solution: "Attendre que la carbonatation soit plus avancée",
        image: "alcalinite"
      },
      {
        id: "min-17",
        cause: "Présence d'algues, lichens, mousses. Plus sur façades nord/ouest, isolées thermiquement, façades froides",
        solution: "Enlever végétation au nettoyeur haute pression chaud, traiter avec algicide, peinture hydrofuge avec bonne diffusion",
        image: "algues_mousses"
      },
      {
        id: "min-18",
        cause: "Champignons de moisissure : taches grises/noires sur ponts thermiques, pièces à forte humidité (salle de bain, cuisine, angles)",
        solution: "Enlever champignons, traiter fongicide, supprimer pont thermique, diminuer humidité (aération), changer enduit, peinture fongicide",
        image: "moisissures"
      },
      {
        id: "min-19",
        cause: "Efflorescences : dépôts de sels blancs (carbonates, sulfates, sulfures, chlorures, nitrates). Eau s'infiltre et apporte/dissout sels",
        solution: "Empêcher infiltration, couche isolante, boucher capillaires, étanchéifier joints, laisser sécher, enlever sels secs",
        image: "efflorescences"
      },
      {
        id: "min-20",
        cause: "Vrilles de plantes grimpantes (lierre, vigne)",
        solution: "Arracher les plantes, brûler les vrilles si support et voisinage le permettent, nettoyer au jet d'eau chaude haute pression",
        image: "vrilles"
      }
    ]
  },

  // ========== DEFAUTS PEINTURES ==========
  defautsPeintures: {
    title: "Défauts des peintures et revêtements",
    items: [
      {
        id: "peint-1",
        cause: "Peinture écaillée. Nettoyage insuffisant, support pas assez rugueux, mauvais apprêt",
        solution: "Enlever entièrement la peinture, nettoyer et piquer le support",
        image: "ecaillage"
      },
      {
        id: "peint-2",
        cause: "Réseau de craquelures (mauvais choix matériau, finition non adaptée à l'apprêt, finition moins plastique/plus dure que couche intermédiaire)",
        solution: "Préventif : revêtements du même système, peintures ultérieures plus plastiques. Curatif : enlever entièrement",
        image: "craquelures_reseau"
      },
      {
        id: "peint-3",
        cause: "Peinture décolorée, farineuse. Dégradation du liant par intempéries, résistance UV insuffisante, pigments non résistants à la lumière",
        solution: "Brossage des peintures chaux/silicate, ou jet haute pression. Vernis huile/alkyde/bi-composants : solution alcaline + tissu à poncer",
        image: "decoloration"
      },
      {
        id: "peint-4",
        cause: "Cloques importantes sur bois après peinture de rénovation. Infiltration d'eau par joints, condensation arrière, diffusion vapeur, pas de pare-vapeur",
        solution: "Préventif : apprêt sur toutes faces, pare-vapeur côté intérieur. Curatif : identifier origine eau, supprimer entrée, étanchéifier, repeindre face arrière",
        image: "cloques_bois"
      },
      {
        id: "peint-5",
        cause: "Petites cloques sur peintures sur métal. Résidus de sels attirant l'humidité, nettoyage insuffisant (osmose)",
        solution: "Préventif : bien nettoyer avant apprêt. Curatif : enlever peinture, bien nettoyer métal",
        image: "cloques_metal"
      },
      {
        id: "peint-6",
        cause: "Colorants migrants/saignants. Couleur diffuse depuis peinture sous action eau/solvant/diluant/liant/plastifiant",
        solution: "Enlever colorations, peinture isolante, enduire au préalable d'un vernis isolant",
        image: "colorants_migrants"
      },
      {
        id: "peint-7",
        cause: "Corrosion sous-jacente. Dérouillage insuffisant, restes de calamine",
        solution: "Enlever peinture, rouille et calamine (sablage)",
        image: "corrosion_sous_peinture"
      },
      {
        id: "peint-8",
        cause: "Dégradation rapide sur les arêtes. Écoulement à cause forte tension superficielle, couche protection plus fine",
        solution: "Arrondir les arêtes avant la première couche",
        image: "aretes"
      },
      {
        id: "peint-9",
        cause: "Vernis clair se décollant du bois. UV traversent le vernis et détruisent la lignine",
        solution: "Préventif : vernis avec absorbants UV, lasure au lieu de vernis clair. Curatif : enlever vernis, bien poncer",
        image: "vernis_decollement"
      },
      {
        id: "peint-10",
        cause: "Dégâts dus à l'eau. Eau s'infiltre, détache matériaux colorés du support et les transporte à la surface",
        solution: "Identifier origine, supprimer infiltration, sécher support, peinture isolante, prétraiter avec vernis isolant",
        image: "degats_eau"
      },
      {
        id: "peint-11",
        cause: "Efflorescences sur peinture. Matériaux chaux/ciment avec peinture à taux d'alcalinité ou humidité trop élevé",
        solution: "Préventif : peindre quand carbonatation suffisante, empêcher humidité. Curatif : identifier cause, empêcher absorption d'humidité",
        image: "efflo_peinture"
      },
      {
        id: "peint-12",
        cause: "Ponts thermiques. Condensation sur éléments froids, dépôts de poussière, moisissures",
        solution: "Isolation thermique sur la face extérieure des murs et plafonds",
        image: "ponts_thermiques"
      },
      {
        id: "peint-13",
        cause: "Traces visibles de mastic (embus). Absence de revêtement intermédiaire, liant absorbé par le mastiquage",
        solution: "Préventif : couche intermédiaire ou vernis primaire aux endroits mastiqués. Curatif : peinture supplémentaire",
        image: "embus_mastic"
      },
      {
        id: "peint-14",
        cause: "Endroits mats sur peintures brillantes/satinées en extérieur (embus). Humidité (rosée) sur peinture fraîche",
        solution: "Préventif : ne pas appliquer le soir si air humide ou brouillard. Curatif : nouvelle couche quand conditions favorables",
        image: "embus_humidite"
      },
      {
        id: "peint-15",
        cause: "Cratères d'apparence \"lunaire\". Éclaboussures d'eau sur peinture fraîche",
        solution: "Préventif : protéger des éclaboussures et de la pluie. Curatif : enlever couche endommagée, repeindre",
        image: "crateres_lunaires"
      },
      {
        id: "peint-16",
        cause: "Rides (peaux de crapaud) sur peintures huile et résine alkyde. Épaisseur trop importante et irrégulière",
        solution: "Préventif : épaisseur fine et régulière, dilution plus forte. Curatif : laisser durcir, poncer ou enlever",
        image: "peau_crapaud"
      },
      {
        id: "peint-17",
        cause: "Coulures, larmes, stries. Épaisseur trop importante, viscosité trop faible",
        solution: "Préventif : viscosité plus élevée, épaisseur plus fine, peinture thixotrope. Curatif : laisser durcir, poncer, repeindre",
        image: "coulures"
      },
      {
        id: "peint-18",
        cause: "Traces de ponçage. Abrasif trop grossier",
        solution: "Préventif : abrasif plus fin. Curatif : recouvrir de mastic, poncer fin, nouvelle couche de finition",
        image: "traces_poncage"
      },
      {
        id: "peint-19",
        cause: "Arrondi insuffisant, \"peau d'orange\". Viscosité trop importante en pulvérisation, peinture trop sèche, séchage avant arrondi",
        solution: "Préventif : ajuster viscosité, application plus saturée, améliorer technique. Curatif : laisser durcir, poncer, repeindre",
        image: "peau_orange"
      },
      {
        id: "peint-20",
        cause: "Traces de rouleau et pinceau. Mauvaise technique, mauvais choix de rouleau",
        solution: "Préventif : bons outils, améliorer technique. Curatif : poncer, repeindre avec outils appropriés, diluer si besoin",
        image: "traces_rouleau"
      },
      {
        id: "peint-21",
        cause: "Peinture qui se retire (refus). Support pas assez nettoyé, pas assez rugueux",
        solution: "Préventif : bien poncer et nettoyer le support. Curatif : enlever peinture, nettoyer, poncer",
        image: "refus"
      },
      {
        id: "peint-22",
        cause: "Auréoles de silicone. Support sali (polish voiture, mastic, produits d'entretien, peinture sur vernis effet martelé)",
        solution: "Préventif : nettoyer avec produit anti-silicone, enlever entièrement vernis effet martelé. Curatif : poncer, mastiquer, enlever peinture si grande surface",
        image: "auroles_silicone"
      },
      {
        id: "peint-23",
        cause: "Remontée de l'apprêt/couche intermédiaire. Solvant trop agressif, temps de séchage trop court ou trop long",
        solution: "Préventif : vérifier compatibilité solvants/diluants, respecter temps de séchage. Curatif : enlever couches endommagées",
        image: "remontee"
      },
      {
        id: "peint-24",
        cause: "Voile pendant le séchage. Mauvais diluant, humidité trop élevée support/air, température trop basse, condensation",
        solution: "Préventif : respecter prescriptions fournisseur. Curatif : enlever le vernis",
        image: "voile"
      },
      {
        id: "peint-25",
        cause: "Inégalités. Surface travaillée trop longtemps au pinceau/rouleau après séchage",
        solution: "Préventif : travailler plus rapidement et systématiquement, éviter vernis diluables eau sur surfaces chaudes. Curatif : poncer, repeindre",
        image: "inegalites"
      }
    ]
  },

  // ========== QCM ==========
  qcm: [
    {
      q: "À quelle classification appartient le béton ?",
      options: ["Supports organiques - matières végétales", "Supports inorganiques - matières d'origine minérale", "Supports organiques - matières plastiques", "Supports inorganiques - métaux"],
      answer: 1
    },
    {
      q: "Quel est le taux d'humidité maximum admissible pour du bois feuillu ?",
      options: ["6%", "11%", "12%", "15%"],
      answer: 2
    },
    {
      q: "Que doit faire le peintre s'il constate un défaut sur le support ?",
      options: ["Le réparer sans rien dire", "Signaler par écrit au mandant", "Refuser le chantier", "Appliquer une couche supplémentaire"],
      answer: 1
    },
    {
      q: "Combien de temps faut-il attendre pour qu'un enduit de chaux blanche soit suffisamment carbonaté ?",
      options: ["1 semaine", "2 semaines", "4 semaines", "8 semaines"],
      answer: 2
    },
    {
      q: "Le test à la phénolphtaléine vire au rose : que signifie-t-il ?",
      options: ["pH inférieur à 7", "pH neutre", "pH supérieur à 8.5", "Présence d'humidité"],
      answer: 2
    },
    {
      q: "Caractéristique d'un apprêt pour support poreux ?",
      options: ["Forte adhérence", "Liants de faible poids moléculaire", "Apprêt épais", "Pigmentation anti-corrosion"],
      answer: 1
    },
    {
      q: "Comment vérifier la capacité d'absorption d'un support ?",
      options: ["Essai de rayure", "Mouillage de la surface", "Examen visuel", "Tapotement"],
      answer: 1
    },
    {
      q: "Quelle est la cause principale de la rouille blanche sur le zinc ?",
      options: ["Eau de mer", "Gaz d'échappement et pluies acides", "UV", "Frottement mécanique"],
      answer: 1
    },
    {
      q: "Quel degré de pureté s'obtient avec ponçage mécanique et brossage ?",
      options: ["St1", "St2", "St3", "Sa 2.5"],
      answer: 1
    },
    {
      q: "Les craquelures fines (<0.2mm) sur enduit nécessitent :",
      options: ["Un remplacement complet", "Aucune mesure particulière", "Une peinture plasto-élastique", "Un mastic élastique"],
      answer: 1
    },
    {
      q: "Les fissures statiques en escalier le long des joints indiquent :",
      options: ["Un retrait normal", "Un défaut de construction ou affaissement", "Une humidité excessive", "Une mauvaise composition de l'enduit"],
      answer: 1
    },
    {
      q: "Pour traiter une coloration sombre autour de pièces métalliques sur bois :",
      options: ["Appliquer un vernis", "Déposer les pièces et traiter avec éclaircisseur de bois", "Poncer fortement", "Remplacer le bois"],
      answer: 1
    },
    {
      q: "L'écaillage de peinture est principalement causé par :",
      options: ["Mauvais éclairage", "Nettoyage insuffisant, support pas assez rugueux", "Trop de couches", "Température trop élevée"],
      answer: 1
    },
    {
      q: "Que faire si le bois présente une humidité trop élevée ?",
      options: ["Appliquer plus de peinture", "Sécher jusqu'à atteindre la limite admissible", "Utiliser un primaire spécial", "Tout poncer"],
      answer: 1
    },
    {
      q: "Quelle façade est la plus sensible aux algues et mousses ?",
      options: ["Sud et Est", "Nord et Ouest", "Toutes pareilles", "Seulement le Sud"],
      answer: 1
    },
    {
      q: "Une peinture qui présente des \"peaux de crapaud\" indique :",
      options: ["Une humidité excessive", "Épaisseur trop importante de peinture huile/alkyde", "Un mauvais support", "Trop de dilution"],
      answer: 1
    },
    {
      q: "Les auréoles de silicone sont causées par :",
      options: ["Une réaction chimique du bois", "Polish voiture, produits d'entretien, mastic", "Une mauvaise peinture", "L'humidité"],
      answer: 1
    },
    {
      q: "Pour traiter des efflorescences sur maçonnerie :",
      options: ["Repeindre immédiatement", "Empêcher infiltration d'eau et enlever les sels secs", "Appliquer un vernis brillant", "Laver à l'eau chaude"],
      answer: 1
    },
    {
      q: "La calamine sur acier laminé à chaud doit être enlevée par :",
      options: ["Peinture directe par-dessus", "Ponçage mécanique, sablage ou flamme", "Brossage à sec", "Eau et savon"],
      answer: 1
    },
    {
      q: "La coulure de peinture (larmes, stries) provient de :",
      options: ["Mauvais pinceau", "Viscosité trop faible et épaisseur trop importante", "Mauvais support", "Température trop basse"],
      answer: 1
    }
  ],

  // ========== FLASHCARDS ==========
  flashcards: [
    { recto: "Qu'est-ce qu'un support inorganique ?", verso: "Matières d'origine minérale (pierre, béton, plâtre, chaux, ciment...) et métaux (ferreux et non ferreux)" },
    { recto: "Qu'est-ce qu'un support organique ?", verso: "Matières végétales (bois, papier, tissu...) et matières plastiques (thermoplastes, duroplastes, élastomères...)" },
    { recto: "Humidité admissible bois intérieur ?", verso: "6 à 11%" },
    { recto: "Humidité admissible bois extérieur résineux ?", verso: "10 à 15%" },
    { recto: "Humidité maximum bois feuillu ?", verso: "12%" },
    { recto: "Délai de carbonatation chaux blanche ?", verso: "Environ 4 semaines après la pose" },
    { recto: "Test phénolphtaléine : coloration rose = ?", verso: "pH supérieur à 8.5 (alcalinité élevée)" },
    { recto: "5 méthodes d'examen d'un support ?", verso: "1. Visuel  2. Humidité  3. Solidité  4. Capacité d'absorption  5. Alcalinité" },
    { recto: "Caractéristique d'apprêt pour support poreux ?", verso: "Liants faible poids moléculaire, bonne pénétration, peu de pigments, hydrofuge, perméable vapeur d'eau" },
    { recto: "Caractéristique d'apprêt pour support non poreux ?", verso: "Forte adhérence, pigmentation (anti-corrosion sur métaux), apprêt épais, séchage rapide" },
    { recto: "Que faire en cas de défaut sur le support ?", verso: "Le signaler par écrit au mandant. Sans cela, le peintre endosse tacitement la responsabilité des défauts futurs" },
    { recto: "Cause des taches noires autour des pièces métalliques sur bois ?", verso: "Réaction chimique de l'acide tannique du bois avec le métal" },
    { recto: "Solution pour suintement de résine ?", verso: "Nettoyer avec produits spécialisés anti-résine. PAS de diluants" },
    { recto: "Cause de la rouille blanche sur zinc ?", verso: "Gaz d'échappement + pluies acides. Composée de chlorure, sulfate et sulfure de zinc" },
    { recto: "Degré de pureté St2 obtenu par ?", verso: "Ponçage mécanique et brossage" },
    { recto: "Degré de pureté St3 obtenu par ?", verso: "Produits abrasifs" },
    { recto: "Cause des fissures de retrait sur enduit ?", verso: "Mauvaise composition, enduit trop dur, séchage trop rapide. Fissures irrégulières >0.2mm" },
    { recto: "Cause des fissures statiques sur façade ?", verso: "Défauts de construction, affaissement, tremblements, absence de joints de dilatation" },
    { recto: "Cause des cloques sur peinture métal ?", verso: "Résidus de sels attirant l'humidité (osmose) - nettoyage insuffisant" },
    { recto: "Cause des cloques sur peinture bois ?", verso: "Infiltration d'eau, condensation arrière, diffusion vapeur, absence de pare-vapeur" },
    { recto: "Peinture qui pèle/écaille : causes ?", verso: "Nettoyage insuffisant, support pas assez rugueux, mauvais apprêt" },
    { recto: "Réseau de craquelures : cause ?", verso: "Couche de finition moins plastique et plus dure que couche intermédiaire, mauvais choix de matériau" },
    { recto: "Peinture farineuse, décolorée : cause ?", verso: "Dégradation du liant par intempéries, résistance UV insuffisante, pigments non résistants" },
    { recto: "Cause des \"peaux de crapaud\" (rides) ?", verso: "Épaisseur trop importante et irrégulière des peintures grasses huile/résine alkyde" },
    { recto: "Cause de la \"peau d'orange\" ?", verso: "Viscosité trop importante en pulvérisation, peinture trop sèche, séchage avant arrondi" },
    { recto: "Cause des cratères \"lunaires\" sur peinture ?", verso: "Éclaboussures d'eau sur peinture fraîche" },
    { recto: "Cause des coulures et larmes ?", verso: "Épaisseur trop importante de la couche, viscosité trop faible" },
    { recto: "Cause des auréoles de silicone ?", verso: "Support sali par polish voiture, mastic, produits d'entretien (peau, cuir, textile, caoutchouc)" },
    { recto: "Cause des embus (endroits mats) en extérieur ?", verso: "Humidité (rosée) déposée sur peinture fraîche - peinture appliquée le soir avec air humide" },
    { recto: "Cause des moisissures dans une pièce ?", verso: "Ponts thermiques + forte humidité de l'air (salle de bain, cuisine, angles extérieurs)" },
    { recto: "Façades les plus sensibles aux algues ?", verso: "Façades Nord et Ouest (plus froides, moins de soleil)" },
    { recto: "Comment éliminer les algues sur une façade ?", verso: "1. Nettoyeur eau chaude haute pression  2. Algicide  3. Peinture hydrofuge à bonne diffusion" },
    { recto: "Cause de la laitance sur béton ?", verso: "Mélange trop long, humidification ultérieure, ponçage ou lissage trop longs. Concentration de liant à la surface" },
    { recto: "Solution pour laitance ?", verso: "Brossage/ponçage/sablage, puis apprêt de faible poids moléculaire adapté" },
    { recto: "Pourquoi arrondir les arêtes avant peinture ?", verso: "Forte tension superficielle = écoulement + couche de protection plus fine = dégradation rapide" }
  ]
};

if (typeof module !== 'undefined') module.exports = DATA;
