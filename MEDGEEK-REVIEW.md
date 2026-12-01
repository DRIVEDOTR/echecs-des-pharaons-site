# Revue MedGeek — 1 décembre 2026

## Existant inspecté et conservé

Jeu Canvas avec moteur de coups, ordinateur, deux joueurs, caméra, galerie des personnages, sauvegarde locale ; espace historique avec frise, carte, dieux et atelier du scribe. Les fichiers de contenu historique, les personnages et les sept paysages sont conservés sans modification. Le dépôt privé n'est pas utilisé.

## Changements proposés

- Temple tamisé et hiéroglyphes, avec nouvel arrière-plan d'illustration généré pour ce projet, converti en JPEG. Ce décor est une évocation artistique, pas une reconstitution archéologique documentée.
- Bouton de bascule vers les paysages existants, sans changer l'état de la partie.
- Panneau de commandes plus lisible, cibles tactiles, aide de jeu, lien d'accès direct aux commandes, description des cases et sélection annoncées au clavier.
- Échap désélectionne la pièce. Confirmation avant de réinitialiser une partie commencée.
- Réduction des animations selon la préférence du navigateur.

## Vérification

`node --test tests/chess.test.cjs` : 6 tests, réussis. Arbre initial : 20, 400, 8 902 positions aux profondeurs 1, 2 et 3 ; roque et interdiction à travers une case attaquée, prise en passant, promotion, mat et pat. Ces tests exercent les fonctions du moteur existant.

Chrome : e2–e4 au clavier, sauvegarde, annulation puis reprise ; bascule décor ; ouverture de l'histoire et de sa frise. Aucun message d'erreur console capturé dans ces parcours. Affichage 390 × 844 et grand écran inspectés visuellement, sans débordement horizontal constaté. Les fonctions historiques autres que la frise n'ont pas toutes été rejouées.

## Limites et suite

Le moteur existant ne tranche pas les nulles par répétition, règle des 50 coups et matériel insuffisant. L'aide l'indique. Ne pas annoncer une conformité complète aux règles de compétition. Un plateau HTML alternatif et des annonces plus détaillées permettraient d'améliorer encore l'accès par lecteur d'écran ; l'annonce de la case ne constitue pas à elle seule une certification d'accessibilité.

Tests Safari/iPhone réels et évaluation comparative de l'ordinateur à prévoir. Pas de fusion ni déploiement avant validation.
