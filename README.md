# Rotaract Club de Léogâne — site multipage (HTML/CSS/JS vanilla)
## Lancer le site
Double-cliquez sur index.html : aucun serveur nécessaire (internet requis pour les polices et la carte).
## Dossiers
- Pages : index, histoire, mandats, membres, bureau, actions, galerie, rejoindre, contact (.html à la racine)
- css/style.css : design (variables de couleurs en tête de fichier)
- js/ : data (chargement JSON), navigation (header/footer communs), animations, counter, timeline, gallery, form, main (point d'entrée)
- data/ : TOUTES les informations (fichiers .js contenant des données JSON). assets/images, assets/icons, assets/fonts. Logo : assets/images/logos/logo.png
## Mettre à jour (fichiers data/*.js uniquement, aucun autre code à toucher)
- informations-club.js : date de fondation (compteur), contacts, lieu/heure des réunions, réseaux, thème du district, image du hero, formEndpoint
- mandats.js : un objet par mandat (copier un bloc existant) ; bureau.js : comité actuel ; membres.js ; projets.js ; evenements.js ; galerie.js
- Exemples — membre : {"nom":"…","fonction":"…","bio":"…","annee":"2020","photo":"assets/images/membres/x.jpg"} ; galerie : {"src":"assets/images/…","legende":"…","categorie":"…","mandat":"2026-2027"}
- Syntaxe : virgules entre objets, guillemets doubles, `null` si inconnu. Une virgule oubliée fait disparaître les données : ouvrez la console (F12) en cas de doute.
## Formulaire
Créez un formulaire sur formspree.io et collez l'URL dans `formEndpoint`. Vide = le site annonce que l'envoi est indisponible (aucun faux succès).
## Évolutions
Admin sécurisé et upload de photos : backend requis (Supabase, Firebase…).

## Thème de l'année (automatique)
L'année rotarienne en cours est calculée toute seule (1er juillet -> 30 juin). Le thème affiché vient de `themes` dans data/informations-club.js.
Chaque 1er juillet, ajoutez une entrée pour la nouvelle année. Un site statique ne peut pas lire rotary.org directement (blocage du navigateur) : la section propose donc des liens vers rotary.org et le site du district.
