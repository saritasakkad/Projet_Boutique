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

console.log("jeuxs nom :", Boutique.afficherJeuxs().filter((jeux) => jeux.nom === " "));
console.log("jeuxs d'action :", Boutique.afficherJeuxs().filter((jeux) => jeux.categorie === "Action"));
console.log("jeuxs prix :", Boutique.afficherJeuxs().filter((jeux) => jeux.prix === " "));



Jeu
// Boutique
calculerReduction
verifierPrix



formGaming.addEventListener("submit", (event) => {
    event.preventDefault();

    const titre = champTitre.value;
    const prix = parseFloat(champPrix.value);
    const categorie = parseFloat(champCategorie.value);


    if (!titre || Number.isNaN(prix) || categorie <= 0 || prix < 0 || !categorie) {
        afficherMessage("Merci de remplir tous les champs avec des valeurs valides.");
        return;
    }


    const Gaming = new Gaming(titre, prix, categorie);
    const estUnAjout = indexDuGaming === null;
    let indexDuGaming;

    if (estUnAjout) {
        Boutique.ajouterGaming(Gaming);
        indexDuGaming = Boutique.nombreGamings() - 1;
    } 

    afficherMessage(estUnAjout ? "Jeux ajouté !" : "", true);
});

