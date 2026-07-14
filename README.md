# Carte d'anniversaire numérique

Ce mini site statique propose une page unique élégante pour souhaiter un joyeux anniversaire avec :

- un design moderne et responsive,
- des animations de confettis, ballons et étoiles,
- un lecteur audio pour la musique de fête,
- un mode sombre,
- un effet de feu d'artifice au clic sur le titre,
- une expérience compatible GitHub Pages.

## Structure

- index.html : structure HTML de la page
- style.css : styles et animations
- script.js : interactions, audio, confettis, mode sombre
- assets/music/happy-birthday.mp3 : musique de fête par défaut
- assets/music/your-song.mp3 : emplacement prêt pour votre propre musique MP3
- assets/images : dossier pour votre photo au format JPG, PNG, WEBP ou GIF
- assets/svg : illustrations SVG libres d'usage

## Déploiement sur GitHub Pages

1. Poussez ce dossier sur un dépôt GitHub.
2. Dans les paramètres du dépôt, ouvrez la section Pages.
3. Sélectionnez la branche principale comme source.
4. Le site sera disponible à l'adresse : `https://<votre-utilisateur>.github.io/<nom-du-depot>/`

## Lancer localement

Vous pouvez ouvrir le fichier index.html directement dans votre navigateur ou lancer un petit serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrez http://localhost:8000.
