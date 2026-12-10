
const API_KEY = "5060fa2a";

const API_URL = "https://www.omdbapi.com/";

const TMDB_API_KEY = "39403be00e83bdc8c5e8eeed0f12d15a";
const TMDB_URL = "https://api.themoviedb.org/3";

export async function searchMovies(title, page = 1) {
    const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(title)}&type=movie&page=${page}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            return {
                movies: [],
                totalResults: 0,
                error: data.Error
            };
        }

        return {
            movies: data.Search,
            totalResults: Number(data.totalResults),
            error: null
        };

    } catch (error) {
        console.error("Erreur API :", error);
        return {
            movies: [],
            totalResults: 0,
            error: "Impossible de contacter le serveur."
        };
    }
}

export async function getMovieDetails(imdbID) {
    const url = `${API_URL}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            throw new Error(data.Error);
        }

        return data;

    } catch (error) {
        console.error("Erreur détails du film :", error);
        throw error;
    }
}

export async function getDvdReleaseDate(imdbID) {
    try {
     
        const findUrl = `${TMDB_URL}/find/${imdbID}?api_key=${TMDB_API_KEY}&external_source=imdb_id`;

        const findResponse = await fetch(findUrl);
        const findData = await findResponse.json();

        if (!findData.movie_results?.length) {
            return null;
        }

        const tmdbID = findData.movie_results[0].id;

        
        const datesUrl = `${TMDB_URL}/movie/${tmdbID}/release_dates?api_key=${TMDB_API_KEY}`;

        const datesResponse = await fetch(datesUrl);
        const datesData = await datesResponse.json();

       

const usa = datesData.results?.find(
    country => country.iso_3166_1 === "US"
);

if (!usa) {
    return null;
}

const dvdRelease = usa.release_dates.find(
    release => release.type === 5 && release.release_date
);

return dvdRelease ? dvdRelease.release_date : null;

    } catch (error) {
        console.error("Erreur récupération date DVD :", error);
        return null;
    }
}