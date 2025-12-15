# Guide de Démarrage Rapide

## Installation et Lancement en 3 étapes

### 1. Installer les dépendances

```bash
# Installer concurrently
npm install

# Installer toutes les dépendances (backend + frontend)
npm run setup
```

Attendez que l'installation se termine (peut prendre 1-2 minutes).

### 2. Démarrer LLM Studio

Assurez-vous que **LLM Studio** tourne avec un modèle vision :

```bash
# Vérifier que LLM Studio est accessible
curl http://localhost:1234/v1/models
```

Si vous voyez une réponse JSON, c'est bon !

### 3. Lancer l'application

```bash
npm run dev
```

Ouvrez votre navigateur à : **http://localhost:5173**

## Workflow Rapide

1. **Glissez-déposez** vos images PNG/JPG
2. **Configurez** le trigger word (ex: "fluxArt")
3. **Sélectionnez** le type de dataset (Style/Object/Character)
4. **Cliquez** sur "Générer toutes les captions"
5. **Attendez** la fin de la génération (~5-15s par image)
6. **Éditez** les captions si nécessaire
7. **Exportez** le ZIP contenant tous les fichiers .txt

## Résultat

Vous obtenez un fichier `dataset_TIMESTAMP.zip` contenant :
```
image1.txt → "fluxArt: a vibrant digital art depicting..."
image2.txt → "fluxArt: an oil painting showcasing..."
image3.txt → "fluxArt: a photorealistic render of..."
```

Prêt pour l'entraînement de votre LoRA ! 🚀

## Problèmes courants

**"LLM Studio déconnecté"**
→ Vérifiez que LLM Studio tourne sur localhost:1234

**"Port already in use"**
→ Un autre processus utilise les ports 3001 ou 5173

**"Cannot find module"**
→ Relancez `npm install`

## Modèles recommandés

- **LLaVA 1.6 Mistral 7B** (équilibre qualité/vitesse)
- **Gemma 2B** (rapide, léger)
- **Ministral** (compact, efficace)

Chargez un modèle vision dans LLM Studio avant de commencer !
