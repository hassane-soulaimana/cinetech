import { searchMovies, searchSeries } from "./api.js";
import type { Movie, Series } from "./types.js";

// On récupère les éléments HTML de la page
const searchForm = document.getElementById("searchForm") as HTMLFormElement | null;
const searchInput = document.getElementById("searchInput") as HTMLInputElement | null;
const searchMessage = document.getElementById("searchMessage");
const movieResults = document.getElementById("movieSearchResults");
const seriesResults = document.getElementById("seriesSearchResults");

// Si un élément est manquant, on arrête tout
if (!searchForm || !searchInput || !searchMessage || !movieResults || !seriesResults) {
  console.error("Un élément HTML est manquant sur la page.");
} else {
  const searchFormElement = searchForm;
  const searchInputElement = searchInput;
  const searchMessageElement = searchMessage as HTMLElement;
  const movieResultsElement = movieResults as HTMLElement;
  const seriesResultsElement = seriesResults as HTMLElement;

  // ---- FONCTIONS UTILITAIRES ----

  // Affiche un message au dessus des résultats
  function afficherMessage(texte: string): void {
    searchMessageElement.textContent = texte;
  }

  // Affiche un message quand il n'y a pas de résultats
  function afficherVide(message: string): HTMLDivElement {
    const div = document.createElement("div");
    div.className = "empty-state";
    div.textContent = message; // textContent = pas besoin d'échapper
    return div;
  }

  // Protège le texte contre les injections HTML
  function securiser(texte: string): string {
    return texte
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // ---- CREATION DES CARTES ----

  // Crée une carte HTML pour un film
  function creerCarteFilm(film: Movie): HTMLElement {
    const carte = document.createElement("article");
    carte.className = "movie-card";

    // Image ou placeholder si pas d'image
    if (film.poster_path) {
      const img = document.createElement("img");
      img.className = "movie-poster";
      img.src = `https://image.tmdb.org/t/p/w500${film.poster_path}`;
      img.alt = `Affiche de ${film.title}`;
      carte.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "movie-poster movie-poster--empty";
      placeholder.textContent = "Affiche indisponible";
      carte.appendChild(placeholder);
    }

    // Titre
    const titre = document.createElement("h4");
    titre.className = "movie-title";
    titre.textContent = film.title;
    carte.appendChild(titre);

    // Date de sortie
    const date = document.createElement("p");
    date.className = "movie-date";
    date.textContent = `Date de sortie : ${film.release_date || "Date inconnue"}`;
    carte.appendChild(date);

    // Note
    const note = document.createElement("p");
    note.className = "movie-rating";
    note.textContent = `Note : ${film.vote_average.toFixed(1)}/10`;
    carte.appendChild(note);

    // Synopsis
    const synopsis = document.createElement("p");
    synopsis.className = "movie-overview";
    synopsis.textContent = film.overview || "Aucun synopsis disponible.";
    carte.appendChild(synopsis);

    // Clic pour ouvrir les détails
    carte.style.cursor = "pointer";
    carte.addEventListener("click", () => {
      localStorage.setItem("currentMedia", JSON.stringify(film));
      window.location.href = "details.html";
    });

    return carte;
  }

  // Crée une carte HTML pour une série (même logique que les films)
  function creerCarteSerie(serie: Series): HTMLElement {
    const carte = document.createElement("article");
    carte.className = "movie-card";

    if (serie.poster_path) {
      const img = document.createElement("img");
      img.className = "movie-poster";
      img.src = `https://image.tmdb.org/t/p/w500${serie.poster_path}`;
      img.alt = `Affiche de ${serie.name}`;
      carte.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "movie-poster movie-poster--empty";
      placeholder.textContent = "Affiche indisponible";
      carte.appendChild(placeholder);
    }

    const titre = document.createElement("h4");
    titre.className = "movie-title";
    titre.textContent = serie.name;
    carte.appendChild(titre);

    const date = document.createElement("p");
    date.className = "movie-date";
    date.textContent = `Date de sortie : ${serie.first_air_date || "Date inconnue"}`;
    carte.appendChild(date);

    const note = document.createElement("p");
    note.className = "movie-rating";
    note.textContent = `Note : ${serie.vote_average.toFixed(1)}/10`;
    carte.appendChild(note);

    const synopsis = document.createElement("p");
    synopsis.className = "movie-overview";
    synopsis.textContent = serie.overview || "Aucun synopsis disponible.";
    carte.appendChild(synopsis);

    return carte;
  }

  // ---- MISE A JOUR DE L'URL ----

  // Met à jour l'URL avec le mot recherché (sans recharger la page)
  function mettreAJourUrl(recherche: string): void {
    const url = new URL(window.location.href);

    if (recherche) {
      url.searchParams.set("q", recherche);
    } else {
      url.searchParams.delete("q");
    }

    window.history.replaceState({}, "", url);
  }

  // ---- RECHERCHE PRINCIPALE ----

  async function lancerRecherche(recherche: string): Promise<void> {
    const texte = recherche.trim(); // enlève les espaces au début et à la fin

    // Si la recherche est vide
    if (!texte) {
      movieResultsElement.innerHTML = "";
      seriesResultsElement.innerHTML = "";
      movieResultsElement.appendChild(afficherVide("Saisis un film ou une série."));
      seriesResultsElement.appendChild(afficherVide("Saisis un film ou une série."));
      afficherMessage("Saisis un film ou une série.");
      return;
    }

    // On prévient l'utilisateur que la recherche est en cours
    afficherMessage(`Recherche de « ${texte} »...`);
    movieResultsElement.innerHTML = "";
    seriesResultsElement.innerHTML = "";
    movieResultsElement.appendChild(afficherVide("Recherche des films en cours..."));
    seriesResultsElement.appendChild(afficherVide("Recherche des séries en cours..."));
    mettreAJourUrl(texte);

    // On lance les deux recherches en même temps
    try {
      const [films, series] = await Promise.all([
        searchMovies(texte),
        searchSeries(texte),
      ]);

      // On vide les conteneurs
      movieResultsElement.innerHTML = "";
      seriesResultsElement.innerHTML = "";

      // On affiche les films
      if (films.length > 0) {
        films.forEach((film) => {
          movieResultsElement.appendChild(creerCarteFilm(film));
        });
      } else {
        movieResultsElement.appendChild(afficherVide(`Aucun film trouvé pour « ${texte} ».`));
      }

      // On affiche les séries
      if (series.length > 0) {
        series.forEach((serie) => {
          seriesResultsElement.appendChild(creerCarteSerie(serie));
        });
      } else {
        seriesResultsElement.appendChild(afficherVide(`Aucune série trouvée pour « ${texte} ».`));
      }

      // Message final
      if (films.length === 0 && series.length === 0) {
        afficherMessage(`Aucun résultat pour « ${texte} ».`);
      } else {
        afficherMessage(`Résultats pour « ${texte} »`);
      }

    } catch (erreur) {
      // Si l'API plante, on prévient l'utilisateur
      console.error("Erreur lors de la recherche :", erreur);
      afficherMessage("Une erreur est survenue. Réessaie plus tard.");
      movieResultsElement.innerHTML = "";
      seriesResultsElement.innerHTML = "";
      movieResultsElement.appendChild(afficherVide("Erreur lors du chargement des films."));
      seriesResultsElement.appendChild(afficherVide("Erreur lors du chargement des séries."));
    }
  }

  // ---- EVENEMENTS ----

  // Quand l'utilisateur soumet le formulaire
  searchFormElement.addEventListener("submit", (event) => {
    event.preventDefault(); // empêche le rechargement de la page
    void lancerRecherche(searchInputElement.value);
  });

  // Si l'URL contient déjà une recherche (ex: page partagée)
  const rechercheInitiale = new URL(window.location.href).searchParams.get("q")?.trim();

  if (rechercheInitiale) {
    searchInputElement.value = rechercheInitiale;
    void lancerRecherche(rechercheInitiale);
  } else {
    movieResultsElement.appendChild(afficherVide("Saisis un titre pour lancer la recherche."));
    seriesResultsElement.appendChild(afficherVide("Saisis un titre pour lancer la recherche."));
    afficherMessage("Saisis un titre pour lancer la recherche.");
  }
}