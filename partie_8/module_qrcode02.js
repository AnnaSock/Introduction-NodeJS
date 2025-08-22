// Import des packages
import qr from "qr-image";
import fs from "fs";
import inquirer from "inquirer";

// Fonction principale asynchrone
async function main() {
  try {
    // Demander à l'utilisateur de saisir un lien
    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "lien",
        message: "Veuillez saisir le lien à encoder en QR code :",
        validate: (input) => input ? true : "Le lien ne peut pas être vide",
      },
    ]);

    const lien = answers.lien;

    // Générer le QR code PNG
    const qr_png = qr.image(lien, { type: "png" });

    // Écrire le QR code dans qrcode.png
    const writeStream = fs.createWriteStream("qrcode.png");
    qr_png.pipe(writeStream);

    writeStream.on("finish", () => {
      console.log("Fichier 'qrcode.png' généré avec succès !");
    });

    // Sauvegarder l'URL dans url.txt
    fs.writeFileSync("url.txt", lien, "utf-8");
    console.log("URL sauvegardée dans 'url.txt'.");

  } catch (error) {
    console.error("Erreur :", error);
  }
}

// Exécuter la fonction principale
main();
