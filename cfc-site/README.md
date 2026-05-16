# 🎨 CFC Peintre · Chapitre 1.5

Site de révision interactif pour le CFC de peintre en bâtiment, couvrant le **chapitre 1.5 — Technique d'application** (pages 283-302 du manuel *Technologie pour Peintre*).

## 📚 Contenu

- **Classification des supports** — Inorganiques (minéral, métaux) vs organiques (végétal, plastique)
- **Examen des supports** — Les 5 méthodes (visuel, humidité, solidité, absorption, alcalinité)
- **Défauts & Solutions** — 65+ défauts avec illustrations, filtrables par catégorie
  - 🪵 Bois (13 défauts)
  - ⚙️ Métaux (7 défauts)
  - 🧱 Matériaux minéraux (20 défauts)
  - 🎨 Peintures & revêtements (25 défauts)
- **QCM** — 20 questions à choix multiples avec score et feedback
- **Flashcards** — 35 cartes recto/verso pour mémorisation rapide

## 🚀 Mise en ligne sur GitHub Pages

### 1. Créer le repo sur GitHub

```bash
# Créer un nouveau repo public nommé "CFC-Peintre-1-5" sur github.com/nishiki1213
```

### 2. Pousser les fichiers

```bash
cd cfc-site
git init
git add .
git commit -m "Site de révision CFC chapitre 1.5"
git branch -M main
git remote add origin https://github.com/nishiki1213/CFC-Peintre-1-5.git
git push -u origin main
```

### 3. Activer GitHub Pages

1. Va sur le repo → **Settings** → **Pages**
2. Source : `Deploy from a branch`
3. Branch : `main` / `/ (root)`
4. **Save**
5. Le site sera dispo à : `https://nishiki1213.github.io/CFC-Peintre-1-5/`

## 🏗️ Structure

```
cfc-site/
├── index.html              # Point d'entrée
├── css/
│   └── style.css           # Tous les styles
├── js/
│   ├── data.js             # Contenu (théorie + QCM + flashcards)
│   ├── illustrations.js    # Illustrations SVG des défauts
│   └── app.js              # Logique navigation, quiz, etc.
└── README.md
```

## 💡 Utilisation

- **Sur mobile** : optimisé pour usage sur téléphone
- **Hors ligne** : aucune dépendance externe, fonctionne sans connexion une fois chargé
- **Onglets** : navigue entre les 5 modes selon ton humeur
- **Filtres défauts** : clique sur une catégorie pour ne voir que ce type
- **Cartes défaut** : clique pour révéler la solution

## 📝 Modifier le contenu

Tout le contenu est dans `js/data.js`. Format simple, facile à compléter avec d'autres chapitres.

---

Bonne chance pour ton CFC Ryan 💪
