import fs from "fs";
import path from "path";
import qr from "qr-image";

// Lire le fichier users.json
const usersJson = fs.readFileSync("users.json", "utf-8");
const users = JSON.parse(usersJson);

// Créer le dossier users_qrcode s'il n'existe pas
const qrFolder = "users_qrcode";
if (!fs.existsSync(qrFolder)) {
  fs.mkdirSync(qrFolder);
}

// Préparer le contenu des fichiers texte
let txtContent = "Liste des utilisateurs :\n";
let legalTxtContent = "Liste des utilisateurs majeurs (>18 ans) :\n";

// Afficher les utilisateurs et générer leur QR code
users.forEach(user => {
  const line = `- ${user.name} (${user.age} ans)`;
  console.log(line)
  txtContent += line + "\n";

  // Ajouter à legal_users.txt si l'utilisateur a plus de 18 ans
  if (user.age > 18) {
    legalTxtContent += line + "\n";
  }
  // Générer un QR code pour chaque utilisateur
  const qr_png = qr.image(JSON.stringify(user), { type: "png" });
  const fileName = `${user.id}_${user.name}_${user.age}.png`;
  const filePath = path.join(qrFolder, fileName);
  const writeStream = fs.createWriteStream(filePath);
  qr_png.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log(`QR code créé : ${fileName}`);
  });
});

// Écrire les fichiers texte
fs.writeFileSync("users.txt", txtContent, "utf-8");
console.log("\nFichier 'users.txt' généré avec succès !");

fs.writeFileSync("legal_users.txt", legalTxtContent, "utf-8");
console.log("Fichier 'legal_users.txt' généré avec succès !");
