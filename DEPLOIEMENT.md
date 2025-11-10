# 🚀 Guide de Déploiement Rapide - Vercel

## Prérequis
✅ Compte GitHub (déjà fait !)  
✅ Compte Vercel connecté à GitHub (déjà fait !)  

## 📋 Étapes de Déploiement (5 minutes)

### 1️⃣ Créer un Dépôt GitHub

1. Allez sur https://github.com/new
2. Nom du dépôt : `convertease` (ou un autre nom de votre choix)
3. Visibilité : **Public** (recommandé) ou Private
4. ⚠️ **NE COCHEZ RIEN** (pas de README, .gitignore, licence)
5. Cliquez sur **"Create repository"**

### 2️⃣ Uploader les Fichiers sur GitHub

Vous avez **2 options** :

#### Option A : Via l'Interface Web (Plus Simple)

1. Sur la page de votre nouveau dépôt, cliquez sur **"uploading an existing file"**
2. Glissez-déposez TOUS ces fichiers :
   - `index.html`
   - `styles.css`
   - `app.js`
   - `vercel.json`
   - `README.md`
3. Écrivez un message de commit : `Initial commit`
4. Cliquez sur **"Commit changes"**

#### Option B : Via Git (Si vous avez Git installé)

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
git init
git add .
git commit -m "Initial commit - ConvertEase"
git remote add origin https://github.com/VOTRE-USERNAME/convertease.git
git branch -M main
git push -u origin main
```

Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub.

### 3️⃣ Déployer sur Vercel

1. Allez sur https://vercel.com/dashboard
2. Cliquez sur **"Add New..."** → **"Project"**
3. Vous verrez votre dépôt `convertease` dans la liste
4. Cliquez sur **"Import"** à côté de votre dépôt
5. Sur la page de configuration :
   - **Project Name** : laissez `convertease` (ou changez)
   - **Framework Preset** : laissez "Other" (détection automatique)
   - **Root Directory** : `.` (laissez par défaut)
   - **Build Settings** : laissez vide (site statique)
6. Cliquez sur **"Deploy"**
7. Attendez 30-60 secondes... ⏳

### 4️⃣ C'est Fait ! 🎉

Vercel vous montrera :
- ✅ Une animation de célébration
- 🔗 L'URL de votre site : `https://convertease-xxx.vercel.app`
- 📊 Des statistiques de déploiement

Cliquez sur **"Visit"** pour voir votre application en ligne !

## 🔗 URLs Importantes

Après le déploiement, vous aurez :
- **URL de Production** : `https://votre-projet.vercel.app`
- **Dashboard Vercel** : https://vercel.com/dashboard
- **Votre Dépôt GitHub** : `https://github.com/VOTRE-USERNAME/convertease`

## 🔄 Faire des Modifications

Pour mettre à jour votre site :

### Via GitHub (Web)

1. Allez sur votre dépôt GitHub
2. Cliquez sur le fichier à modifier
3. Cliquez sur l'icône crayon ✏️
4. Faites vos modifications
5. Cliquez sur **"Commit changes"**
6. Vercel redéploiera automatiquement ! (30 secondes)

### Via Git (Terminal)

```bash
# Modifiez vos fichiers
# Puis :
git add .
git commit -m "Description de la modification"
git push

# Vercel redéploie automatiquement !
```

## 🎨 Personnaliser le Nom de Domaine

### Changer le Sous-Domaine Vercel

1. Dans Vercel Dashboard → Votre projet
2. **Settings** → **Domains**
3. Ajoutez : `votre-nom-personnalise.vercel.app`

### Ajouter un Domaine Personnalisé (Optionnel)

1. Achetez un domaine (Namecheap, GoDaddy, etc.)
2. Dans Vercel : **Settings** → **Domains** → **Add Domain**
3. Suivez les instructions pour configurer le DNS

## ❓ Problèmes Fréquents

### "Repository not found"
→ Vérifiez que Vercel a accès à votre compte GitHub  
→ Allez dans **Account Settings** → **Connected Accounts** → **GitHub** → **Reconnect**

### "Build Failed"
→ Vérifiez que tous les fichiers sont sur GitHub  
→ Le fichier `vercel.json` doit être à la racine

### Le site ne s'affiche pas correctement
→ Videz le cache du navigateur (Ctrl + F5)  
→ Vérifiez la console (F12) pour les erreurs

## 🆘 Besoin d'Aide ?

- 📧 Documentation Vercel : https://vercel.com/docs
- 💬 Support Vercel : https://vercel.com/support
- 📚 Documentation GitHub : https://docs.github.com

## ✅ Checklist Finale

Avant de déployer, vérifiez que vous avez :
- [ ] Créé un dépôt GitHub
- [ ] Uploadé tous les fichiers (5 fichiers minimum)
- [ ] Connecté Vercel à GitHub
- [ ] Lancé le déploiement
- [ ] Testé l'URL de production

---

**Temps total estimé : 5-10 minutes**

Bonne chance ! 🚀
