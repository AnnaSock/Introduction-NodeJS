import fs from "fs";

fs.readFile("fs01.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Erreur de lecture :", err);
    return;
  }
  console.log("Contenu du fichier :", data);
});

console.log(fs)

