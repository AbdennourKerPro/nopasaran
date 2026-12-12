# No Pasarán

Enquête documentaire francophone sur le Front national et le Rassemblement national. Site statique en Astro, TypeScript et CSS. Polices locales et recherche dans le navigateur, sans base de données.

## Développement

Avec Node 24 et npm, lancer `npm ci` puis `npm run dev`.

- `npm run check` vérifie les types.
- `npm run build` produit le site dans `dist/`.
- `npm run preview` sert la dernière compilation.
- `npm test` vérifie la compilation avec Google Chrome, Playwright et axe. Les réponses sont servies en mémoire depuis dist. Utiliser CHROME_CHANNEL=chromium avec un Chromium installé via Playwright si Chrome est absent.

## Édition

Les chapitres, sources et fiches partagent le registre typé [archive.ts](src/data/archive.ts). Les identifiants sont permanents. Utiliser la date du fait, le mandat à cette date, les arguments contradictoires, le statut des recours et un lien précis. Vérifier les extraits sur l’original, relire la synthèse, mettre à jour les dates et consigner les changements de fond dans la page de rectifications. Les fichiers de conception décrivent le projet initial.

## Vercel

Importer AbdennourKerPro/nopasaran depuis GitHub, racine du dépôt, préréglage Astro, Node 24, commande npm run build et sortie dist. Aucune clé requise. Vérifier avant une diffusion publique les mentions de publication, l’accès au canal de correction et les décisions judiciaires. La branche main est destinée à la production, les branches de travail aux aperçus.
