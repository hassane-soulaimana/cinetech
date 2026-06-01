import { getMovies } from "./api.js";

const container = document.getElementById("moviesContainer")!;
const movies = await getMovies();

for (const m of movies) {
  const carte = document.createElement("article");
  carte.className = "movie-card";
  carte.style.cursor = "pointer";

  const img = document.createElement("img");
  img.className = "movie-poster";
  img.src = `https://image.tmdb.org/t/p/w500${m.poster_path}`;
  img.alt = m.title;
  carte.appendChild(img);

  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = m.title;
  carte.appendChild(titre);

  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `Note : ${m.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  // carte.addEventListener("click", () => {
  //   localStorage.setItem("currentMedia", JSON.stringify(m));
  //   location.href = "details.html";
  // });

  container.appendChild(carte);
}