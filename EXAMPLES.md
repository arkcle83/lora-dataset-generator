# Exemples de Captions Générées

Ce document présente des exemples de captions générées par l'application selon le type de dataset choisi.

## Type : Style

**Trigger Word** : `fluxArt`

**Exemples de captions générées :**

```
fluxArt: a vibrant digital art painting featuring bold brushstrokes in neon pink and electric blue, with dramatic side lighting creating deep shadows and a moody cyberpunk atmosphere

fluxArt: minimalist watercolor illustration with soft pastel tones of lavender and mint green, gentle diffused lighting, creating a calm and dreamy aesthetic

fluxArt: dark gothic oil painting with rich crimson and obsidian blacks, chiaroscuro lighting technique, evoking a mysterious and ominous mood
```

**Utilisation** : Idéal pour entraîner des LoRA focalisés sur des styles artistiques spécifiques.

---

## Type : Object

**Trigger Word** : `productShot`

**Exemples de captions générées :**

```
productShot: sleek wireless headphones in matte black finish with brushed aluminum accents, positioned on a marble surface with soft studio lighting, modern tech aesthetic

productShot: vintage leather messenger bag in rich brown leather with brass buckles and canvas straps, displayed on rustic wooden table in natural daylight, handcrafted appearance

productShot: minimalist ceramic coffee mug in off-white glaze with smooth texture, placed against clean background, simple and elegant design
```

**Utilisation** : Parfait pour générer des visuels de produits ou d'objets spécifiques.

---

## Type : Character

**Trigger Word** : `portraitStyle`

**Exemples de captions générées :**

```
portraitStyle: young woman with long auburn hair wearing casual denim jacket over white t-shirt, standing with arms crossed, confident expression with slight smile

portraitStyle: elderly gentleman in formal navy suit with burgundy tie, seated position with hands clasped, warm gentle expression with kind eyes and gray beard

portraitStyle: athletic person in sportswear with running jacket and fitness leggings, dynamic running pose mid-stride, determined focused expression
```

**Utilisation** : Idéal pour créer des LoRA de personnages, portraits ou poses spécifiques.

---

## Conseils pour Optimiser vos Captions

### 1. Choisir le bon Trigger Word

**Mauvais exemples** :
- ❌ `a` (trop générique)
- ❌ `image` (trop commun)
- ❌ `123` (pas descriptif)

**Bons exemples** :
- ✅ `fluxArt2024` (unique, descriptif)
- ✅ `myStyleV2` (personnalisé, versionné)
- ✅ `productShot` (clair, spécifique)

### 2. Éditer les Captions Générées

Les captions générées automatiquement sont un excellent point de départ, mais vous pouvez les améliorer :

**Avant édition** :
```
fluxArt: a painting with blue colors and nice lighting
```

**Après édition** :
```
fluxArt: impressionist oil painting featuring vibrant cobalt blue and azure tones, soft morning light filtering through clouds, serene coastal atmosphere
```

### 3. Cohérence du Dataset

Pour un meilleur entraînement :
- Utilisez le **même trigger word** pour tout le dataset
- Gardez une **longueur similaire** pour les captions
- Maintenez un **niveau de détail cohérent**

### 4. Exemples par Cas d'Usage

**Pour LoRA de style artistique** :
```
myStyle: baroque oil painting with rich golden highlights and deep shadow contrast, ornate details in crimson and emerald, dramatic theatrical lighting
```

**Pour LoRA de personnage** :
```
heroChar: armored knight in silver plate armor with blue cape, standing heroic pose with sword raised, determined expression under battle-worn helmet
```

**Pour LoRA d'objet/produit** :
```
techGadget: modern smartphone with edge-to-edge display and titanium frame, displayed at 45-degree angle with soft gradient lighting, premium minimalist design
```

---

## Combiner avec d'Autres Outils

Après avoir généré votre dataset, vous pouvez :

1. **Kohya GUI** : Entraîner votre LoRA avec le dataset généré
2. **sd-scripts** : Automatiser l'entraînement
3. **ComfyUI** : Tester vos LoRA entraînés

---

## Format de Fichier Attendu

Chaque fichier `.txt` dans le ZIP suit ce format :

```
Nom fichier : image001.txt
Contenu : fluxArt: a vibrant digital art painting featuring...

Nom fichier : portrait_42.txt
Contenu : portraitStyle: young woman with long auburn hair...
```

Le nom du fichier `.txt` correspond **exactement** au nom de l'image source (sans l'extension).

---

## Tester Vos Captions

Avant d'entraîner, vérifiez que vos captions :
- ✅ Commencent toutes par le trigger word
- ✅ Sont descriptives et précises
- ✅ Ont une longueur raisonnable (50-150 mots)
- ✅ Utilisent un vocabulaire cohérent
- ✅ Correspondent bien aux images

Bon entraînement ! 🚀
