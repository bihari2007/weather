// OpenWeatherMap API Key
const API_KEY = '08c7f80abb48faddd735b555186bb43c';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const weatherDetails = document.getElementById('weatherDetails');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const statusText = document.getElementById('statusText');
const aboutToggleBtn = document.getElementById('aboutToggleBtn');
const aboutSection = document.getElementById('aboutSection');

async function fetchOpenWeatherData(url) {
    statusText.style.color = '#38bdf8';
    statusText.textContent = 'Weather load ho raha hai...';
    weatherDetails.style.display = 'none';

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (response.status === 401) {
            statusText.style.color = '#f87171';
            statusText.textContent = '❌ Invalid API Key! Key activate hone mein time lag sakta hai.';
            return;
        }

        if (response.status === 404) {
            statusText.style.color = '#f87171';
            statusText.textContent = '❌ City nahi mili! Sahi spelling check karein.';
            return;
        }

        if (!response.ok) {
            statusText.style.color = '#f87171';
            statusText.textContent = `❌ Error: ${data.message}`;
            return;
        }

        // Update UI Data
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = Math.round(data.main.temp);
        description.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

        statusText.textContent = '';
        weatherDetails.style.display = 'block';

    } catch (error) {
        console.error(error);
        statusText.style.color = '#f87171';
        statusText.textContent = '❌ Network Error! Internet connection check karein.';
    }
}

// Search Button Event
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        fetchOpenWeatherData(url);
    }
});

// GPS Auto Location Event
locationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        statusText.style.color = '#38bdf8';
        statusText.textContent = 'Location detect ho rahi hai...';
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lon = pos.coords.longitude;
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
                fetchOpenWeatherData(url);
            },
            () => {
                statusText.style.color = '#f87171';
                statusText.textContent = '❌ Location access denied.';
            }
        );
    } else {
        statusText.style.color = '#f87171';
        statusText.textContent = '❌ Browser geolocation support nahi karta.';
    }
});

// Enter key shortcut
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

// Toggle About Section
aboutToggleBtn.addEventListener('click', () => {
    if (aboutSection.style.display === 'none' || aboutSection.style.display === '') {
        aboutSection.style.display = 'block';
    } else {
        aboutSection.style.display = 'none';
    }
});