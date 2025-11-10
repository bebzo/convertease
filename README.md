# ConvertEase - Convertisseur de Fichiers Gratuit

Une application web moderne et gratuite pour convertir vos fichiers directement dans votre navigateur. 100% côté client, aucune donnée n'est envoyée à un serveur.

## 🚀 Fonctionnalités

- **HTML → PDF** : Convertissez vos fichiers HTML en PDF
- **Markdown → HTML** : Transformez vos documents Markdown en HTML stylisé
- **Markdown → PDF** : Convertissez directement Markdown en PDF
- **Conversion d'Images** : Convertissez entre JPG, PNG, et WebP

### Avantages

✅ 100% Gratuit  
✅ Conversion côté client (vos fichiers restent privés)  
✅ Aucune limite de taille ou de nombre de fichiers  
✅ Interface moderne et intuitive  
✅ Support du glisser-déposer  
✅ Responsive (mobile & desktop)

## 📦 Technologies Utilisées

- HTML5, CSS3, JavaScript (Vanilla)
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) - Conversion HTML vers PDF
- [Marked.js](https://github.com/markedjs/marked) - Parsing Markdown
- Canvas API - Conversion d'images

## 🌐 Déploiement sur Vercel

### Méthode 1 : Via GitHub (Recommandée)

Cette méthode permet des mises à jour automatiques à chaque push.

#### Étape 1 : Créer un dépôt GitHub

1. Allez sur [github.com](https://github.com) et connectez-vous
2. Cliquez sur le bouton "+" en haut à droite → "New repository"
3. Nommez votre dépôt (ex: `convertease`)
4. Choisissez "Public" ou "Private"
5. Ne cochez AUCUNE option (pas de README, .gitignore, etc.)
6. Cliquez sur "Create repository"

#### Étape 2 : Pousser le code vers GitHub

Dans le terminal de votre ordinateur, naviguez vers le dossier du projet et exécutez :

```bash
# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Initial commit - ConvertEase app"

# Ajouter le dépôt distant (remplacez USERNAME et REPO par vos valeurs)
git remote add origin https://github.com/USERNAME/REPO.git

# Pousser le code
git branch -M main
git push -u origin main
```

#### Étape 3 : Déployer sur Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "Add New..." → "Project"
3. Importez votre dépôt GitHub (il devrait apparaître dans la liste)
4. Vercel détectera automatiquement qu'il s'agit d'un site statique
5. Cliquez sur "Deploy"
6. Attendez 30-60 secondes ⏳
7. **C'est fait !** Votre site est en ligne 🎉

### Méthode 2 : Via Vercel CLI (Alternative)

Si vous préférez utiliser la ligne de commande :

```bash
# Installer Vercel CLI (une seule fois)
npm install -g vercel

# Se connecter à Vercel
vercel login

# Déployer (dans le dossier du projet)
vercel

# Suivez les instructions interactives
# Répondez "Yes" à la première question
# Acceptez les paramètres par défaut

# Pour déployer en production
vercel --prod
```

### Méthode 3 : Glisser-Déposer (La plus simple)

1. Compressez tous les fichiers du projet dans un fichier ZIP
2. Allez sur [vercel.com](https://vercel.com)
3. Glissez-déposez le fichier ZIP dans l'interface
4. Vercel déploiera automatiquement votre site

## 🔄 Mises à Jour

### Si vous avez déployé via GitHub :

```bash
# Après avoir modifié votre code
git add .
git commit -m "Description des modifications"
git push

# Vercel redéploiera automatiquement !
```

### Si vous avez déployé via CLI :

```bash
vercel --prod
```

## 📁 Structure du Projet

```
convertease/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── app.js             # Logique JavaScript
├── vercel.json        # Configuration Vercel
└── README.md          # Ce fichier
```

## 🎨 Personnalisation

### Changer les Couleurs

Dans `styles.css`, modifiez les variables CSS dans `:root` :

```css
:root {
    --primary-500: #0066FF;  /* Couleur principale */
    --primary-100: #E6F0FF;  /* Couleur claire */
    /* ... */
}
```

### Ajouter d'Autres Conversions

1. Ajoutez un nouveau bouton dans `index.html`
2. Créez une fonction de conversion dans `app.js`
3. Ajoutez l'extension de fichier acceptée dans `acceptedExtensions`

## 🐛 Dépannage

### Le déploiement échoue

- Vérifiez que tous les fichiers sont bien présents
- Assurez-vous que `vercel.json` est à la racine du projet

### Les conversions ne fonctionnent pas

- Vérifiez la console du navigateur (F12)
- Assurez-vous que les bibliothèques CDN sont accessibles
- Testez dans un autre navigateur

## 📝 Licence

Ce projet est libre d'utilisation. Vous pouvez le modifier et le redistribuer comme bon vous semble.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Support

Si vous rencontrez des problèmes, ouvrez une issue sur GitHub ou contactez-moi.

---

Fait avec ❤️ par MiniMax Agent
