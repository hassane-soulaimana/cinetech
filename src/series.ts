import { getSeries } from "./api.js";
import type { Series } from "./types.js";

function creerCarteVide(message: string): HTMLDivElement {
  const carteVide = document.createElement("div");
  carteVide.className = "empty-state";
  carteVide.textContent = message;
  return carteVide;
}

function creerCarteSerie(series: Series): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "movie-card";

  if (series.poster_path) {
    const image = document.createElement("img");
    image.className = "movie-poster";
    image.src = `https://image.tmdb.org/t/p/w500${series.poster_path}`;
    image.alt = `Affiche de ${series.name}`;
    carte.appendChild(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "movie-poster movie-poster--empty";
    placeholder.textContent = "Affiche indisponible";
    carte.appendChild(placeholder);
  }

  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = series.name;
  carte.appendChild(titre);

  const date = document.createElement("p");
  date.className = "movie-date";
  date.textContent = `Date de sortie : ${series.first_air_date || "Date inconnue"}`;
  carte.appendChild(date);

  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `Note : ${series.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  const synopsis = document.createElement("p");
  synopsis.className = "movie-overview";
  synopsis.textContent = series.overview || "Aucun synopsis disponible.";
  carte.appendChild(synopsis);

  // Clic pour ouvrir les détails
  carte.style.cursor = "pointer";
  carte.addEventListener("click", () => {
    localStorage.setItem("currentMedia", JSON.stringify(series));
    window.location.href = "details.html";
  });

  return carte;
}

async function chargerSeries(): Promise<void> {
  console.log("Chargement des séries...");

  const container = document.getElementById("seriesContainer");
  if (!container) {
    console.error("Conteneur #seriesContainer introuvable.");
    return;
  }

  const seriesList = await getSeries();
  console.log("Séries récupérées :", seriesList);

  container.innerHTML = "";

  if (seriesList.length === 0) {
    container.appendChild(creerCarteVide("Aucune série n'est disponible pour le moment."));
    return;
  }

  seriesList.forEach((series) => {
    container.appendChild(creerCarteSerie(series));
  });
}

void chargerSeries();