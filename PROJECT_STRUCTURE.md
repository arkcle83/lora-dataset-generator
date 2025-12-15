# Structure du Projet

## Vue d'ensemble

```
Dataset_lora/
│
├── 📄 package.json              # Scripts concurrently pour lancer client+server
├── 📄 README.md                 # Documentation complète
├── 📄 QUICKSTART.md             # Guide de démarrage rapide
├── 📄 EXAMPLES.md               # Exemples de captions générées
├── 📄 .gitignore                # Fichiers à ignorer par Git
├── 📄 .env.example              # Exemple de configuration
│
├── 📁 server/                   # Backend Node.js + Express
│   ├── 📄 package.json          # Dépendances backend
│   ├── 📄 index.js              # Serveur Express + routes API
│   ├── 📁 services/
│   │   └── 📄 llmStudioAPI.js   # Interface LLM Studio (fourni)
│   └── 📁 utils/
│       └── 📄 zipGenerator.js   # Création archives ZIP
│
└── 📁 client/                   # Frontend React + Vite
    ├── 📄 package.json          # Dépendances frontend
    ├── 📄 vite.config.js        # Configuration Vite + proxy
    ├── 📄 tailwind.config.js    # Thème Tailwind (Gradio dark)
    ├── 📄 postcss.config.js     # PostCSS config
    ├── 📄 index.html            # Point d'entrée HTML
    │
    └── 📁 src/
        ├── 📄 main.jsx          # Entry point React
        ├── 📄 App.jsx           # Composant racine (layout)
        ├── 📄 index.css         # Styles Tailwind + custom
        │
        ├── 📁 components/       # Composants React UI
        │   ├── 📄 ImageUploader.jsx    # Drag & drop zone
        │   ├── 📄 ConfigPanel.jsx      # Panneau configuration
        │   ├── 📄 PreviewGrid.jsx      # Grille images
        │   ├── 📄 ImageCard.jsx        # Carte image + caption
        │   ├── 📄 ExportPanel.jsx      # Panneau export
        │   └── 📄 ProgressBar.jsx      # Barre progression
        │
        ├── 📁 hooks/            # Custom React Hooks
        │   ├── 📄 useImageUpload.js       # Gestion images
        │   ├── 📄 useCaptionGeneration.js # Génération captions
        │   └── 📄 useExport.js            # Export ZIP
        │
        └── 📁 services/         # Services API
            └── 📄 api.js        # Client Axios

```

## Fichiers Clés

### Backend

| Fichier | Rôle | Lignes |
|---------|------|--------|
| `server/index.js` | Serveur Express, routes API | ~80 |
| `server/services/llmStudioAPI.js` | Interface LLM Studio (copie exacte fournie) | ~120 |
| `server/utils/zipGenerator.js` | Génération archives ZIP | ~30 |

**Total Backend** : ~230 lignes de code

### Frontend

| Fichier | Rôle | Lignes |
|---------|------|--------|
| `client/src/App.jsx` | Layout principal, orchestration | ~120 |
| `client/src/components/ImageUploader.jsx` | Zone drag & drop | ~40 |
| `client/src/components/ConfigPanel.jsx` | Panneau config + health check | ~80 |
| `client/src/components/ImageCard.jsx` | Carte image + édition caption | ~70 |
| `client/src/components/PreviewGrid.jsx` | Grille responsive | ~25 |
| `client/src/components/ExportPanel.jsx` | Stats + bouton export | ~70 |
| `client/src/components/ProgressBar.jsx` | Barre progression | ~20 |
| `client/src/hooks/useImageUpload.js` | État images, validation | ~70 |
| `client/src/hooks/useCaptionGeneration.js` | Génération + retry logic | ~80 |
| `client/src/hooks/useExport.js` | Download ZIP | ~40 |
| `client/src/services/api.js` | Client HTTP | ~25 |

**Total Frontend** : ~640 lignes de code

## Technologies Utilisées

### Backend
- **Node.js** 18+ avec modules ES6
- **Express** 4.18 - Serveur HTTP
- **Axios** 1.6 - Appels HTTP vers LLM Studio
- **Archiver** 6.0 - Génération ZIP
- **CORS** - Cross-origin requests

### Frontend
- **React** 18.2 - Library UI
- **Vite** 5.0 - Build tool & dev server
- **Tailwind CSS** 3.4 - Styles utility-first
- **React Dropzone** 14.2 - Drag & drop
- **React Hot Toast** 2.4 - Notifications
- **Axios** 1.6 - Client HTTP

## Ports Utilisés

| Service | Port | URL |
|---------|------|-----|
| Backend Express | 3001 | http://localhost:3001 |
| Frontend Vite | 5173 | http://localhost:5173 |
| LLM Studio | 1234 | http://localhost:1234 |

## APIs Exposées

### Backend Routes

```javascript
GET  /api/health
  → Vérifier statut LLM Studio
  Response: { status: 'ok', llmStudio: true/false }

POST /api/captions/generate
  Body: { imageBase64, datasetType, triggerWord }
  → Générer caption pour une image
  Response: { caption: "fluxArt: a vibrant..." }

POST /api/export
  Body: { files: [{ filename, caption }] }
  → Créer et télécharger ZIP
  Response: Binary ZIP file
```

## Flux de Données

```
┌─────────────┐
│   Images    │
│  (Client)   │
└──────┬──────┘
       │ FileReader → base64
       ▼
┌─────────────┐
│  Frontend   │
│  (React)    │
└──────┬──────┘
       │ POST /api/captions/generate
       ▼
┌─────────────┐
│   Backend   │
│  (Express)  │
└──────┬──────┘
       │ Axios POST
       ▼
┌─────────────┐
│ LLM Studio  │
│  :1234      │
└──────┬──────┘
       │ Vision model inference
       ▼
   Caption returned
       │
       ▼
┌─────────────┐
│   Client    │
│  Updates UI │
└─────────────┘
```

## Commandes Disponibles

| Commande | Description |
|----------|-------------|
| `npm install` | Installe toutes les dépendances (root + server + client) |
| `npm run dev` | Lance backend + frontend en parallèle |
| `npm run server` | Lance uniquement le backend |
| `npm run client` | Lance uniquement le frontend |

## Checklist de Vérification

Avant de lancer l'application :

- [ ] Node.js 18+ installé
- [ ] LLM Studio tourne sur localhost:1234
- [ ] Modèle vision chargé (Gemma/LLaVA/Ministral)
- [ ] Dépendances installées (`npm install`)
- [ ] Ports 3001 et 5173 disponibles

Tout est OK ? Lancez `npm run dev` ! 🚀

## Statistiques du Projet

- **Total fichiers code** : 21
- **Total lignes code** : ~870
- **Composants React** : 7
- **Hooks custom** : 3
- **Routes API** : 3
- **Temps dev estimé** : 4-6 heures
- **Temps installation** : 2-3 minutes
- **Temps génération** : 5-15s par image

## Prochaines Améliorations (optionnel)

- [ ] Traitement batch parallèle (configurable)
- [ ] Support d'autres formats (WebP, AVIF)
- [ ] Sauvegarde des projets
- [ ] Templates de prompts personnalisés
- [ ] Export CSV avec métadonnées
- [ ] Mode batch via CLI
- [ ] Support Docker
- [ ] Tests unitaires

---

**Projet créé le** : 2024-12-14
**Version** : 1.0.0
**Licence** : MIT
