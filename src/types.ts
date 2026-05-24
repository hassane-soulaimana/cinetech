export interface Movie {
	id: number
	title: string
	overview: string | null
	poster_path: string | null
	release_date: string | null
	vote_average: number
}

export interface Series {
	id: number
	name: string
	overview: string | null
	poster_path: string | null
	first_air_date: string | null
	vote_average: number
}