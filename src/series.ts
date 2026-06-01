import { getSeries } from "./api.js";

const container = document.getElementById("seriesContainer")!;
const series = await getSeries();

for (const s of series) {
  const carte = document.createElement("article");
  carte.className = "movie-card";
  carte.style.cursor = "pointer";

  const img = document.createElement("img");
  img.className = "movie-poster";
  img.src = `https://image.tmdb.org/t/p/w500${s.poster_path}`;
  img.alt = s.name;
  carte.appendChild(img);

  const titre = document.createElement("h2");
  titre.className = "movie-title";
  titre.textContent = s.name;
  carte.appendChild(titre);

  const note = document.createElement("p");
  note.className = "movie-rating";
  note.textContent = `Note : ${s.vote_average.toFixed(1)}/10`;
  carte.appendChild(note);

  // carte.addEventListener("click", () => {
  //   localStorage.setItem("currentMedia", JSON.stringify(s));
  //   location.href = "details.html";
  // });

  container.appendChild(carte);
}