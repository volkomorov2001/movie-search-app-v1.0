const text = document.querySelector('#searchInput');
const searchBtn = document.querySelector('.js-btn');
const resultSearchMovie = document.querySelector('#results');
const movieDescriptionPage = document.querySelector('.movie-box');

function showMovies(movies) {
        let html = '';
        movies.forEach(movie => {
            html += `
            <a class='description-link' href='description.html?imdbid=${movie.imdbID}'>
                <div class='movie-box'>
                    <div class='poster-block'>
                        <img src='${movie.Poster}' width='200' height='150'>
                    </div>

                    <div class='info-block'>
                        <p style='font-size:40px; font-weight:700'><strong>${movie.Title}</strong></p>
                        <p style='color:#0094FF; font-size:25px; margin-top:7px;'>${movie.Year}</p>
                        <p style='font-size:30px; margin-top:18px;'>${movie.Type}</p>
                    </div>
                </div>
            </a>
                    `;
        });
        resultSearchMovie.innerHTML = html;
    };

function loadSavedMovies() {
    const saved = localStorage.getItem('savedMovies');
    if (saved) {
        const movies = JSON.parse(saved);
        showMovies(movies);
    } else {
        resultSearchMovie.innerHTML = '<p>Начните поиск фильмов!</p>';
    }
}

loadSavedMovies();

searchBtn.addEventListener('click', async function () {
    const searchValue = text.value.trim();

    if (!searchValue) {
        alert('Введите название фильма!');
        return;
    }

    fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(searchValue)}&apikey=ffb74eed`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP-ошибка: ${response.status}`);
            }
            return response.json();
        })

        .then(res => {
            if (res.Response === 'False') {
                resultSearchMovie.innerHTML = `<p class='films-search-error'>Фильмы не найдены</p>`;
            }

            localStorage.setItem('savedMovies', JSON.stringify(res.Search));
            showMovies(res.Search);

        });
    });













// < img src = '${movie.Poster} width='100' height='150'>
//     < p > <strong>${movie.Title}</strong></p >
//                 <p>${movie.Year}</p>
//                 <p>${movie.Type}</p>