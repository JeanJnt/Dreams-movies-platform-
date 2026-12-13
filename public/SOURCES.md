# Ressources graphiques et 3D de Dreams Movies — sources et licences

| Fichier | Source | Licence | Usage |
|---|---|---|---|
| `brand/logo-blanc.svg`, `brand/icone.svg`, `icon-*.png`, `src/app/icon.svg`, `src/app/apple-icon.png` | Logo de Dreams Movies, fourni par le propriétaire du projet | Propriété du projet | Logo (étoile entre deux croissants), icônes de l'appli |
| `hdri/studio_small_09_1k.hdr` | Poly Haven, « Studio Small 09 » — https://polyhaven.com/a/studio_small_09 | CC0 1.0 | Éclairage studio et reflets des boîtiers et disques |
| `textures/materials/plastic-black/*` | ambientCG, « Plastic 012 A » — https://ambientcg.com/view?id=Plastic012A | CC0 1.0 | Grain de la coque des boîtiers |
| `textures/materials/paper-cover/*` | ambientCG, « Paper 001 » — https://ambientcg.com/view?id=Paper001 | CC0 1.0 | Papier des jaquettes et livrets |

Modélisés pour Dreams Movies, par code (aucun fichier tiers) :
- le boîtier DVD paramétrique (`src/components/three/dreams/caseModel.ts`, à partir de `models/dvdStandard.ts`) : coque, tranche, charnière, moyeu à pétales, fermetures, plateaux pivotants ;
- le disque aux cotes réelles et son matériau de diffraction (`dreams/disc.ts`, `dreams/discMaterial.ts`) ;
- les jaquettes, tranches et étiquettes, imprimées dans des canevas à partir des données du film (`dreams/jacket.ts`, `models/discTemplates.ts`).

Les affiches et images des films viennent de TMDB (servies par `/api/img`) et ne sont jamais stockées dans des fichiers du projet.

## Images des thèmes de films (`public/themes/`)

Choisies et vérifiées pour les thèmes de films (recherche détaillée : `design-system/dreams-movies/themes-films.md`). Redimensionnées et recompressées ; les fichiers modifiés gardent la licence de l'original.

| Fichier | Source | Licence | Thème |
|---|---|---|---|
| `themes/vent.jpg` | Studio Ghibli, *Le vent se lève*, image officielle — https://www.ghibli.jp/gallery/kazetachinu024.jpg | © 2013 Hayao Miyazaki/Studio Ghibli, NDHDMTK. Images mises à disposition par le studio « dans la limite du bon sens » (pas une licence libre : usage personnel, non commercial) | Le vent se lève |
| `themes/yume.jpg` | Vincent van Gogh, *Champ de blé aux corbeaux* (1890) — https://commons.wikimedia.org/wiki/File:Vincent_Van_Gogh_-_Wheatfield_with_Crows.jpg | Domaine public | Rêves |
| `themes/closeup.jpg` | Digital Yard Sale, « Old paper 6 » — https://commons.wikimedia.org/wiki/File:Old_paper6.jpg | Domaine public | Close-Up |
| `themes/lynch.jpg` | tommybuddy (Pixabay), rideau de scène rouge — https://commons.wikimedia.org/wiki/File:Curtain-939464.jpg | CC0 1.0 | Twin Peaks |
| `themes/mood.jpg` | Damas de soie rouge, Chine, XIXᵉ siècle, Cooper Hewitt, Smithsonian Design Museum — https://commons.wikimedia.org/wiki/File:Textile_(China),_19th_century_(CH_18454275).jpg | Domaine public | In the Mood for Love |
| `themes/lily.jpg` | *All About Lily Chou-Chou* (Shunji Iwai, 2001), image du film (rizière) — TMDB, https://image.tmdb.org/t/p/original/eP9qVo7HGMi3wxG9Tsnutuh8nlf.jpg | © 2001 Lily Chou-Chou Partners. Image du film, utilisée pour un usage privé, à la demande du propriétaire du projet | All About Lily Chou-Chou |
