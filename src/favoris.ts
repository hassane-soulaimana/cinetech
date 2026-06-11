import type { Movie, Series } from "./types";

type Media = Movie | Series;

export function addToFavorites(media: Media): boolean {
  const favorites: Media[] = JSON.parse(
    localStorage.getItem("favorites") || "[]"
  );

  const alreadyExists = favorites.some(
    fav => fav.id === media.id
  );

  if (alreadyExists) {
    alert("Déjà dans les favoris ❌");
    return false;
  }

  favorites.push(media);

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );

  alert("Ajouté aux favoris ❤️");

  return true;
}