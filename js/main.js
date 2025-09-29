const burger = document.querySelector(".burger");
const menu = document.querySelector("[data-nav]");
const header = document.querySelector(".header");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
}
document
  .getElementById("year")
  ?.replaceChildren(document.createTextNode(new Date().getFullYear()));
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
// === Forcer la traduction via Google Translate ===
function translatePage(lang) {
  let tries = 0;
  let checkExist = setInterval(() => {
    let frame = document.querySelector("iframe.goog-te-menu-frame");
    if (frame) {
      clearInterval(checkExist);
      let frameDoc = frame.contentDocument || frame.contentWindow.document;
      let langSelect = frameDoc.querySelector("select");
      if (langSelect) {
        langSelect.value = lang;
        langSelect.dispatchEvent(new Event("change"));
      }
    } else if (tries > 20) {
      clearInterval(checkExist);
      console.error("Impossible de trouver l'iframe Google Translate !");
    }
    tries++;
  }, 500);
}

// --- Carousel utils ---
function getPageWidth(track) {
  const page = track.querySelector(".carousel-page");
  return page
    ? page.getBoundingClientRect().width
    : track.getBoundingClientRect().width;
}

function updateCarousel(track) {
  const index = parseInt(track.dataset.index || "0", 10);
  const pageWidth = getPageWidth(track);
  track.style.transform = `translateX(${-index * pageWidth}px)`;

  const container = track.closest(".carousel");
  if (!container) return;
  const leftBtn = container.querySelector(".carousel-btn.left");
  const rightBtn = container.querySelector(".carousel-btn.right");
  const max = track.children.length - 1;

  if (leftBtn) leftBtn.disabled = index <= 0;
  if (rightBtn) rightBtn.disabled = index >= max;
}

function nextPage(trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const max = track.children.length - 1;
  let index = parseInt(track.dataset.index || "0", 10);
  if (index < max) {
    track.dataset.index = String(index + 1);
    updateCarousel(track);
  }
}

function prevPage(trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  let index = parseInt(track.dataset.index || "0", 10);
  if (index > 0) {
    track.dataset.index = String(index - 1);
    updateCarousel(track);
  }
}

// init + recalc on resize
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel-track").forEach((track) => {
    track.dataset.index = "0";
    updateCarousel(track);
  });
});
window.addEventListener("resize", () => {
  document.querySelectorAll(".carousel-track").forEach(updateCarousel);
});
// Descriptions des projets
// ==================== PROJETS ====================
const projets = [
  {
    titre: "Plateforme de ventes aux enchères",
    texte:
      "Développement d’un site web complet simulant une plateforme de ventes aux enchères. Fonctionnalités : création de comptes (utilisateur et administrateur), attribution automatique de jetons offerts à l’inscription, achat de jetons, participation aux enchères, gestion des profils et modification du mot de passe. L’administrateur peut ajouter des enchères, gérer les gagnants et générer des reçus/export PDF.\n\nTechnologies : HTML, CSS, JavaScript, Python (Flask), SQL",
  },
  {
    titre: "Estimation prédictive de loyers",
    texte:
      "Mise en place d’un modèle prédictif pour estimer le montant des loyers en fonction des caractéristiques des logements (surface, localisation, etc.). Collecte et structuration des données, régression statistique, et interface simple pour la saisie et le calcul des estimations.\n\nTechnologies : Python, SQL, scikit-learn",
  },
  {
    titre: "Jeu de la Vie (Game of Life)",
    texte:
      "Simulation de l’automate cellulaire de Conway en Java. Affichage graphique permettant d’observer l’évolution des générations de cellules selon des règles précises (naissance, survie, disparition). Projet conçu en travaux pratiques pour comprendre les automates et la programmation orientée objet.\n\nTechnologies : Java",
  },
  {
    titre: "Portfolio personnel",
    texte:
      "Développement complet de mon site portfolio personnel from scratch en HTML, CSS et JavaScript. \
    Le site présente mon parcours académique, mes projets, mes expériences et mes compétences. \
    Fonctionnalités intégrées : navigation dynamique entre sections, popups descriptifs pour les projets, \
    intégration d’icônes et d’images optimisées, et bascule multilingue (Français/Anglais). \
    Le projet inclut également l’intégration de mon CV en PDF et une mise en page responsive adaptée aux différents écrans.\n\n\
    Technologies : HTML5, CSS3, JavaScript ",
  },

  {
    titre: "Mini-jeux interactifs",
    texte:
      "Développement de plusieurs mini-jeux en Java : devinettes numériques (trouver un nombre aléatoire avec indices plus/moins), devinettes de couleurs et d’animaux avec chronomètre. Ajout de premières versions de Sudoku et Snake pour expérimenter la logique et l’interactivité.\n\nTechnologies : Java, Python",
  },
  {
    titre: "Implémentation d’algorithmes statistiques",
    texte:
      "Création de programmes Python pour simuler et analyser des probabilités : tirages aléatoires, estimation d’événements, modélisations statistiques. Projet orienté sur la mise en pratique des mathématiques appliquées à l’informatique.\n\nTechnologies : Python",
  },
  {
    titre: "Programmation ARM7",
    texte:
      "Écriture et exécution de programmes en assembleur ARM7. Exercices sur la manipulation de registres, opérations arithmétiques et logiques, gestion de boucles et conditions. Approfondissement des bases de l’architecture des processeurs.\n\nTechnologies : Assembleur ARM7",
  },
  {
    titre: "Travaux pratiques Linux",
    texte:
      "Utilisation avancée de Linux à travers des travaux pratiques : écriture de scripts Bash, automatisation de tâches, manipulation de fichiers et traitement basique d’images/pixels. Approche pratique des commandes shell et de la programmation système.\n\nTechnologies : Linux/UNIX, Bash",
  },
  {
    titre: "Programmation en C — Jeu de cartes",
    texte:
      "Implémentation d’un jeu de cartes en langage C. Gestion des joueurs, distribution des cartes, définition des règles et détermination du gagnant selon différents scénarios. Projet pratique permettant de renforcer la compréhension de la programmation procédurale et de la manipulation de structures.\n\nTechnologies : C",
  },
  {
    titre: "Algorithmique avancée en Java",
    texte:
      "Implémentation et analyse de plusieurs algorithmes fondamentaux : tris classiques (tri à bulles, tri par fusion, tri rapide), structures de données (arbres binaires, files de priorité). Projet orienté pratique pour mieux comprendre la complexité et les principes de l’algorithmique appliquée.\n\nTechnologies : Java",
  },
];

// Fonction pour ouvrir une modal
function openModal(index) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modal-title").innerText = projets[index - 1].titre;
  document.getElementById("modal-text").innerText = projets[index - 1].texte;
}

// Fermer la modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Fermer la modal si on clique en dehors
window.onclick = function (event) {
  let modal = document.getElementById("modal");
  if (event.target === modal) {
    closeModal();
  }
};
const pairs = document.querySelectorAll(".experience-pair");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentPair = 0;

function updateExperiences() {
  pairs.forEach((pair, i) => {
    pair.classList.remove("active");
    if (i === currentPair) {
      pair.classList.add("active");
    }
  });

  // gérer la visibilité des flèches
  prevBtn.style.display = currentPair === 0 ? "none" : "inline";
  nextBtn.style.display = currentPair === pairs.length - 1 ? "none" : "inline";
}

nextBtn.addEventListener("click", () => {
  if (currentPair < pairs.length - 1) {
    currentPair++;
    updateExperiences();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPair > 0) {
    currentPair--;
    updateExperiences();
  }
});

// init
updateExperiences();
// === Navigation clavier pour les expériences ===
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    // Simule un clic sur la flèche "suivant"
    if (currentPair < pairs.length - 1) {
      currentPair++;
      updateExperiences();
    }
  } else if (event.key === "ArrowLeft") {
    // Simule un clic sur la flèche "précédent"
    if (currentPair > 0) {
      currentPair--;
      updateExperiences();
    }
  }
});
