// import { Jeu } from "./classes/Jeu";
// import { Boutique } from "./classes/Boutique";

import { Jeu } from "../classes/Jeu";
import { Boutique } from "../classes/Boutique";


const boutique = new Boutique();

const jeuxsInitiaux = [
    { titre: "GTA 6", prix: 90, categorie: "Action"},
    { titre: "Minecraft", prix: 30, categorie: "RPG"},
    { titre: "EA FC", prix: 40, categorie: "Sport"},
    { titre: "Elden Ring", prix: 70, categorie: "Survie"}
];

jeuxsInitiaux.forEach((jeux) => {
    boutique.ajouterJeuxs(new Jeu(jeux.nom, jeux.prix, jeux.categorie));
})

console.log(jeuxsInitiaux);
