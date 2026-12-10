
import { getMovieDetails, getDvdReleaseDate } from "./api.js";

const detailsContainer = document.getElementById("movie-details");


const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");


function formatDate(date) {
    if (!date || date === "N/A") {
        return "Non disponible";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return date;
    }

    return parsedDate.toLocaleDateString("fr-FR");
}


async function displayMovie() {

    if (!movieId) {
        detailsContainer.textContent =
            "Aucun film sélectionné.";
        return;
    }

    try {
        const movie = await getMovieDetails(movieId);

        detailsContainer.innerHTML = "";

        const content = document.createElement("div");
        content.className = "movie-details-content";

        const poster = document.createElement("img");

        poster.src = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450/252525/FFFFFF?text=Affiche+indisponible";

        poster.alt = `Affiche de ${movie.Title}`;

        poster.onerror = () => {
            poster.onerror = null;
            poster.src = "https://placehold.co/300x450/252525/FFFFFF?text=Affiche+indisponible";
        };

    
        const info = document.createElement("div");
        info.className = "movie-info";

        const title = document.createElement("h2");
        title.textContent = movie.Title;

        const plot = document.createElement("p");
        plot.textContent = movie.Plot;

        const genre = document.createElement("p");
        genre.textContent = `Genre : ${movie.Genre}`;

        const actors = document.createElement("p");
        actors.textContent = `Acteurs : ${movie.Actors}`;

        // Date DVD : OMDb en priorité, puis TMDB si absente
        const dvd = document.createElement("p");

        let dvdDate = movie.DVD;

        if (!dvdDate || dvdDate === "N/A") {
            dvdDate = await getDvdReleaseDate(movieId);
        }

        dvd.textContent = `Sortie DVD : ${formatDate(dvdDate)}`;

        const ratings = document.createElement("p");
        ratings.textContent = "Notes : " +
            (movie.Ratings?.length
                ? movie.Ratings.map(rating =>
                    `${rating.Source} : ${rating.Value}`
                  ).join(" | ")
                : "Non disponibles");

        info.append(
            title,
            plot,
            genre,
            actors,
            dvd,
            ratings
        );

        content.append(poster, info);
        detailsContainer.appendChild(content);

        document.title = `${movie.Title} - CinéVillage`;

    } catch (error) {
        detailsContainer.textContent =
            "Impossible de charger les informations du film.";
        console.error(error);
    }
}

displayMovie();
