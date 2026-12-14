const API_URL = "http://127.0.0.1:8000/api/livres";

const form = document.getElementById("formLivre");
const listeLivres = document.getElementById("listeLivres");

// 1. Afficher la liste des livres
async function chargerLivres() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Erreur de chargement des livres");
        }

        const resultat = await response.json();
        const livres = Array.isArray(resultat)
            ? resultat
            : (resultat.data || []);

        listeLivres.innerHTML = "";

        livres.forEach(livre => {
            const ligne = document.createElement("tr");

            const valeurs = [
                livre.id,
                livre.titre,
                livre.auteur,
                livre.prix,
                livre.quantite
            ];

            valeurs.forEach(valeur => {
                const cellule = document.createElement("td");
                cellule.textContent = valeur ?? "";
                ligne.appendChild(cellule);
            });

            const actions = document.createElement("td");

            const btnModifier = document.createElement("button");
            btnModifier.textContent = "Modifier";
            btnModifier.className = "btn btn-warning btn-sm me-2";
            btnModifier.onclick = () => modifierLivre(livre);

            const btnSupprimer = document.createElement("button");
            btnSupprimer.textContent = "Supprimer";
            btnSupprimer.className = "btn btn-danger btn-sm";
            btnSupprimer.onclick = () => supprimerLivre(livre.id);

            actions.appendChild(btnModifier);
            actions.appendChild(btnSupprimer);

            ligne.appendChild(actions);
            listeLivres.appendChild(ligne);
        });

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// 2. Ajouter un livre
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const livre = {
        titre: document.getElementById("titre").value,
        auteur: document.getElementById("auteur").value,
        prix: Number(document.getElementById("prix").value),
        quantite: Number(document.getElementById("quantite").value)
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(livre)
        });

        if (!response.ok) {
            const erreur = await response.json();
            throw new Error(JSON.stringify(erreur.errors || erreur.message));
        }

        alert("Livre ajouté avec succès !");
        form.reset();
        chargerLivres();

    } catch (error) {
        console.error(error);
        alert("Erreur : " + error.message);
    }
});

// 3. Modifier un livre
async function modifierLivre(livre) {
    const titre = prompt("Nouveau titre :", livre.titre);
    if (titre === null) return;

    const auteur = prompt("Nouvel auteur :", livre.auteur);
    if (auteur === null) return;

    const prix = prompt("Nouveau prix :", livre.prix);
    if (prix === null || prix.trim() === "" || isNaN(prix)) return;

    const quantite = prompt("Nouvelle quantité :", livre.quantite);
    if (quantite === null || quantite.trim() === "" || isNaN(quantite)) return;

    try {
        const response = await fetch(`${API_URL}/${livre.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                titre,
                auteur,
                prix: Number(prix),
                quantite: Number(quantite)
            })
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la modification");
        }

        alert("Livre modifié avec succès !");
        chargerLivres();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// 4. Supprimer un livre
async function supprimerLivre(id) {
    if (!confirm("Voulez-vous supprimer ce livre ?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la suppression");
        }

        alert("Livre supprimé avec succès !");
        chargerLivres();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// Charger les livres au démarrage
chargerLivres();
