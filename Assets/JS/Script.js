//Recherche des éléments HTML


const formulaire = document.querySelector("form");
const nom = document.querySelector("#nom");
const commentaire = document.querySelector("#commentaire");
const messageErreur = document.querySelector(".message-erreur");
const listeCommentaires = document.querySelector(".liste-commentaires");

//Action de suppression des commentaires

const boutonsSupprimer = document.querySelectorAll('button[type="button"]');

boutonsSupprimer.forEach(function(button) {
    button.addEventListener("click", function() {
    button.parentElement.remove();
    });
});

/*Validation du formulaire si les conditions sont respecter,
si false le message d'erreur apparait,
ajout du nouveaux commentaire avec possibiliter de suppresion,
sans rechargement de page
*/

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();
    if(nom.value.length < 2 || commentaire.value.length < 10 ){
        messageErreur.style.display = "block";
    } else{
        messageErreur.style.display = "none";

        const nouveauCommentaire = document.createElement("article");
        nouveauCommentaire.classList.add("commentaires");

        const nouveauNom = document.createElement("h3");
        nouveauNom.textContent = nom.value;

        const nouveauText = document.createElement("p");
        nouveauText.textContent = commentaire.value;

        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.textContent = "🗑️ Supprimer";

        boutonSupprimer.addEventListener("click", function() {
            nouveauCommentaire.remove();
        });

        nouveauCommentaire.appendChild(nouveauNom);
        nouveauCommentaire.appendChild(nouveauText);
        nouveauCommentaire.appendChild(boutonSupprimer);

        listeCommentaires.appendChild(nouveauCommentaire);

        formulaire.reset();
    }

});