# Visuels modales premium — préparation hors publication

Candidat KLASSCIv2 #2013 : 0929082 ; base f7e78b7, arbre identique à c0718f3 (#2010). Recette Chromium quatre tailles passée ; audit Composer #2024 bloquant. Les captures proviennent de fixtures Blade, pas d'une instance réelle. 

Télécharger les ZIP **originaux** (ne pas les recompresser, leurs SHA256 sont vérifiés) :
- Avant : https://github.com/James10192/KLASSCIv2/actions/runs/48415942794/artifacts/16340412240
- Après : https://github.com/James10192/KLASSCIv2/actions/runs/48586438996/artifacts/16426340644

Avec Python 3 et Pillow installé dans un environnement de travail isolé :

```sh
python scripts/preparer_visuels_modales.py --avant /chemin/avant.zip --apres /chemin/apres.zip --output /chemin/visuels-a-revoir
```

Le script produit 24 WebP et un manifest : 4 paires avant/après (réinscription sélection et confirmation transfert sur téléphone et bureau), 16 autres vues après seulement. Chaque source est liée au run, SHA et artefact. Dimensions réellement disponibles 390×844 et 1440×1000, DPR 1, sans agrandissement ; limites par rapport au standard 390×844 DPR 2 / 1440×900. Budget 200 kB par fichier. Captures de démonstration à examiner individuellement ; ne pas publier si état, cadrage, droits ou données non conformes. Ne pas utiliser un écran de harnais comme capture de l'application réelle.

Après acceptation visuelle, copier seulement les fichiers approuvés dans public/img/changelog/2026-12/ et dans public/images/nouveautes/2026-12/ du dépôt applicatif selon les entrées correspondantes, avec mention CI — données de démonstration / CI — demo data ; ajouter les liens FR/EN et Nouveautés, vérifier existence des fichiers et poids. Préférer les visuels authentifiés presentation si accessibles. Le script ne publie, ne pousse et ne modifie aucun changelog. Ne pas solder le registre avant la publication complète ni propager sans recette réelle.


## Sélection mobile intégrée au brouillon

Source avant : c0718f3, run 48415942794, artefact 16340412240. Source après : 0929082, run 48586438996, artefact 16426340644. Les six images ont été inspectées : plein écran mobile 390×844 DPR 1, données fictives. Pas de capture authentifiée tenant. La comparaison concerne seulement la sélection groupée au même état ; le transfert n'est pas retenu pour ce comparatif (arrière-plan du harnais). Les vues classe, doublons, diagnostic et export sont après seules. Le cadrage bureau et le DPR 2 restent à compléter avant publication.

| Fichier | Empreinte Git blob |
|---|---|
| reinscription-selection-telephone-avant-ci-c0718f3.webp | `816ad0917b63eecb27552cd85cbb525cfebd7653` |
| reinscription-selection-telephone-apres-ci-0929082.webp | `cd0a6db84fc9ef4972014b39d5d1e7ef52264456` |
| classe-telephone-apres-ci-0929082.webp | `5da24f9959974bf1187f455ff564a8f4164a2ef4` |
| doublons-telephone-apres-ci-0929082.webp | `8cc890e0ddee5fce0d03ed0d25cbd6ab9195e01a` |
| reinscription-diagnostic-telephone-apres-ci-0929082.webp | `2a9b413e644d00fce4bc8e00b28aab664d184cea` |
| export-etudiants-telephone-apres-ci-0929082.webp | `883fda53ae1677c6de7b92c9b9071657194f9e5b` |
