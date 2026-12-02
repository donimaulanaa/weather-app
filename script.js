const container = document.querySelector('.container');
const search = document.querySelector('.search button');
const weather = document.querySelector('.weather');
const details = document.querySelector('.details');
const error404 = document.querySelector('.not-found');

search.addEventListener("click", () => {

    const APIKey = '967bdb464c9f867159faee211ebcd9e9';
    const city = document.querySelector('.search input').value;

    if (city == '')
        return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`).then(response => response.json()).then(json => {

        if ( json.cod == '404' ){
            container.style.height = '540px';
            weather.classList.remove('active');
            details.classList.remove('active');
            error404.classList.add('active');
            return;
        }

        container.style.height = '540px';
        weather.classList.add('active');
        details.classList.add('active');
        error404.classList.remove('active');

        const image = document.querySelector('.weather img');
        const temperature = document.querySelector('.weather .temperature');
        const description = document.querySelector('.weather .description');
        const humidity = document.querySelector('.humidity p');
        const wind = document.querySelector('.wind p');

        switch (json.weather[0].main) {
            case 'Clear':
                image.src = 'assets/clear.png';
                break;

            case 'Rain':
                image.src = 'assets/rain.png';
                break;

            case 'Snow':
                image.src = 'assets/snow.png';
                break;

            case 'Clouds':
                image.src = 'assets/clouds.png';
                break;
            
            case 'Mist':
                image.src = 'assets/mist.png';
                break;

            case 'Haze':
                image.src = 'assets/haze.png';
                break;  

            default:
                image.src = 'assets/clouds.png';
        };

        temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
        description.innerHTML = `${json.weather[0].description}`;
        humidity.innerHTML = `${json.main.humidity}%`;
        wind.innerHTML = `${parseInt(json.wind.speed)}Km/h`;
    });
});