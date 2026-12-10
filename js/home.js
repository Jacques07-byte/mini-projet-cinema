
import { searchMovies } from "./api.js";

const moviesContainer = document.getElementById("movies-container");
const loadMoreButton = document.getElementById("load-more");

let currentPage = 1;
let totalResults = 0;


async function loadMovies() {
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Chargement...";

    const result = await searchMovies("Avengers", currentPage);

    if (result.error) {
        moviesContainer.textContent = result.error;
        loadMoreButton.hidden = true;
        return;
    }

    totalResults = result.totalResults;

   result.movies
    .filter(movie => movie.Poster && movie.Poster !== "N/A")
    .forEach(movie => {
        const card = document.createElement("article");
        card.className = "movie-card";

      
const poster = document.createElement("img");

const defaultPoster = "https://placehold.co/300x450/252525/FFFFFF?text=Affiche+indisponible";

poster.alt = `Affiche du film ${movie.Title}`;

if (movie.Poster && movie.Poster !== "N/A") {
    poster.src = movie.Poster;
} else {
    poster.src = defaultPoster;
}


poster.onerror = function () {
    card.remove();
};


        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const link = document.createElement("a");
        link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
        link.textContent = "En savoir plus";

        card.append(poster, title, link);
        moviesContainer.appendChild(card);
    });

    loadMoreButton.hidden =
        currentPage * 10 >= totalResults;

    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Charger plus de films";
}

loadMoreButton.addEventListener("click", () => {
    currentPage++;
    loadMovies();
});

loadMovies();
