# ♟️ Ultimate Chess Analysis Suite v2.0

Une extension de navigateur ultra-avancée pour l'analyse d'échecs en temps réel avec une interface magnifique et des fonctionnalités de pointe.

![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Chess](https://img.shields.io/badge/chess-analysis-purple)

## ✨ Fonctionnalités

### 🎯 Analyse Avancée
- **Multi-lignes** : Analyse jusqu'à 5 meilleures variantes simultanément
- **Évaluation précise** : Score en centipawns ou mat forcé
- **Profondeur configurable** : De 8 à 35 coups d'avance
- **Opening Book** : Base de données d'ouvertures intégrée
- **Stockfish** : Moteur d'échecs le plus puissant au monde

### 🥷 Mode Furtif (Stealth)
- **Délais humains** : Temps de réflexion aléatoires (1.5-6 secondes)
- **Erreurs intentionnelles** : 12% de chance de suggérer un coup sous-optimal
- **Indétectable** : Aucune trace dans la console en mode production
- **ELO adaptatif** : Simule un niveau de jeu de 2400 ELO
- **Timings randomisés** : Comportement naturel et humain

### 🎨 Interface Moderne
- **Glassmorphism** : Design vitré élégant avec flou d'arrière-plan
- **Thème sombre** : Interface optimisée pour les yeux
- **Animations fluides** : Transitions et effets visuels professionnels
- **Responsive** : S'adapte à toutes les tailles d'écran
- **Notifications** : Alertes discrètes et élégantes

### 📊 Visualisation
- **Flèches SVG** : Indication claire des meilleurs coups
  - 🟢 Vert : Meilleur coup
  - 🟡 Jaune : 2ème meilleur
  - 🟠 Orange : 3ème meilleur
- **Barre d'évaluation** : Indicateur visuel de l'avantage
- **Couleurs dynamiques** : Change selon la position
- **Transitions animées** : Changements fluides et agréables

### 📈 Statistiques
- **Compteur de coups** : Nombre de coups joués
- **Chronomètre** : Temps de partie
- **Positions analysées** : Historique complet
- **Historique** : Sauvegarde de toutes les analyses

### ⌨️ Raccourcis Clavier
- **Ctrl+Shift+A** : Activer/Désactiver l'analyse
- **Ctrl+Shift+H** : Cacher/Afficher l'interface complète

### ⚡ Performance
- **Multi-threading** : Utilise plusieurs threads pour l'analyse
- **Hash tables** : 256 MB de mémoire pour le moteur
- **Optimisations** : Code hautement optimisé
- **Détection intelligente** : Ne calcule que quand nécessaire

## 🚀 Installation

### Firefox
1. Téléchargez ou clonez ce repository
2. Ouvrez Firefox et allez dans `about:debugging`
3. Cliquez sur "Ce Firefox" dans le menu de gauche
4. Cliquez sur "Charger un module complémentaire temporaire"
5. Sélectionnez le fichier `manifest.json`

### Chrome/Edge
1. Téléchargez ou clonez ce repository
2. Ouvrez Chrome et allez dans `chrome://extensions/`
3. Activez le "Mode développeur" en haut à droite
4. Cliquez sur "Charger l'extension non empaquetée"
5. Sélectionnez le dossier du projet

## 📖 Utilisation

### Démarrage Rapide
1. Allez sur [Chess.com](https://chess.com)
2. Lancez une partie (Blitz, Rapid, ou Classical)
3. Attendez 1-2 secondes que l'interface apparaisse (bouton violet en haut à droite)
4. Cliquez sur le bouton ou appuyez sur **Ctrl+Shift+A**
5. L'analyse démarre automatiquement !

### Configuration

#### Profondeur
- **8-15** : Rapide, pour blitz (1-3 min)
- **16-22** : Équilibré, pour rapid (10-15 min)
- **23-35** : Profond, pour classical (30+ min)

⚠️ **Attention** : Une profondeur élevée peut ralentir votre navigateur

#### Nombre de Lignes
- **1** : Seulement le meilleur coup
- **3** : Top 3 (recommandé)
- **5** : Maximum d'options

#### Mode Furtif
- **Activé** : Délais humains + erreurs occasionnelles
- **Désactivé** : Réponse instantanée + toujours optimal

## 🎮 Interface Utilisateur

### Bouton Flottant
- **Violet** : Inactif
- **Vert** : Analyse en cours
- **Hover** : Rotation et agrandissement

### Panel d'Analyse
- **En-tête** : Logo, titre, et indicateur de statut
- **Contrôles** : Sliders pour profondeur et lignes
- **Meilleurs Coups** : Top 3 avec scores et variations
- **Statistiques** : Coups, temps, positions analysées

### Indicateurs Visuels
- **Flèches** : Direction et qualité du coup
- **Barre d'évaluation** : Avantage blanc/noir
- **Scores** : 
  - `+2.5` : Blanc a 2.5 pions d'avance
  - `-1.3` : Noir a 1.3 pions d'avance
  - `#5` : Mat en 5 coups
  - `#-3` : Mat adverse en 3 coups

## 🛠️ Configuration Avancée

Modifiez les constantes dans `main.js` :

```javascript
const CONFIG = {
    // Moteur
    defaultDepth: 20,        // Profondeur par défaut
    maxDepth: 35,            // Profondeur maximale
    minDepth: 8,             // Profondeur minimale
    multiPV: 3,              // Nombre de lignes
    threads: 4,              // Threads CPU
    hash: 256,               // Mémoire (MB)
    
    // Timing
    updateInterval: 600,    // Vérification position (ms)
    humanDelayMin: 1000,     // Délai minimum (ms)
    humanDelayMax: 6000,     // Délai maximum (ms)
    
    // Furtivité
    stealthMode: true,       // Mode furtif
    randomnessLevel: 0.12,   // 12% d'erreurs
    targetElo: 2400,         // ELO simulé
    
    // Interface
    theme: 'dark',           // 'dark' ou 'light'
    showArrows: true,        // Afficher flèches
    showEvalBar: true,       // Afficher barre d'éval
    showMultiLines: true,    // Afficher multi-lignes
    
    // Avancé
    useOpeningBook: true,    // Utiliser book
    saveAnalysis: true,      // Sauvegarder historique
    debug: false             // Mode debug
};
```

## 🔧 Développement

### Structure du Projet
```
chesscheat/
├── manifest.json          # Configuration extension
├── icon.png              # Icône de l'extension
├── readme.md             # Ce fichier
├── scripts/
│   ├── main.js          # Code principal
│   └── styles.css       # Styles CSS
└── package.json         # Dépendances npm
```

### Technologies Utilisées
- **JavaScript ES6+** : Code moderne et performant
- **Stockfish.js** : Moteur d'échecs en WebAssembly
- **Web Workers** : Multi-threading
- **SVG** : Graphiques vectoriels pour les flèches
- **CSS3** : Animations et glassmorphism

## 🎯 Roadmap

### Version 2.1 (Prochaine)
- [ ] Support Lichess.org
- [ ] Support Chess24.com
- [ ] Export PGN des parties
- [ ] Graphique d'évaluation temporel
- [ ] Détection de tactiques (forks, pins, skewers)

### Version 2.2
- [ ] Cloud sync des analyses
- [ ] Tablebase Syzygy pour finales
- [ ] Analyse post-game complète
- [ ] Suggestions d'ouvertures personnalisées
- [ ] Mode entraînement

### Version 3.0
- [ ] IA pour détecter les blunders avant de jouer
- [ ] Analyse de style de jeu
- [ ] Recommandations stratégiques
- [ ] Support mobile (Android/iOS)
- [ ] Mode multijoueur avec partage d'analyse

## ⚠️ Avertissements

### Utilisation Éthique
Cette extension est créée à des fins **éducatives** uniquement. L'utilisation d'assistance informatique pendant des parties compétitives est :
- ❌ Contraire aux règles de Chess.com
- ❌ Considérée comme de la triche
- ❌ Peut entraîner un bannissement permanent

**Utilisez cette extension uniquement pour :**
- ✅ Analyser vos propres parties après coup
- ✅ Étudier des positions
- ✅ Apprendre et progresser
- ✅ Parties amicales avec accord des deux joueurs

### Performance
- Une profondeur élevée (>25) peut ralentir votre navigateur
- Fermez les autres onglets pour de meilleures performances
- Sur mobile, limitez la profondeur à 15-18

### Compatibilité
- ✅ Firefox 90+
- ✅ Chrome 90+
- ✅ Edge 90+
- ⚠️ Safari (non testé)
- ❌ Internet Explorer (non supporté)

## 🐛 Dépannage

### L'extension ne démarre pas
1. Vérifiez que vous êtes sur Chess.com
2. Actualisez la page (F5)
3. Vérifiez la console (F12) pour les erreurs
4. Réinstallez l'extension

### Les flèches ne s'affichent pas
1. Vérifiez que `showArrows` est à `true`
2. Essayez de désactiver/réactiver l'analyse
3. Vérifiez qu'il n'y a pas de conflit CSS

### L'analyse est lente
1. Réduisez la profondeur (15-18)
2. Réduisez le nombre de lignes (1-2)
3. Fermez les autres onglets
4. Redémarrez votre navigateur

### Le moteur ne répond pas
1. Attendez 10 secondes
2. Désactivez et réactivez l'analyse
3. Rechargez la page
4. Vérifiez que Stockfish est bien chargé

## 📝 Changelog

### v2.0 (2025-01-20)
- ✨ Refonte complète de l'interface
- ✨ Ajout du mode furtif avancé
- ✨ Multi-lignes d'analyse
- ✨ Barre d'évaluation visuelle
- ✨ Flèches SVG colorées
- ✨ Opening book intégré
- ✨ Statistiques en temps réel
- 🐛 Correction de nombreux bugs
- ⚡ Optimisations de performance

### v1.3 (Précédente)
- Première version fonctionnelle
- Analyse basique avec Stockfish
- Interface simple

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Créé avec ❤️ pour la communauté des échecs

## 🙏 Remerciements

- **Stockfish Team** : Pour le meilleur moteur d'échecs open-source
- **Chess.com** : Pour la plateforme d'échecs
- **Communauté Open Source** : Pour l'inspiration et le support

## 📞 Support

Pour toute question ou problème :
- 🐛 Ouvrez une issue sur GitHub
- 💬 Contactez-nous par email
- 📖 Consultez la documentation

---

**Note** : Utilisez cette extension de manière responsable et éthique. Le but est d'apprendre et de progresser, pas de tricher ! ♟️