import { getMovies } from "./api.js";
import { addToFavorites } from "./favoris.js";

const container = document.getElementById("moviesContainer");

if (!container) {
  throw new Error("Container introuvable");
}

const movies = await getMovies();

for (const m of movies) {
  const carte = document.createElement("article");
  carte.className = "movie-card";
  carte.style.cursor = "pointer";

  // Image
  const img = document.createElement("img");
  img.className = "movie-poster";
  img.src = `https://image.tmdb.org/t/p/w500${m.poster_path}`;
  img.alt = m.title;
  carte.appendChild(img);

  // Titre
  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = m.title;
  carte.appendChild(titre);

  // Note
  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `⭐ ${m.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  // Bouton favoris
  const favoriBtn = document.createElement("button");
  favoriBtn.className = "favori-btn";
  favoriBtn.textContent = "❤️";

  favoriBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    addToFavorites(m);
  });

  carte.appendChild(favoriBtn);

  // // Page détail
  // carte.addEventListener("click", () => {
  //   localStorage.setItem(
  //     "currentMedia",
  //     JSON.stringify(m)
  //   );

  //   location.href = "details.html";
  // });

  // Ajout dans la page
  container.appendChild(carte);
  
}