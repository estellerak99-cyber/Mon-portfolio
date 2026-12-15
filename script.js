// Notre tableau qui contient les tâches
let taches = [];

// Récupérer les tâches enregistrées
let anciennesTaches = localStorage.getItem("taches");

if (anciennesTaches != null) {
    taches = JSON.parse(anciennesTaches);
}

// Récupérer les éléments HTML
let formulaire = document.getElementById("taskForm");
let titre = document.getElementById("titre");
let description = document.getElementById("description");
let priorite = document.getElementById("priorite");
let liste = document.getElementById("liste");
let filtre = document.getElementById("filtre");

// Fonction pour sauvegarder les tâches
function sauvegarder() {
    localStorage.setItem("taches", JSON.stringify(taches));
}

// Fonction pour afficher les tâches
function afficherTaches() {

    liste.innerHTML = "";

    for (let i = 0; i < taches.length; i++) {

        // Vérifier le filtre choisi
        if (filtre.value == "attente" && taches[i].terminee == true) {
            continue;
        }

        if (filtre.value == "terminees" && taches[i].terminee == false) {
            continue;
        }

        // Créer une carte
        let carte = document.createElement("div");
        carte.className = "carte";

        if (taches[i].terminee == true) {
            carte.className = "carte terminee";
        }

        // Afficher le titre
        let nom = document.createElement("h3");
        nom.textContent = taches[i].titre;
        carte.appendChild(nom);

        // Afficher la description
        let texte = document.createElement("p");
        texte.textContent = taches[i].description;
        carte.appendChild(texte);

        // Afficher la priorité
        let niveau = document.createElement("p");
        niveau.textContent = "Priorité : " + taches[i].priorite;
        niveau.className = "priorite " + taches[i].priorite;
        carte.appendChild(niveau);

        // Afficher le statut
        let statut = document.createElement("p");

        if (taches[i].terminee == true) {
            statut.textContent = "Statut : Terminée";
        } else {
            statut.textContent = "Statut : En attente";
        }

        carte.appendChild(statut);

        // Bouton Terminer
        let boutonTerminer = document.createElement("button");
        boutonTerminer.textContent = "Terminer";

        boutonTerminer.addEventListener("click", function() {

            taches[i].terminee = true;

            sauvegarder();
            afficherTaches();

        });

        carte.appendChild(boutonTerminer);

        // Bouton Modifier
        let boutonModifier = document.createElement("button");
        boutonModifier.textContent = "Modifier";

        boutonModifier.addEventListener("click", function() {

            let nouveauTitre = prompt("Nouveau titre :", taches[i].titre);

            if (nouveauTitre != null && nouveauTitre.trim() != "") {

                let nouvelleDescription = prompt(
                    "Nouvelle description :",
                    taches[i].description
                );

                if (nouvelleDescription != null) {
                    taches[i].titre = nouveauTitre;
                    taches[i].description = nouvelleDescription;

                    sauvegarder();
                    afficherTaches();
                }
            }

        });

        carte.appendChild(boutonModifier);

        // Bouton Supprimer
        let boutonSupprimer = document.createElement("button");
        boutonSupprimer.textContent = "Supprimer";

        boutonSupprimer.addEventListener("click", function() {

            taches.splice(i, 1);

            sauvegarder();
            afficherTaches();

        });

        carte.appendChild(boutonSupprimer);

        // Ajouter la carte dans la liste
        liste.appendChild(carte);
    }

    // Calculer les statistiques
    let total = taches.length;
    let terminees = 0;
    let attente = 0;

    for (let i = 0; i < taches.length; i++) {

        if (taches[i].terminee == true) {
            terminees++;
        } else {
            attente++;
        }
    }

    document.getElementById("total").textContent = total;
    document.getElementById("terminees").textContent = terminees;
    document.getElementById("attente").textContent = attente;
}

// Fonctionnalité 1 : Ajouter une tâche
formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    if (titre.value.trim() == "") {
        alert("Veuillez entrer un titre !");
    } else {

        let nouvelleTache = {
            titre: titre.value,
            description: description.value,
            priorite: priorite.value.toLowerCase(),
            terminee: false
        };

        taches.push(nouvelleTache);

        sauvegarder();

        formulaire.reset();

        afficherTaches();
    }

});

// Fonctionnalité 4 : Filtrer les tâches
filtre.addEventListener("change", function() {
    afficherTaches();
});

// Afficher les tâches au démarrage
afficherTaches();
