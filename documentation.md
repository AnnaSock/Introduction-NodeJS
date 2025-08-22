# 📝 Stepping Coders – Chapitre 1 : Introduction à Node.js


                  =+=+=+=+=+=+=
                  -------------

## Partie 1 – Découverte

**Q1.** Qu’est-ce que Node.js d’après vous ? (cherchez une définition en ligne et comparez vos réponses pour choisir la meilleure) 
👉 Écrivez vos idées ci-dessous :  
```
Node.js est une plateforme open-source qui permet d’exécuter du JavaScript côté serveur. Elle utilise le moteur V8 de Google Chrome pour exécuter le code rapidement et permet de créer des serveurs et applications réseau de manière efficace grâce à son modèle asynchrone et non-bloquant..................................................................
..................................................................
```
###### NB : 
**On dit que NODE a sauvé le JS du prison du navigateur. Selon vous pourquoi?**
```
Node.js a “sauvé” JS parce qu’il l’a libéré du navigateur, permettant de créer serveurs et applications réseau avec le même langage...................................................................
..................................................................
```

**Q2.** À votre avis, pourquoi utiliser Node.js plutôt qu’un autre langage côté serveur ?  
```
....Node.js est utilisé côté serveur car il permet d’utiliser JavaScript partout, gère les requêtes de manière asynchrone et rapide, dispose d’un grand nombre de modules (npm) et bénéficie d’une communauté active. Il est idéal pour créer des applications web réactives et temps réel..............................................................
..................................................................
```

---

## Partie 2 – Installation
1. Vérifiez si Node est installé :  
```bash
node -v
npm -v
```

➡️ Notez vos versions ici :  
```
Node.js : ..........v22.16.0......
npm     : ....10.9.2............
```
###### NB : 
**Remarquer le format de chaque version :X.X.X, Expliquer ce format et chaque partie.**

```
...c'est un format Majeur.Mineur.Patch...............................................................
...ce sont les grands changement qui sont incompatible avec l'ancien
   c'est des ajouts de fonctionalite supplementaire compatible qui ne nessecite pas de changer la version majeur
   ce sont des petites corrections mineures .............................................................
```
---

## Partie 3 – REPL ? 🤔

1. Qu'est que le REPL ?  
```bash
node
```
Permet d’essayer du code JavaScript rapidement sans créer un fichier .js.

Très pratique pour tester des fonctions, objets ou modules.

Fonctionne dans Node.js, dans la console, et dans certains navigateurs (console JS).



2. Tester les commandes :  node, .help, .exit
Que font ces commandes ?

```
..................................................................
..................................................................
```

**Q.** À quoi sert l’underscore `_` dans le REPL ?  
```
..................................................................
```

---

## Partie 4 – Exécution d’un fichier

1. Créez un fichier `app.js` qui affiche :  
```
Hello Node 
```

2. Quelle commande faut-il taper pour l’exécuter ?  
```
node app.js..................................................................
```

---

## Partie 5 – Modules intégrés

**Q.** Un module? C'est quoi? 🤔  
un module est une brique de code independante et reutilisable

🔎 Pistes de  documentation : [https://nodejs.org/docs/latest/api/](https://nodejs.org/docs/latest/api/)

**Q.** Que fait le module `FS`? 🤔  
fs est un module natif qui permet de creer gerer des fichiers 
### Challenge 1
Avec le module `fs`, créez un fichier `fs01_write.js` qui permet de créer un fichier `fs01.txt` qui contient :  
```
Ceci est un test
```

### Challenge 2
Avec le module `fs`, créez un fichier `fs01_read.js` qui permet de lire ensuite le fichier `fs01.txt` et afficher son contenu dans la console.  

**Q.** Que fait le module `PATH`? 🤔  

### Challenge 3
Avec le module `path`, créez un fichier `fs02_write.js` construisez le chemin de `fs01.txt` sans écrire `"./fs01.txt"` en dur.  
👀 : Utilisez la methode `join()`  

---

## Partie 6 – Modules Externes - NPM

**Q.** NPM ? C'est quoi? 🤔  
NPM de son nom Node Package Manager est un gestionnaire de paquet qui contient des modules externes reutilisable 
1. Initialisez un projet Node.js :  
```bash
npm init -y
```

**Q.** Quel fichier est apparu ? À quoi sert-il ? Expliquer toutes ces lignes. 
```
il y'a un fichier package.json qui apparait ..................................................................
```
**Q.** quelle application web nous permet de rechercher les modules du monde de NODE? 🤔  
l'app est npmJS.com

2. Installez le package `sillyname`.  
3. Affichez un nom rigolo 🤣 avec ce package (Creer un fichier `module_ext01.js` qui permet d'afficher ce message rigolo 🤪).  

---

## Partie 7 – Challenge 🥵
### C01
1. Installez le package `superheroes`.  
2. Écrivez un script nommé `module_ext02.js` qui affiche :  
```
Je suis <nom de superhéros>
```
### C02
1. Installez le package `superheroes` et `sillyname`.  
2. Écrivez un script nommé `module_ext03.js` qui génère un fichier text `random_names.txt` contenant une liste de 100 noms comme suit :  
```
Liste des noms:
1- ... (nom superhéros)
2- ... (nom de sillyname) 
...
```
NB : les noms des positions impaires sont génèrés par `superheroes` et les autre par `sillyname`. Pas de doubons.
---

## Partie 8 – Mini-projet : QRCode Generator
### C01:
1. Installez le package :  qr-image
2. Écrivez un script `module_qrcode01.js` qui permet de :  
- génèrer un qrcode a partir d'un lien de votre choix (en dur),  
- génèrer un fichier `qrcode.png` 

### C02:
1. Installez le package :  `qr-image` et `inquirer`
2. Écrivez un script `module_qrcode02.js` qui permet de :  
- demander a l'utilisateur de saisir un lien
- génèrer un qrcode a partir de ce lien  
- génèrer un fichier `qrcode.png` 
- sauvegarde l’URL dans `url.txt`.  

---

## Partie 9 – Lecture d’un fichier JSON

1. Créez un fichier `users.json` contenant les donnees de quelques personnes
Exemple :
```json
[
  { "id": 1, "name": "Aly", "age": 22, "github" : "https://github.com/the-customer" },
  { "id": 2, "name": "Marie", "age": 25,"github" : "..." },
  { "id": 3, "name": "Ousmane", "age": 20,"github" : "..." }
]
```

2. Écrivez un script Node.js qui lit ce fichier et affiche les utilisateur tous en generant un fichier users.txt contenant les meme donnee dans le meme format que l'affichage qui suit :  
```
Liste des utilisateurs :
- Aly (22 ans)
- Marie (25 ans)
- Ousmane (20 ans)
```
Ce meme script genere en meme tant autant de qrcode que de user dans un dossier nommé `uses_qrcode`. Chaque qrcode a un format de nom comme suit : `id_name_age.png`

**Bonus :** Ecrire dans un autre fichier nommé `legal_users.txt` uniquement les utilisateurs de plus de 18 ans.  

---

## Partie 10 – Récapitulatif

**Q1.** Qu’avez-vous appris aujourd’hui sur Node.js ?  
```
.Aujourd’hui, j’ai découvert Node.js, un environnement pour exécuter du JavaScript côté serveur. 
J’ai appris à créer des serveurs HTTP, lire et écrire des fichiers avec le module fs, 
générer des QR codes, utiliser des packages npm comme superheroes et sillyname, 
et à gérer les données JSON pour automatiser des tâches.
.................................................................
..................................................................
```

**Q2.** Qu’est-ce qu’un package npm et à quoi sert-il ?  
```
Un package npm est une bibliothèque ou un outil réutilisable que l’on peut installer via Node.js. 
Il permet d’ajouter rapidement des fonctionnalités à un projet sans tout coder soi-même, 
comme générer des noms aléatoires, créer des QR codes ou manipuler des fichiers.
..................................................................
..................................................................
```

**Q3.** Quelle différence entre `fs` et `path` ?  
```
Le module fs (file system) sert à manipuler les fichiers : lire, écrire, créer ou supprimer. 
Le module path sert à gérer les chemins de fichiers et dossiers, 
comme concaténer, normaliser ou extraire des parties d’un chemin.
..................................................................
..................................................................
```

---


**LE DEV RAPPEUR.** Ecrire un text slam (ou rap) avec des rimes qui resume la journée d'aujourd'hui avec node js 😎 🎶 ?  
```
Yo yo, j’me lève ce matin, Node.js dans ma tête,
JavaScript côté serveur, plus besoin de la fenêtre.
fs j’ouvre les fichiers, path m’guide sur la route,
JSON, QR codes, j’encode, j’compute.

Superheroes et sillyname, j’fais ma team de noms,
Des utilisateurs à gogo, je remplis mes tronçons.
Liste dans users.txt, majeurs dans legal_users,
Chaque QR code éclate, comme des rimes de rappeurs.

HTTP, serveur, createServer en action,
V8 booste mon code, comme une vraie réaction.
npm installe tout, modules à volonté,
Aujourd’hui j’ai kiffé Node, c’est mon flow de vérité.

Js côté serveur, ça claque, ça m’inspire,
Chaque fonction, chaque package me fait grandir.
De la console au fichier, tout devient possible,
Avec Node.js aujourd’hui, j’suis devenu invincible.

npmJS.org