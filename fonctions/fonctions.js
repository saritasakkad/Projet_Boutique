import { Jeu } from "../classes/Jeu";
import { Boutique } from "../classes/Boutique";


function calculerReduction(prix) {
    if(prix > 60){
        return prix * 0.9;
    }
    return prix;
};

// console.log(calculerReduction(60));

function verifierPrix(prix) {
    return prix > 70 ? "Jeu Cher" : "Prix correct";
};

// console.log(verifierPrix(60));


// Importer ces fonctions dans main.js.