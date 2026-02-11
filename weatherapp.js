const input = document.querySelector('.search input');
const searchbtn = document.querySelector('.search button');
const result = document.querySelector('.result');
const container = document.querySelector('.container');
const APIkey = '9b0f7619';
const tmdbkey = 'acf85ec7cb50a76166fe8360e3dcfd43';
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';
const slider2 = document.querySelector('.slider');
const genre = document.querySelector('.filter genre');
const filter = document.querySelector('.filter');
filter.style.padding = '20px';
const headerr = document.querySelector('header')
const popularposter = document.querySelector('.popularposter')
const centerrow = document.querySelector('.center-row');
const centerrowslider = document.querySelector('.centerrowslider')


async function moviesearch(event) {
    if (event.type !== 'click' && !(event.key === 'Enter')) return;

    const Moviename = input.value.trim();
    if (Moviename === '') {
        result.innerHTML = `<h3 class="msg fade-in" style="display:flex">Please enter movie name</h3>`;
        return;
    }

    
    const res = await fetch(`https://www.omdbapi.com/?t=${Moviename}&apikey=${APIkey}`);
    const data = await res.json();
     const res2 = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${tmdbkey}`);
    const sliderData = await res2.json();
       const ress = await fetch(`https://www.omdbapi.com/?s=${Moviename}&apikey=${APIkey}`);
    const filterdata = await ress.json();
    const popular = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${tmdbkey}`);
    const populardata = await popular.json();

    if (data.Response !== "True") {
        result.innerHTML = `<h3 class="msg1 fade-in" style="display:block">Movie not found</h3>`;
        return;
    }
    
    result.innerHTML = `
        <div class="info fade-in" style="display:flex">
            <img src="${data.Poster}" class="main-poster">
            <h3>${data.Title}</h3>
        </div>
        <div class="otherinfos fade-in" style="display:flex">
            <div class="year"><h3>Year</h3><p>${data.Year}</p></div>
            <div class="actors"><h3>Actors</h3><p>${data.Actors}</p></div>
            <div class="genre"><h3>Genre</h3><p>${data.Genre}</p></div>
        </div>
        <div class="desc fade-in" style="display:flex">
         <h3>Description</h3>
         <p>${data.Plot}</p>
        </div>
    `;
    container.style.maxWidth = '100%';
    container.style.maxHeight= '900px';
    filter.style.display = 'grid';
    slider2.style.display = 'block';
    popularposter.style.display = 'flex';
    let trendingTitle = centerrowslider.querySelector('.trending-title');
    if (!trendingTitle) {
        trendingTitle = document.createElement('div');
        trendingTitle.className = 'trending-title';
        trendingTitle.innerHTML = `<h1>TRENDING</h1>`;
        centerrowslider.prepend(trendingTitle); // This goes in Row 1
    }
    let popularTitle = centerrow.querySelector('.popular-title');
    if (!popularTitle) {
        popularTitle = document.createElement('div');
        popularTitle.className = 'popular-title';
        popularTitle.innerHTML = `<h1>POPULAR</h1>`;
        centerrow.prepend(popularTitle); // This goes in Row 1 of center-row
    }

    slider2.innerHTML = '<div class="slider-track" style="display: flex;"></div>'; 
    const track = slider2.querySelector('.slider-track');

 
filter.innerHTML = '';
    const selectContainer = document.createElement('div');
    selectContainer.className = 'filter-controls';
   if (sliderData.results) {
        sliderData.results.forEach((item) => {
            if (item.poster_path) {
                const fullImgUrl = IMG_PATH + item.poster_path;
                const posterDiv = document.createElement('div');
                posterDiv.className = 'poster fade-in'; 
                posterDiv.innerHTML = `<img src="${fullImgUrl}" alt="${item.title}">`; 
                track.appendChild(posterDiv); 
                const tmdbid = item.id; 
                const sliderimg = posterDiv.querySelector('img');
sliderimg.addEventListener('click', () => {
    popularclick(tmdbid); 
});
            }
        });
    }
    
    popularposter.innerHTML = '';
    const posterContainer = document.createElement('div');
posterContainer.className = 'popular-scroll-container';
popularposter.appendChild(posterContainer);
    if (populardata.results) {
        populardata.results.slice(0).forEach((item) => {
            if (item.poster_path) {
                const fullImgUrl = IMG_PATH + item.poster_path;
                const popularDiv = document.createElement('div');
                popularDiv.className = 'poster fade-in'; 
                popularDiv.innerHTML = `<img src="${fullImgUrl}" alt="${item.title}">`; 
                posterContainer.appendChild(popularDiv);
                const tmdbid = item.id; 
                const popularimg = popularDiv.querySelector('img');
popularimg.addEventListener('click', () => {
    popularclick(tmdbid); 
});
            }
        });

    }
   
    if (filterdata.Search) {
        filterdata.Search.slice(1).forEach((movie) => {
            const movieId = movie.imdbID;
            if (movie.Poster !== "N/A") {
                const gridImg = document.createElement('img');
                gridImg.src = movie.Poster;
                gridImg.classList.add('fade-in');
                gridImg.addEventListener('click', () => {
                    sliderclick(movieId); 
                });
                filter.appendChild(gridImg);
                filter.style.maxHeight = 'none';

            }
        });
    } else {
        filter.innerHTML += `<p class="msg1">No related movies found for the grid.</p>`;
        
    }
}
async function sliderclick(movieId) {

    
    const res = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${APIkey}`);
    const data = await res.json();

    if (data.Response !== "True") {
        result.innerHTML = `<h3 class="msg1 fade-in" style="display:flex">Movie not found</h3>`;
        container.style.height = '150px';
        return;
    }
    result.innerHTML = `
        <div class="info fade-in" style="display:flex">
            <img src="${data.Poster}" class="main-poster">
            <h3>${data.Title}</h3>
        </div>
        <div class="otherinfos fade-in" style="display:flex">
            <div class="year"><h3>Year</h3><p>${data.Year}</p></div>
            <div class="actors"><h3>Actors</h3><p>${data.Actors}</p></div>
            <div class="genre"><h3>Genre</h3><p>${data.Genre}</p></div>
        </div>
        <div class="desc fade-in" style="display:flex">
         <h3>Description</h3>
         <p>${data.Plot}</p>
        </div>
    `;
    input.value = data.Title;
    
}
async function popularclick(tmdbid) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${tmdbid}?api_key=${tmdbkey}`);
    const data = await res.json();

    if (!data) {
        result.innerHTML = `<h3 class="msg1 fade-in" style="display:flex">Movie not found</h3>`;
        container.style.height = '150px';
        return;
    }

    const fullImgUrl = IMG_PATH + data.poster_path;

    result.innerHTML = `
        <div class="info fade-in" style="display:flex">
            <img src="${fullImgUrl}" class="main-poster">
            <h3>${data.title}</h3>
        </div>
        <div class="otherinfos fade-in" style="display:flex">
            <div class="year"><h3>Year</h3><p>${data.release_date?.split('-')[0] || 'N/A'}</p></div>
            <div class="actors"><h3>Actors</h3><p>N/A</p></div>
            <div class="genre"><h3>Genre</h3><p>${data.genres?.map(g => g.name).join(', ') || 'N/A'}</p></div>
        </div>
        <div class="desc fade-in" style="display:flex">
            <h3>Description</h3>
            <p>${data.overview || 'N/A'}</p>
        </div>
    `;
    input.value = data.title;
}




searchbtn.addEventListener('click', moviesearch);
input.addEventListener('keydown', moviesearch);
