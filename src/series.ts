import { getSeries } from "./api.js";
import { addToFavorites } from "./favoris";

const container = document.getElementById("seriesContainer");

if (!container) {
  throw new Error("Container introuvable");
}

const series = await getSeries();

for (const s of series) {
  const carte = document.createElement("article");
  carte.className = "movie-card";
  carte.style.cursor = "pointer";

  // IMAGE
  const img = document.createElement("img");
  img.className = "movie-poster";
  img.src = `https://image.tmdb.org/t/p/w500${s.poster_path}`;
  img.alt = s.name;
  carte.appendChild(img);

  // TITRE
  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = s.name;
  carte.appendChild(titre);

  // NOTE
  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `⭐ ${s.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  // BOUTON FAVORIS ❤️
  const favoriBtn = document.createElement("button");
  favoriBtn.className = "favori-btn";
  favoriBtn.textContent = "❤️";

  favoriBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    const ok = addToFavorites(s);

    if (ok) {
      alert("Série ajoutée aux favoris ❤️");
    } else {
      alert("Déjà dans les favoris ❌");
    }
  });

  carte.appendChild(favoriBtn);
  container.appendChild(carte);
  
  // // PAGE DÉTAIL (optionnel)
  // carte.addEventListener("click", () => {
  //   localStorage.setItem("currentMedia", JSON.stringify(s));
  //   location.href = "details.html";
  // });

}