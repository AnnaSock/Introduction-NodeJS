import * as superheroes from "superheroes";
import sillyname from "sillyname";
import fs from "fs";

const nomsUtilises = new Set(); // Set global pour éviter les doublons

// Fonction qui génère un nom unique
function genererNom(i) {
  let nom;
  do {
    nom = (i % 2 === 0) ? superheroes.randomSuperhero() : sillyname();
  } while (nomsUtilises.has(nom));
  nomsUtilises.add(nom);

  return `${i + 1}- ${nom}`;
}

// Fonction qui génère N noms en appelant genererNom
function genererListeNoms(totalNoms) {
  const listeNoms = [];

  for (let i = 0; i < totalNoms; i++) {
    listeNoms.push(genererNom(i));
  }

  return listeNoms;
}

// Générer les noms
const noms = genererListeNoms(100);

// Écrire dans le fichier
const contenu = "Liste des noms:\n" + noms.join("\n");
fs.writeFileSync("random_names.txt", contenu, "utf-8");

console.log("Fichier 'random_names.txt' créé avec succès !");
