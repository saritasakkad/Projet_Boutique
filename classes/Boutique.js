export class Boutique {
    constructor() {
        this.jeuxs = []; 
    }

    ajouterJeuxs(jeux) {
        this.jeuxs.push(jeux);
    }

    supprimerJeuxs(index) {
        if (index >= 0 && index < this.jeuxs.length) {
            this.jeuxs.splice(index, 1);
    }
    }
    afficherJeuxs() {
        return this.jeuxs;
    }

    nombreJeuxs() {
        return this.jeuxs.length;
    }
};

