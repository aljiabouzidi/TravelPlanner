// --- SÉLECTEURS ÉLÉMENTS HTML ---
import { additionner, multiplier } from "./calcule.js";
const boutonMessage = document.getElementById("btnMessage");
const zoneMessage = document.getElementById("message");
const inputTache = document.getElementById("taskInput");
const boutonAjouter = document.getElementById("addBtn");
const listeTaches = document.getElementById("liste");

// --- ÉTAT DE L'APPLICATION ---
let clics = 0;
const nom = "Aljia";
let taches = [];

// --- GESTION DU MESSAGE DYNAMIQUE ---
boutonMessage.addEventListener("click", () => {
    clics++;
    zoneMessage.textContent = `Bonjour ${nom}, tu as cliqué ${clics} fois`;
});

boutonMessage.addEventListener("mouseover", () => {
    zoneMessage.textContent = `Tu es passé sur le bouton ${clics} fois`;
});

// --- GESTION DU LOCAL STORAGE ---
const sauvegarder = () => {
    localStorage.setItem("taches", JSON.stringify(taches));
};

const charger = () => {
    const data = localStorage.getItem("taches");
    if (data) {
        taches = JSON.parse(data);
    }
};

// --- GESTION DES TÂCHES ---
const afficherTaches = () => {
    const html = taches.map((tache, index) => `
        <li>
            ${tache}
            <button onclick="supprimerTache(${index})">❌</button>
        </li>
    `);
    listeTaches.innerHTML = html.join("");
};

// Rattaché à window pour que le onclick HTML fonctionne dans tous les cas
window.supprimerTache = (index) => {
    taches.splice(index, 1);
    sauvegarder();
    afficherTaches();
};

boutonAjouter.addEventListener("click", () => {
    const valeur = inputTache.value.trim(); // .trim() évite les tâches vides avec des espaces

    if (valeur !== "") {
        taches.push(valeur);
        inputTache.value = "";
        sauvegarder();
        afficherTaches();
    }
});

// --- INITIALISATION AU CHARGEMENT ---
charger();
afficherTaches();
const direBonjour = (vnom) =>  `Bonjour ${vnom}`;

console.log(direBonjour( nom));
let x=4;
const carre= (x)=>`Le carré de ${x} est ${x*x}`;
console.log(carre(x));
 const etudiant = {
    nomE: "Mohammed",
    niveau: "Master",
    moyenne: 14.5
};

const { nomE, niveau, moyenne,age } = etudiant;
const etudaint1={...etudiant, moyenne:13};
 etudiant.nomE="Émilie";
console.log(`Nom: ${nomE}, Niveau: ${niveau}, Moyenne: ${moyenne}, Âge: ${age}`);

const livre = {
    titre: "JavaScript Moderne",
    auteur: "Dupont",
    pages: 350
};

console.log(`Titre: ${livre.titre}, Auteur: ${livre.auteur}, Pages: ${livre.pages}`);
const fruits = ["Pomme", "Banane", "Orange", "Kiwi"];
const [premierFruit, deuxiemeFruit] = fruits;
console.log(`Premier fruit: ${premierFruit}, Deuxième fruit: ${deuxiemeFruit}`);
console.log(etudiant);console.log(etudaint1);
const copieE=etudiant;
copieE.nomE="Ali";
console.log(etudaint1.moyenne);
console.log(etudiant.moyenne,etudiant.nomE);
const tachesUrgentes = ["Acheter le pain", "Corriger les copies"];
const tachesDuJour = ["Faire du sport", ...tachesUrgentes];

console.log(tachesDuJour); 
// ["Faire du sport", "Acheter le pain", "Corriger les copies"]
const developpeur = {
    nom: "Aljia",
    specialite: "JavaScript",
    experience: "Intermédiaire"
};
console.log(developpeur);
const copieDev = { ...developpeur, experience: "Avancé", aged: 30 };
console.log(copieDev);
console.log(developpeur);
const langues = ["Français", "Anglais"];
const copieLangues= [...langues,  "Allemand"];
console.log(langues);
console.log(copieLangues);
const voiture = {
    marque: "Toyota",
    modele: "Corolla",
    annee: 2022
};
const copieVoiture = { ...voiture, annee: 2025 };
+console.log(voiture);
console.log(copieVoiture);
const moy = (...notes) => {
    let s=0;
    
    for(const note of notes) {
        s += note;}
    return s/notes.length;
};
console.log(moy(12, 15, 18, 20)); // 
console.log(moy( 20));
console.log(moy( 10, 12));

const etudiants = [
    { id: 1, nom: "Ahmed", note: 14 },
    { id: 2, nom: "Sara", note: 18 },
    { id: 3, nom: "Ali", note: 9 },
    { id: 4, nom: "Fatma", note: 16 },
    { id: 5, nom: "Youssef", note: 11 }
];

console.log(etudiants);
const cours = [
    { id: 1, titre: "HTML & CSS de Zéro", categorie: "Design", prix: 15, disponible: true },
    { id: 2, titre: "Maîtriser JavaScript", categorie: "Développement", prix: 45, disponible: true },
    { id: 3, titre: "UI/UX Design Avancé", categorie: "Design", prix: 60, disponible: false },
    { id: 4, titre: "React et l'écosystème", categorie: "Développement", prix: 80, disponible: true },
    { id: 5, titre: "PHP & MySQL bases", categorie: "Développement", prix: 0, disponible: true } // Gratuit !
];
cours.forEach(c=>{
console.log (c.titre);

});
const titresSeuls = cours.map(c=>c.titre);
console.log(titresSeuls);
const coursDeveloppement=cours.filter
(c=>c.categorie==="Développement");
console.log(coursDeveloppement);
const id=cours.find(c=>c.id==4);
console.log(id.titre);
const prix=cours.some(c=>c.prix==0&&c.disponible==true);
console.log(prix);
const evry=cours.every(c=>c.disponible==true);
console.log(evry);
const totalPrix=cours.reduce((acc,c)=>acc+c.prix,0);
console.log(totalPrix);
console.log(additionner(5, 3)); // Affiche 8
console.log(multiplier(5, 3)); // Affiche 15

// Aller chercher la liste des utilisateurs sur le serveur
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(utilisateurs => {
        // On affiche le tableau complet reçu du serveur
        //console.log("Liste des utilisateurs reçue :", utilisateurs);
        
        // On peut le parcourir avec un forEach comme on a appris !
        utilisateurs.forEach(user => {
            console.log(`Utilisateur : ${user.name} (Email : ${user.email})`);
        });
    });
fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(todos => {
        //console.log(todos);

        todos.forEach(todo => {
            console.log(`Tâche : ${todo.title} (Complétée : ${todo.completed})`);
        });
    });
    fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(todos => todos.filter(todo => todo.completed === true));
    
    
   
    const chargerTaches = async () => {
    try {
        const reponse = await fetch("https://jsonplaceholder.typicode.com/todos");
        const taches = await reponse.json();
        const tachesCompletes = taches.filter(tache => tache.completed ==true);
        console.log(tachesCompletes.map(tache => `${tache.title} (${tache.completed})`));
    } catch (erreur) {
        console.error("Impossible de charger les tâches :", erreur);
    }
};

chargerTaches();
// Un composant React n'est rien d'autre qu'une fonction fléchée !
const CarteCours = ({ titre, prix }) => {
    return (
        <div className="carte-cours">
            <h3>{titre}</h3>
            <p>Prix : {prix} €</p>
        </div>
    );
};