movieDescription = document.querySelector('.js-movie-details');
moviePlot = document.querySelector('.js-plot');

document.addEventListener('DOMContentLoaded', async function() {
    const urlParams = new URLSearchParams(window.location.search);
    const imdbID = urlParams.get('imdbid');

    if(!imdbID) {
        movieDescription.innerHTML = `<p>Ошибка: не указан ID фильма</p>`;
        return;
    }

    const apiKey = 'ffb74eed';
    const response = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=ffb74eed`);

    if (!response.ok) {
        movieDescription.innerHTML = `<p>Ошибка сервера: ${response.status}</p>`;
    }

    const movieData = await response.json();

    if (movieData.Response === 'False') {
        movieDescription.innerHTML = `<p>Фильм не найден: ${movieData.Error}</p>`; 
    }

    const detailsHTML = `
        <div class='poster-box'>
            <img src='${movieData.Poster}' width='300' height='373'>
        </div>
        <div class='text-details'>
            <p style='font-size:50px; font-weight:700'><strong>${movieData.Title}</strong></p>
            <p style='font-size:30px; margin-top:33px;'>Год: <span> ${movieData.Year}</span></p>
            <p style='font-size:30px; margin-top:20px;'>Рейтинг: <span> ${movieData.Rated}</span></p>
            <p style='font-size:30px; margin-top:20px;'>Дата выхода: : <span> ${movieData.Released}</span></p>
            <p style='font-size:30px; margin-top:19px;'>Продолжительность: <span> ${movieData.Runtime}</span></p>
            <p style='font-size:30px; margin-top:19px;'>Жанр: <span> ${movieData.Genre}</span></p>
            <p style='font-size:30px; margin-top:19px;'>Режиссер: <span> ${movieData.Director}</span></p>
            <p style='font-size:30px; margin-top:19px;'>Сценарий: <span> ${movieData.Writer}</span></p>
            <p style='font-size:30px; margin-top:19px;'>Актеры: <span> ${movieData.Actors}</span></p>
        </div>
    `;

    const plotHTML = `
        <div class='plot-box'>
            <p>${movieData.Plot}</p>
        </div>
    `;

    movieDescription.innerHTML = detailsHTML;
    moviePlot.innerHTML = plotHTML;

});