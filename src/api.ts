import { LOCAL_CONFIG } from "./config.local.js";
import type { Movie, Series } from "./types.js";

const API_KEY = LOCAL_CONFIG.API_KEY;
const BASE = "https://api.themoviedb.org/3";

export async function getMovies(): Promise<Movie[]> {
  const res = await fetch(
    `${BASE}/movie/popular?api_key=${API_KEY}&language=fr-FR`
  );
 const data = await res.json();
  return data.results;
}

export async function getSeries(): Promise<Series[]> {
  const res = await fetch(
    `${BASE}/tv/popular?api_key=${API_KEY}&language=fr-FR`
  );
  const data = await res.json();
  return data.results;
}