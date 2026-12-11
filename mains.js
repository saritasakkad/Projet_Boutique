import { Jeu } from "../classes/Jeu";
import { Boutique } from "../classes/Boutique";
import { calculerReduction, verifierPrix } from "../fonctions/fonctions";




const titreFormulaire = document.getElementById("titre-formulaire");

const champTitre = document.getElementById("titre");
const champPrix = document.getElementById("prix");
const champCategorie = document.getElementById("categorie");

function afficherJeuxs() {
    const boutique = Boutique;
    return boutique;
};

afficherJeuxs();

Boutique.afficherJeuxs().forEach((jeux) => console.log(jeux.afficher()));

console.log("jeuxs d'action :", Boutique.afficherJeuxs().filter((jeux) => jeux.categorie === "Action"));



// jeuxsInitiaux.forEach((jeux) => {
    // boutique.ajouterJeuxs(new Jeu(jeux.nom, jeux.prix, jeux.categorie));
// })


Jeu
// Boutique
calculerReduction
verifierPrix
