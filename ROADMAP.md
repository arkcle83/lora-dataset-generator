# 🗺️ Roadmap - LoRA Dataset Generator

## 📋 Fonctionnalités à implémenter pour améliorer l'UX

---

## 🎯 Priorité HAUTE

### 1. Édition en masse des captions
**Problème** : Avec 50+ images, éditer une par une est fastidieux
**Solutions possibles** :
- [ ] Bouton "Ajouter un préfixe à toutes les captions"
- [ ] Bouton "Ajouter un suffixe à toutes les captions"
- [ ] Fonction "Rechercher et remplacer" globale
- [ ] Template de caption réutilisable
- [ ] Copier/Coller de caption d'une image à une autre

**Impact** : ⭐⭐⭐⭐⭐ (Gain de temps énorme)

---

### 2. Sauvegarde et reprise de session
**Problème** : Si on ferme le navigateur, tout est perdu
**Solutions possibles** :
- [ ] Sauvegarde automatique dans localStorage
- [ ] Bouton "Sauvegarder le projet"
- [ ] Import/Export de projet (JSON)
- [ ] Reprise automatique au chargement
- [ ] Liste des projets récents

**Impact** : ⭐⭐⭐⭐⭐ (Essentiel pour gros datasets)

---

### 3. Prévisualisation avant export
**Problème** : On ne sait pas à quoi ressemblera le ZIP avant de l'exporter
**Solutions possibles** :
- [ ] Modal montrant la liste des fichiers qui seront exportés
- [ ] Prévisualisation du contenu de chaque .txt
- [ ] Vérification des captions vides
- [ ] Statistiques : nombre de mots moyen, trigger word présent partout, etc.

**Impact** : ⭐⭐⭐⭐ (Évite les erreurs)

---

### 4. Gestion des erreurs améliorée
**Problème** : Les erreurs arrêtent tout le processus
**Solutions possibles** :
- [ ] Continuer la génération même si une image échoue
- [ ] Bouton "Régénérer seulement les erreurs"
- [ ] Journal des erreurs téléchargeable
- [ ] Retry automatique avec backoff exponentiel
- [ ] Notification détaillée de l'erreur

**Impact** : ⭐⭐⭐⭐ (Meilleure robustesse)

---

## 🎨 Priorité MOYENNE

### 5. Filtres et tri des images
**Problème** : Difficile de naviguer dans 50+ images
**Solutions possibles** :
- [ ] Filtrer par statut (En attente / Terminé / Erreur)
- [ ] Tri par nom, date, statut
- [ ] Barre de recherche pour filtrer par nom de fichier
- [ ] Vue "Seulement les erreurs"
- [ ] Vue "Seulement les captions vides"

**Impact** : ⭐⭐⭐⭐ (Navigation plus facile)

---

### 6. Templates de prompts personnalisés
**Problème** : Les prompts par défaut ne conviennent pas toujours
**Solutions possibles** :
- [ ] Éditeur de prompts dans l'interface
- [ ] Sauvegarde de prompts personnalisés
- [ ] Variables dynamiques dans les prompts ({triggerWord}, {datasetType})
- [ ] Bibliothèque de prompts pré-configurés
- [ ] Import/Export de prompts

**Impact** : ⭐⭐⭐⭐ (Plus de flexibilité)

---

### 7. Aperçu en plein écran des images
**Problème** : Les images sont petites (128x128px)
**Solutions possibles** :
- [ ] Click sur l'image → Modal en plein écran
- [ ] Navigation avec flèches clavier (← →)
- [ ] Zoom sur l'image
- [ ] Affichage de la caption en grand en même temps
- [ ] Raccourcis clavier pour éditer rapidement

**Impact** : ⭐⭐⭐ (Meilleure vérification visuelle)

---

### 8. Validation des captions
**Problème** : Certaines captions peuvent être de mauvaise qualité
**Solutions possibles** :
- [ ] Alerte si caption trop courte (< 5 mots)
- [ ] Alerte si caption trop longue (> 100 tokens)
- [ ] Vérification du trigger word présent
- [ ] Score de qualité (nombre de mots, diversité, etc.)
- [ ] Suggestions d'amélioration

**Impact** : ⭐⭐⭐ (Meilleure qualité des datasets)

---

### 9. Configuration LLM Studio avancée
**Problème** : Paramètres LLM fixés (temperature, max_tokens)
**Solutions possibles** :
- [ ] Curseur pour ajuster la température (0.1 - 1.0)
- [ ] Curseur pour max_tokens (50 - 500)
- [ ] Sélection du modèle depuis l'interface
- [ ] Test du prompt avant génération complète
- [ ] Sauvegarde des paramètres préférés

**Impact** : ⭐⭐⭐ (Plus de contrôle)

---

## 🚀 Priorité BASSE (Nice to have)

### 10. Batch processing intelligent
**Problème** : Génération séquentielle lente pour gros datasets
**Solutions possibles** :
- [ ] Génération parallèle (2-3 images à la fois)
- [ ] File d'attente avec priorités
- [ ] Pause/Reprise de la génération
- [ ] Estimation du temps restant
- [ ] Notification sonore/desktop quand terminé

**Impact** : ⭐⭐⭐ (Gain de temps)

---

### 11. Historique et versioning
**Problème** : Impossible de revenir en arrière
**Solutions possibles** :
- [ ] Undo/Redo pour chaque caption
- [ ] Historique des modifications
- [ ] Comparaison avant/après
- [ ] Sauvegarde automatique de versions
- [ ] Timeline des modifications

**Impact** : ⭐⭐⭐ (Sécurité)

---

### 12. Export avancé
**Problème** : Export limité au format ZIP avec .txt
**Solutions possibles** :
- [ ] Export en CSV
- [ ] Export en JSON
- [ ] Export en JSONL (format LLM)
- [ ] Export avec métadonnées (résolution, taille, etc.)
- [ ] Structure de dossiers personnalisable
- [ ] Nom de fichiers personnalisable (pattern)

**Impact** : ⭐⭐⭐ (Compatibilité avec autres outils)

---

### 13. Statistiques et analytics
**Problème** : Pas de vue d'ensemble du dataset
**Solutions possibles** :
- [ ] Dashboard avec statistiques globales
- [ ] Nombre moyen de mots par caption
- [ ] Mots les plus fréquents (word cloud)
- [ ] Distribution des longueurs de captions
- [ ] Graphique de progression
- [ ] Export des statistiques en PDF/CSV

**Impact** : ⭐⭐ (Insights utiles)

---

### 14. Multi-langues
**Problème** : Interface seulement en français
**Solutions possibles** :
- [ ] Anglais
- [ ] Français
- [ ] Espagnol
- [ ] Détection automatique de la langue
- [ ] Captions multilingues

**Impact** : ⭐⭐ (Accessibilité internationale)

---

### 15. Mode sombre/clair
**Problème** : Thème sombre uniquement
**Solutions possibles** :
- [ ] Toggle dark/light mode
- [ ] Respect des préférences système
- [ ] Sauvegarde de la préférence
- [ ] Thèmes personnalisables

**Impact** : ⭐⭐ (Confort visuel)

---

### 16. Drag & Drop pour réorganiser
**Problème** : Ordre des images figé
**Solutions possibles** :
- [ ] Réorganisation par drag & drop
- [ ] Numérotation automatique
- [ ] Tri manuel
- [ ] Regroupement par catégories

**Impact** : ⭐⭐ (Organisation)

---

### 17. Intégration avec d'autres services
**Problème** : Dépendance à LLM Studio uniquement
**Solutions possibles** :
- [ ] Support OpenAI API
- [ ] Support Anthropic Claude API
- [ ] Support Google Gemini API
- [ ] Support Ollama
- [ ] Configuration multi-backends

**Impact** : ⭐⭐ (Flexibilité)

---

### 18. Mode collaboratif
**Problème** : Impossible de travailler à plusieurs
**Solutions possibles** :
- [ ] Partage de projet via URL
- [ ] Édition collaborative en temps réel
- [ ] Commentaires sur les captions
- [ ] Assignation de tâches
- [ ] Backend avec base de données

**Impact** : ⭐ (Complexe, cas d'usage limité)

---

## 🛠️ Améliorations techniques

### 19. Performance et optimisation
- [ ] Lazy loading des images
- [ ] Virtualisation de la liste (react-window)
- [ ] Compression des images avant upload
- [ ] Cache des captions générées
- [ ] PWA (Progressive Web App)

### 20. Tests et qualité
- [ ] Tests unitaires (Jest)
- [ ] Tests E2E (Playwright)
- [ ] CI/CD avec GitHub Actions
- [ ] Code coverage
- [ ] Linting automatique

### 21. Documentation
- [ ] Vidéo tutoriel
- [ ] FAQ
- [ ] Troubleshooting guide
- [ ] API documentation
- [ ] Changelog

---

## 📊 Légende des priorités

- **⭐⭐⭐⭐⭐** : Impact énorme, implémentation rapide
- **⭐⭐⭐⭐** : Impact important, effort modéré
- **⭐⭐⭐** : Amélioration significative
- **⭐⭐** : Nice to have
- **⭐** : Cas d'usage limité ou très complexe

---

## 🎯 Recommandations

### À implémenter en premier (Quick wins)
1. **Sauvegarde/reprise de session** (localStorage)
2. **Édition en masse** (préfixe/suffixe)
3. **Filtres par statut**
4. **Régénération des erreurs uniquement**

### À implémenter ensuite (Valeur ajoutée)
5. **Prévisualisation export**
6. **Templates de prompts**
7. **Aperçu plein écran**
8. **Validation des captions**

---

**Dernière mise à jour** : 2025-12-15
