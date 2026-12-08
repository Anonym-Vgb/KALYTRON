# KALYTRON Technologies — site complet

## Direction artistique
Identité éditoriale et architecturale : charbon, ivoire minéral, gris pierre et accent terre cuite. Pas de néons, de gradients IA ni d'effets décoratifs excessifs.

## Contenu
- Présentation de l'entreprise et expertises
- Section Éducation / KALYTRON Learning : informatique fondamentale, bureautique professionnelle, outils numériques
- Présentation des axes de recherche
- Projets de démonstration clairement identifiés comme concepts
- Formulaires de contact et de demande de formation
- Pages Mentions légales, Confidentialité, 404, SEO de base
- Responsive, navigation mobile, accessibilité de base

## Hébergement recommandé : Cloudflare Pages
Pour ce site principalement statique, Cloudflare Pages est le choix recommandé : diffusion CDN, HTTPS, déploiement depuis GitHub et fonctions serveur sans administrer un VPS. Les fonctions Pages sont déployées depuis le dossier `functions/`. Voir la documentation officielle :
https://developers.cloudflare.com/pages/

### Déploiement
1. Extraire cette archive.
2. Créer un dépôt GitHub privé ou public et y pousser le contenu du dossier.
3. Dans Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
4. Sélectionner le dépôt.
5. Build command : laisser vide.
6. Build output directory : `.` (les fichiers du site sont à la racine de l'archive).
7. Déployer. Le dossier `functions/api/contact.js` est automatiquement détecté pour la route `/api/contact`.
8. Tester le site sur le domaine `*.pages.dev`.
9. Ajouter un domaine personnalisé depuis Pages → Custom domains, après avoir acheté et vérifié le domaine.

## Activer les formulaires (obligatoire avant ouverture)
Les formulaires sont reliés à une fonction serveur. Pour expédier les demandes par e-mail :
1. Créer un compte Resend et vérifier un domaine d'envoi.
2. Générer une clé API Resend.
3. Dans Cloudflare Pages → Settings → Variables and Secrets, ajouter les secrets suivants :
   - `RESEND_API_KEY` : clé API Resend
   - `CONTACT_EMAIL` : adresse qui reçoit les demandes
   - `FROM_EMAIL` : adresse expéditrice autorisée chez Resend, par exemple `KALYTRON <noreply@votredomaine.tld>`
4. Redéployer le site.
5. Tester les deux formulaires. Tant que ces variables ne sont pas configurées, les formulaires répondent explicitement qu'ils ne sont pas activés.

Aucun mot de passe ni aucune clé secrète ne doit être placé dans les fichiers du site ou dans GitHub.

## Avant publication officielle
- Confirmer la disponibilité juridique du nom KALYTRON et du domaine.
- Compléter les mentions légales avec la dénomination, la forme juridique, l'adresse et les identifiants exacts.
- Adapter la politique de confidentialité aux traitements réellement effectués et à la législation applicable.
- Coordonnées actuellement intégrées : +226 54 51 33 98 et kalytron01@gmail.com. Vérifier qu'elles sont bien destinées à être publiques.
- Confirmer les programmes, durées, calendrier et disponibilités. Les cours sont individuels, en présentiel à Ouagadougou ou à distance ; les tarifs sont communiqués sur demande.
- Ne pas annoncer d'accréditation, de certification ou de références clients non obtenues.
- Vérifier l'adresse du sitemap si le domaine final change.

## Limites assumées
Le site et les formulaires sont prêts techniquement, mais les demandes ne seront réellement envoyées qu'après configuration Resend. Il n'y a pas encore de portail apprenant, paiement en ligne, gestion des comptes, espace administrateur ou LMS. Ces modules nécessitent une phase produit distincte.
