import { getMovies, getSeries } from './api'

const movies = await getMovies()
const series = await getSeries()

const q = (new URLSearchParams(window.location.search).get('q') || '')
  .toLowerCase()
const container = document.getElementById('searchResults')

if (container) {
  const results = [
    ...movies.filter(movie =>
      movie.title.toLowerCase().includes(q)
    ),
    ...series.filter(series =>
      series.name.toLowerCase().includes(q)
    )
  ]

  container.innerHTML = results
    .map(result => {
      const title = 'title' in result
        ? result.title
        : result.name

      const poster = result.poster_path
        ? `https://image.tmdb.org/t/p/w500${result.poster_path}`
        : '/placeholder.jpg'

      const rating = result.vote_average
        ? result.vote_average.toFixed(1)
        : 'N/A'

      return `
        <article class="movie-card">
          <img
            class="movie-poster"
            src="${poster}"
            alt="${title}"
          >

          <h3 class="movie-title">
            ${title}
          </h3>

          <div class="movie-rating">
            ⭐ ${rating}
          </div>
        </article>
      `
    })
    .join('')
}