# Guide d'Installation pour Windows

## Problèmes Courants et Solutions

### ❌ Erreur : 'npm' n'est pas reconnu

**Cause** : Node.js ou npm n'est pas installé ou n'est pas dans le PATH.

**Solution** :
1. Téléchargez Node.js depuis https://nodejs.org/ (version LTS recommandée)
2. Installez avec les options par défaut
3. Redémarrez votre terminal PowerShell/CMD
4. Vérifiez l'installation :
```bash
node --version
npm --version
```

---

### ✅ Installation Étape par Étape (Windows)

#### 1. Vérifier Node.js

```powershell
# PowerShell - Vérifier si Node.js est installé
node --version
npm --version
```

Si ces commandes ne fonctionnent pas, installez Node.js d'abord.

#### 2. Installer les Dépendances

**Ouvrez PowerShell dans le dossier Dataset_lora** puis :

```powershell
# Étape 1 : Installer concurrently dans la racine
npm install

# Étape 2 : Installer les dépendances du serveur
cd server
npm install
cd ..

# Étape 3 : Installer les dépendances du client
cd client
npm install
cd ..
```

**OU utilisez le script automatique** :

```powershell
npm install
npm run setup
```

#### 3. Vérifier l'Installation

```powershell
# Vérifier que les dossiers node_modules existent
dir server\node_modules
dir client\node_modules
```

---

### 🚀 Démarrage de l'Application

```powershell
# Depuis le dossier racine Dataset_lora
npm run dev
```

**Vous devriez voir** :
```
[0] > lora-dataset-server@1.0.0 dev
[0] > node index.js
[1] > lora-dataset-client@1.0.0 dev
[1] > vite
[0]
[0] 🚀 Serveur backend démarré sur http://localhost:3001
[1]
[1]   VITE v5.0.8  ready in 500 ms
[1]   ➜  Local:   http://localhost:5173/
```

**Ouvrez** : http://localhost:5173

---

### 🔧 Résolution de Problèmes Windows

#### Problème : "Cannot find module"

**Solution** :
```powershell
# Supprimer tous les node_modules
Remove-Item -Recurse -Force node_modules, server\node_modules, client\node_modules -ErrorAction SilentlyContinue

# Réinstaller
npm install
cd server
npm install
cd ..
cd client
npm install
cd ..
```

#### Problème : "Port already in use"

**Solution** :
```powershell
# Trouver quel processus utilise le port 3001
netstat -ano | findstr :3001

# Tuer le processus (remplacer PID par le numéro trouvé)
taskkill /PID <PID> /F
```

#### Problème : Scripts PowerShell désactivés

Si vous voyez : *"running scripts is disabled on this system"*

**Solution** :
```powershell
# Exécuter PowerShell en tant qu'administrateur
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Problème : Concurrently ne fonctionne pas

**Solution alternative - Lancer manuellement** :

**Terminal 1** (Backend) :
```powershell
cd server
npm run dev
```

**Terminal 2** (Frontend) :
```powershell
cd client
npm run dev
```

---

### 📋 Checklist d'Installation

- [ ] Node.js 18+ installé (`node --version`)
- [ ] npm installé (`npm --version`)
- [ ] Terminal ouvert dans `Dataset_lora`
- [ ] `npm install` exécuté dans la racine
- [ ] `npm install` exécuté dans `server/`
- [ ] `npm install` exécuté dans `client/`
- [ ] Ports 3001 et 5173 disponibles
- [ ] LLM Studio tourne sur localhost:1234

---

### 🎯 Installation en Une Ligne (Windows)

Copiez-collez dans PowerShell :

```powershell
npm install; npm run setup; echo "Installation terminée ! Lancez 'npm run dev'"
```

---

### 🔍 Vérifier que Tout Fonctionne

```powershell
# Vérifier les dépendances backend
cd server
npm list --depth=0

# Vérifier les dépendances frontend
cd ..\client
npm list --depth=0

# Retourner à la racine
cd ..
```

**Résultat attendu** :
- `express`, `cors`, `axios`, `archiver` dans server
- `react`, `react-dom`, `vite`, `tailwindcss` dans client

---

### 💡 Commandes Utiles Windows

```powershell
# Nettoyer le cache npm
npm cache clean --force

# Voir les processus Node en cours
tasklist | findstr node

# Ouvrir automatiquement le navigateur
Start-Process "http://localhost:5173"

# Voir les logs détaillés
npm run dev --verbose
```

---

### 📞 Besoin d'Aide ?

Si vous rencontrez encore des problèmes :

1. **Vérifiez la version de Node.js** :
   - Minimum requis : Node 18+
   - Recommandé : Node 20 LTS

2. **Antivirus** :
   - Certains antivirus bloquent npm
   - Ajoutez une exception pour Node.js

3. **Droits Administrateur** :
   - Essayez d'exécuter PowerShell en tant qu'administrateur

4. **Chemin avec espaces** :
   - Évitez les chemins avec espaces : `C:\Users\mon nom\` → `C:\Users\monnom\`

---

## Installation Réussie ! ✅

Vous devriez maintenant pouvoir lancer :

```powershell
npm run dev
```

Et accéder à l'application sur **http://localhost:5173** 🚀
