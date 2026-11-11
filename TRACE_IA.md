# Trace de l'utilisation de l'IA

Une conversation dédiée au défi « Mon espace étudiant ».

## Prompt initial

> Fais-moi un site web.

**Problème :** trop vague. Aucun rôle, contexte, contrainte ni format précis, donc le résultat serait imprévisible.

## Prompt amélioré (5 ingrédients : rôle, contexte, tâche, contraintes, format)

> **Rôle :** Agis comme un enseignant en développement web qui accompagne des débutants.
>
> **Contexte :** Je suis étudiante en première année GLSI. Je dois rendre un mini-site « Mon espace étudiant » pour mon module Digital Skills 1.
>
> **Tâche :** Crée un mini-site avec un titre, trois modules de cours (Algorithmique, Programmation C, Digital Skills) et un bouton qui affiche / cache un message de bienvenue.
>
> **Contraintes :** Utilise uniquement HTML, CSS et JavaScript (sans framework), avec trois fichiers séparés : `index.html`, `assets/css/style.css` et `assets/js/app.js`. Code simple et commenté, adapté à une débutante.
>
> **Format :** Donne chaque fichier dans un bloc de code séparé, avec son chemin en titre, puis explique en 3 lignes comment lancer le site.

## Test réalisé

J'ai ouvert `index.html` avec Live Server et cliqué plusieurs fois sur le bouton : le message apparaît puis disparaît, et le texte du bouton passe de « Afficher le message » à « Cacher le message ».

## Ce que j'ai corrigé

- Le texte du bouton ne changeait pas : j'ai ajouté une ligne dans `app.js` pour le mettre à jour à chaque clic.
- Le message était visible dès le chargement de la page : j'ai ajouté la classe CSS `hidden` (`display: none`) pour le cacher par défaut.
- J'ai personnalisé le résultat : mon nom, les couleurs bleu et jaune du cours et le message de bienvenue.
