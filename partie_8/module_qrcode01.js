// Import du package qr-image
import qr from "qr-image";
import fs from "fs";

const lien = "https://www.example.com"; 

const qr_png = qr.image(lien, { type: "png" });

const writeStream = fs.createWriteStream("qrcode.png");
qr_png.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("Fichier 'qrcode.png' généré avec succès !");
});
