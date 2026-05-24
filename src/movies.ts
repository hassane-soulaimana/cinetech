import { getMovies } from "./api.js";
import type { Movie } from "./types.js";

function creerCarteVide(message: string): HTMLDivElement {
  const carteVide = document.createElement("div");
  carteVide.className = "empty-state";
  carteVide.textContent = message;
  return carteVide;
}

function creerCarteFilm(movie: Movie): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "movie-card";

  if (movie.poster_path) {
    const image = document.createElement("img");
    image.className = "movie-poster";
    image.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    image.alt = `Affiche de ${movie.title}`;
    carte.appendChild(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "movie-poster movie-poster--empty";
    placeholder.textContent = "Affiche indisponible";
    carte.appendChild(placeholder);
  }

  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = movie.title;
  carte.appendChild(titre);

  const date = document.createElement("p");
  date.className = "movie-date";
  date.textContent = `Date de sortie : ${movie.release_date || "Date inconnue"}`;
  carte.appendChild(date);

  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `Note : ${movie.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  const synopsis = document.createElement("p");
  synopsis.className = "movie-overview";
  synopsis.textContent = movie.overview || "Aucun synopsis disponible.";
  carte.appendChild(synopsis);

  // Clic pour ouvrir les détails
  carte.style.cursor = "pointer";
  carte.addEventListener("click", () => {
    localStorage.setItem("currentMedia", JSON.stringify(movie));
    window.location.href = "details.html";
  });

  return carte;
}

async function chargerFilms(): Promise<void> {
  console.log("Chargement des films...");

  const container = document.getElementById("moviesContainer");
  if (!container) {
    console.error("Conteneur #moviesContainer introuvable.");
    return;
  }

  const movies = await getMovies();
  console.log("Films récupérés :", movies);

  container.innerHTML = "";

  if (movies.length === 0) {
    container.appendChild(creerCarteVide("Aucun film n'est disponible pour le moment."));
    return;
  }

  movies.forEach((movie) => {
    container.appendChild(creerCarteFilm(movie));
  });
}

void chargerFilms();