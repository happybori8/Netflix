const API_KEY = '5c41c07f72703eb69636412756f23f6f';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const moviesEl = document.getElementById('movies');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');

async function fetchNowPlaying() {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1&region=KR`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.results || [];
  } catch (err) {
    throw err;
  }
}

function renderMovies(movies) {
  loadingEl.hidden = true;

  if (!movies.length) {
    errorEl.textContent = '표시할 영화가 없습니다.';
    errorEl.hidden = false;
    return;
  }

  moviesEl.innerHTML = movies
    .map((m) => {
      const poster = m.poster_path
        ? `${IMG_URL}${m.poster_path}`
        : 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" fill="%23222"/>';
      const star = m.vote_average ? `⭐ ${m.vote_average.toFixed(1)}` : '';
      return `
        <div class="movie-card">
          <img src="${poster}" alt="${m.title}" loading="lazy">
          <div class="info">
            <div class="title">${m.title}</div>
            ${star ? `<div class="rating">${star}</div>` : ''}
          </div>
        </div>`;
    })
    .join('');
}

function showError(msg) {
  loadingEl.hidden = true;
  errorEl.textContent = msg;
  errorEl.hidden = false;
}

fetchNowPlaying()
  .then(renderMovies)
  .catch(() => showError('영화 정보를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.'));
