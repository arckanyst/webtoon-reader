# Webtoon Reader

Une application mobile pour lire, depuis son téléphone, les webtoons déjà téléchargés sur son PC.
Elle se connecte à **WebtoonBox**, mon serveur personnel qui télécharge les séries : la bibliothèque,
les chapitres et les pages arrivent par son API, rien n'est stocké sur le téléphone.

## L'API utilisée

L'API JSON de WebtoonBox (FastAPI), qui tourne sur le même PC qu'Expo :

| Écran | Appel |
|---|---|
| Bibliothèque | `GET /api/library` |
| Série | `GET /api/library/{serie}` |
| Lecteur | `GET /api/library/{serie}/{chapitre}` |
| Images | `GET /media/...` |

L'adresse du serveur est trouvée automatiquement (`api.js`) : c'est l'adresse IP du PC qu'Expo Go
utilise déjà, sur le port 8000. Pour en forcer une autre, créer un fichier `.env` :
`EXPO_PUBLIC_API_URL=http://192.168.1.20:8000`.

## Installer et lancer

```bash
npm install
npx expo start
```

Puis scanner le QR code avec Expo Go. Le téléphone et le PC doivent être sur le même réseau
(le partage de connexion du téléphone marche bien) et WebtoonBox doit accepter les connexions
du réseau local (port `0.0.0.0:8000:8000` dans son `docker-compose.yml`).

## Organisation du code

```
App.js                     choix de l'écran affiché (state) + bouton retour Android
api.js                     adresse du serveur et fonction getJson
screens/LibraryScreen.js   bibliothèque : recherche + grille de séries (FlatList)
screens/SeriesScreen.js    couverture, résumé dépliable, liste des chapitres (FlatList)
screens/ReaderScreen.js    pages du chapitre (FlatList), précédent / suivant
components/Header.js       barre du haut avec bouton retour
components/SeriesCard.js   carte d'une série
components/PageImage.js    une page en pleine largeur, aux bonnes proportions
components/ChapterPicker.js  modale pour changer de chapitre
components/StateView.js    états chargement / erreur (avec Réessayer) / liste vide
```

## Les exigences du projet

- **useState** : écran affiché, recherche, chargement, erreur, résumé déplié, modale ouverte.
- **useEffect** : chargement des données (`[]`, `[seriesId]`, `[chapterId]`), taille des images
  (`[uri]`), bouton retour Android (`[screen]`).
- **StyleSheet** et styles conditionnels : appui (`pressed`), chapitre en cours dans la modale,
  bouton Suivant grisé au dernier chapitre.
- **Modal** : choix du chapitre, fermée par « Fermer » ou le bouton retour Android (`onRequestClose`).
- **Pressable** avec retour visuel sur chaque bouton, carte et chapitre.
- **FlatList** : bibliothèque, chapitres, pages.
- **API** : état de chargement et message d'erreur avec bouton Réessayer.
- **3 pages** + 1 modale.

Les séries marquées adultes par le serveur ne sont pas affichées.

## Captures d'écran

_À ajouter : bibliothèque, page série, lecteur, modale des chapitres._

## Usage de l'IA

J'ai utilisé **Claude Code** (l'assistant de programmation d'Anthropic) tout au long du projet.

**Ce que l'IA a fait :**

- **Étudier la faisabilité :** à partir de l'énoncé et du cours, elle a vérifié que mon serveur
  WebtoonBox avait déjà l'API nécessaire (`/api/library`, etc.) et ce qu'il fallait changer pour
  qu'un téléphone puisse l'appeler (ouvrir le port 8000 au réseau local).
- **Générer le code :** la première version des 3 écrans et des 5 composants, en suivant les notions
  du cours (useState, FlatList, Pressable, Modal, StyleSheet) et sans librairie de navigation.
- **Tester :** elle a lancé l'application dans un navigateur au format mobile, avec une fausse
  bibliothèque, pour vérifier chaque écran, la modale et le message d'erreur.
- **Corriger un bug que j'ai trouvé sur mon téléphone :** les pages s'affichaient floues. Elle a
  mesuré les images (environ 800 × 15 000 px) et expliqué qu'Android les réduit à 2048 px de haut.
  La correction est `resizeMethod="none"`, avec `windowSize` pour limiter la mémoire.
- **Relire le projet par rapport à l'énoncé :** elle a trouvé un bouton sans retour visuel
  (« Lire la suite ») et l'a corrigé.
- **Rédiger :** une première version de ce README.

**Ce que j'ai fait moi-même :** choisir le sujet et brancher l'application sur mon propre serveur,
tester sur mon téléphone avec Expo Go, signaler les problèmes, et relire le code pour pouvoir
expliquer chaque ligne.
