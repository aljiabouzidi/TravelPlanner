console.log("Bienvenue dans ES6");

const bouton = document.getElementById("btnMessage");

const message = document.getElementById("message");

bouton.addEventListener("click", () => {

    message.textContent = "Bonjour Aljia, bienvenue dans JavaScript moderne.";

});