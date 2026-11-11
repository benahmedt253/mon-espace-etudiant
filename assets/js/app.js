// Bouton qui affiche / cache un message
const bouton = document.getElementById("toggle-btn");
const message = document.getElementById("message");

bouton.addEventListener("click", function () {
  const estCache = message.classList.toggle("hidden");
  bouton.textContent = estCache ? "Afficher le message" : "Cacher le message";
});
