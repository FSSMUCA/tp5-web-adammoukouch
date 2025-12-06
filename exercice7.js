function verifierMotDePasse(mdp) {
    return mdp.length >= 8 && mdp.includes("@");
}
let mdpUtilisateur = prompt("Entrez un mot de passe :");
console.log(verifierMotDePasse(mdpUtilisateur) ? "Mot de passe valide" : "Mot de passe non valide");