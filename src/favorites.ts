import type { Movie, Series } from "./types.js";

type MediaItem = Movie | Series;

// ---- UTILITAIRES ----

// Récupère les favoris depuis le localStorage
function getFavoris(): MediaItem[] {
  return JSON.parse(localStorage.getItem("favoris") || "[]") as MediaItem[];
}

// Supprime un favori par son id
function supprimerDeFavoris(id: number): void {
  const favoris = getFavoris();
  const index = favoris.findIndex((item) => item.id === id);

  if (index > -1) {
    favoris.splice(index, 1);
    localStorage.setItem("favoris", JSON.stringify(favoris));
  }
}

// ---- CREATION DE CARTE ----

function creerCarteMedia(media: MediaItem): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "movie-card";

  // On extrait titre et date une seule fois
  const titre = "title" in media ? media.title : media.name;
  const date = "release_date" in media ? media.release_date : media.first_air_date;

  // Image ou placeholder
  if (media.poster_path) {
    const img = document.createElement("img");
    img.className = "movie-poster";
    img.src = `https://image.tmdb.org/t/p/w500${media.poster_path}`;
    img.alt = `Affiche de ${titre}`;
    carte.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "movie-poster movie-poster--empty";
    placeholder.textContent = "Affiche indisponible";
    carte.appendChild(placeholder);
  }

  // Titre
  const titreEl = document.createElement("h2");
  titreEl.className = "movie-title";
  titreEl.textContent = titre;
  carte.appendChild(titreEl);

  // Date
  const dateEl = document.createElement("p");
  dateEl.className = "movie-date";
  dateEl.textContent = `Date de sortie : ${date || "Date inconnue"}`;
  carte.appendChild(dateEl);

  // Note
  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `Note : ${media.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  // Synopsis
  const synopsis = document.createElement("p");
  synopsis.className = "movie-overview";
  synopsis.textContent = media.overview || "Aucun synopsis disponible.";
  carte.appendChild(synopsis);

  // Bouton supprimer
  const btnSuppr = document.createElement("button");
  btnSuppr.className = "btn-remove";
  btnSuppr.textContent = "Retirer des favoris";
  btnSuppr.addEventListener("click", () => {
    supprimerDeFavoris(media.id);
    afficherFavoris(); // recharge toute la liste
  });
  carte.appendChild(btnSuppr);

  return carte;
}

// ---- AFFICHAGE ----

function afficherFavoris(): void {
  const container = document.querySelector(".favorites-grid");
  if (!container) return;

  const favoris = getFavoris();
  container.innerHTML = "";

  if (favoris.length === 0) {
    const vide = document.createElement("div");
    vide.className = "empty-state";
    vide.textContent = "Aucun favori enregistré pour le moment.";
    container.appendChild(vide);
    return;
  }

  favoris.forEach((media) => {
    container.appendChild(creerCarteMedia(media));
  });
}

afficherFavoris();