
import { searchMovies } from "./api.js";

const searchInput = document.getElementById("search-input");
const resultsContainer = document.getElementById("search-results");
const loadMoreButton = document.getElementById("load-more");

let currentPage = 1;
let currentSearch = "";
let totalResults = 0;
let searchTimer;
let requestNumber = 0;


async function displayMovies(title, page = 1) {

    const requestId = ++requestNumber;

    if (page === 1) {
        resultsContainer.innerHTML = "";
        resultsContainer.textContent = "Recherche en cours...";
        loadMoreButton.hidden = true;
    }

    loadMoreButton.disabled = true;

    const result = await searchMovies(title, page);


    if (requestId !== requestNumber) return;

    if (page === 1) {
        resultsContainer.innerHTML = "";
    }

    if (result.error) {
        resultsContainer.textContent = result.error;
        return;
    }

    totalResults = result.totalResults;

    if (result.movies.length === 0 && page === 1) {
        resultsContainer.textContent = "Aucun film trouvé.";
        return;
    }

    result.movies.forEach(movie => {

        const card = document.createElement("article");
        card.className = "movie-card";

        const poster = document.createElement("img");

        poster.alt = `Affiche du film ${movie.Title}`;

        if (movie.Poster && movie.Poster !== "N/A") {
            poster.src = movie.Poster;
        } else {
            poster.src = "https://placehold.co/300x450/252525/FFFFFF?text=Affiche+indisponible";
        }

        
        poster.onerror = () => {
            card.remove();
        };

        const titleElement = document.createElement("h3");
        titleElement.textContent = movie.Title;

        const link = document.createElement("a");
        link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
        link.textContent = "En savoir plus";

        card.append(poster, titleElement, link);

        resultsContainer.appendChild(card);
    });

    currentPage = page;

    loadMoreButton.hidden =
        currentPage * 10 >= totalResults;

    loadMoreButton.disabled = false;
}


searchInput.addEventListener("input", () => {

    clearTimeout(searchTimer);

    const title = searchInput.value.trim();

    currentSearch = title;
    currentPage = 1;


    requestNumber++;

    if (title.length < 2) {
        resultsContainer.textContent =
            "Tape au moins 2 lettres pour rechercher un film.";

        loadMoreButton.hidden = true;
        return;
    }

    searchTimer = setTimeout(() => {
        displayMovies(title, 1);
    }, 500);

});


loadMoreButton.addEventListener("click", () => {

    if (currentSearch) {
        displayMovies(currentSearch, currentPage + 1);
    }

});
