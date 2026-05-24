import type { Movie, Series } from "./types.js";

type MediaItem = Movie | Series;

// FAVORIS

function getFavoris(): MediaItem[] {
  return JSON.parse(localStorage.getItem("favoris") || "[]") as MediaItem[];
}

function estDansFavoris(id: number): boolean {
  return getFavoris().some((item) => item.id === id);
}

function ajouterAuxFavoris(media: MediaItem): void {
  const favoris = getFavoris();
  if (!favoris.some((item) => item.id === media.id)) {
    favoris.push(media);
    localStorage.setItem("favoris", JSON.stringify(favoris));
  }
}

function retirerDesFavoris(id: number): void {
  const favoris = getFavoris().filter((item) => item.id !== id);
  localStorage.setItem("favoris", JSON.stringify(favoris));
}

// ---- AFFICHAGE DES DETAILS ----

function afficherDetails(): void {
  const media = JSON.parse(localStorage.getItem("currentMedia") || "null") as MediaItem | null;
  if (!media) return;

  // On extrait titre et date une seule fois
  const titre = "title" in media ? media.title : media.name;
  const date = "release_date" in media ? media.release_date : media.first_air_date;

  // ---- Affiche (poster) ----
  const poster = document.querySelector(".details-poster");
  if (poster) {
    if (media.poster_path) {
      poster.classList.remove("details-poster--empty");

      const img = document.createElement("img");
      img.className = "details-poster__image";
      img.src = `https://image.tmdb.org/t/p/w500${media.poster_path}`;
      img.alt = `Affiche de ${titre}`;
      poster.appendChild(img);
    } else {
      // Afficher un texte si l'image n'est pas disponible
      poster.classList.add("details-poster--empty");
      const texte = document.createElement("p");
      texte.className = "details-poster__empty";
      texte.textContent = "Affiche indisponible";
      poster.appendChild(texte);
    }
  }

  // ---- Contenu ----
  const contenu = document.querySelector(".details-page > section > div:nth-child(2)");
  if (!contenu) return;

  // Vider le contenu existant
  contenu.innerHTML = "";

  // Kicker avec le titre du média
  const kicker = document.createElement("p");
  kicker.className = "details-kicker page-kicker";
  kicker.textContent = "title" in media ? media.title : media.name;
  contenu.appendChild(kicker);

  // Titre
  const titreEl = document.createElement("h2");
  titreEl.textContent = titre;
  contenu.appendChild(titreEl);

  // Synopsis
  const synopsis = document.createElement("p");
  synopsis.textContent = media.overview || "Aucune description disponible.";
  contenu.appendChild(synopsis);

  // Métadonnées (date + note)
  const meta = document.createElement("div");
  meta.className = "details-meta";

  const sortie = document.createElement("span");
  sortie.textContent = `Sortie : ${date || "Inconnue"}`;
  meta.appendChild(sortie);

  const note = document.createElement("span");
  note.textContent = `Note : ${media.vote_average.toFixed(1)}/10`;
  meta.appendChild(note);

  contenu.appendChild(meta);

  // ---- Bouton favoris ----
  const btn = document.createElement("button");
  btn.id = "btnFavori";
  btn.className = "btn-favori";
  btn.textContent = estDansFavoris(media.id) ? "✓ Déjà en favoris" : "+ Ajouter aux favoris";

  btn.addEventListener("click", () => {
    if (estDansFavoris(media.id)) {
      retirerDesFavoris(media.id);
      btn.textContent = "+ Ajouter aux favoris";
    } else {
      ajouterAuxFavoris(media);
      btn.textContent = "✓ Déjà en favoris";
    }
  });

  contenu.appendChild(btn);
}

afficherDetails();