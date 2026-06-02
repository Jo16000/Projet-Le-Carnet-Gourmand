// Sélection des éléments du DOM
const form = document.querySelector("#comment-form");
const inputName = document.querySelector("#name");
const inputComment = document.querySelector("#comment");
const errorBox = document.querySelector("#error");
const commentsList = document.querySelector("#comments-list");

// Écouteur sur la soumission du formulaire
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche le rechargement de la page

    const nameValue = inputName.value.trim();
    const commentValue = inputComment.value.trim();

    // Validation du Nom
    if (nameValue.length < 2) {
        showError("Le nom doit contenir au moins 2 caractères.");
        return;
    }

    // Validation du Commentaire
    if (commentValue.length < 10) {
        showError("Le commentaire doit contenir au moins 10 caractères.");
        return;
    }

    // Si tout est valide → ajout du commentaire
    addComment(nameValue, commentValue);

    // Réinitialisation du formulaire et masquage de l'erreur
    form.reset();
    hideError();
});

// Affichage du message d’erreur
function showError(message) {
    errorBox.textContent = message;
    errorBox.style.display = "block";
}

// Masquage de la zone d'erreur
function hideError() {
    errorBox.textContent = "";
    errorBox.style.display = "none";
}

// Création d’un commentaire
function addComment(name, text) {
    // Conteneur du commentaire
    const commentCard = document.createElement("div");
    commentCard.classList.add("comment");

    // Nom de l'auteur
    const author = document.createElement("p");
    author.classList.add("comment-author");
    author.textContent = name;

    // Texte du commentaire
    const commentText = document.createElement("p");
    commentText.classList.add("comment-text");
    commentText.textContent = text;

    // Bouton supprimer avec l'emoji imposé
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("btn-delete");
    deleteBtn.textContent = "🗑️ Supprimer";

    // Suppression du commentaire au clic
    deleteBtn.addEventListener("click", function () {
        commentCard.remove();
    });

    // Construction de la carte
    commentCard.appendChild(author);
    commentCard.appendChild(commentText);
    commentCard.appendChild(deleteBtn);

    // Ajout en haut de la liste (prepend)
    commentsList.prepend(commentCard);
}