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

// Function to update background dynamically based on weather condition
function updateBackground(weatherMain) {
    document.body.className = ''; // Remove previous weather class

    const condition = weatherMain.toLowerCase();

    if (condition.includes('clear')) {
        document.body.classList.add('bg-clear');
    } else if (condition.includes('cloud')) {
        document.body.classList.add('bg-clouds');
    } else if (condition.includes('rain') || condition.includes('drizzle')) {
        document.body.classList.add('bg-rain');
    } else if (condition.includes('thunderstorm')) {
        document.body.classList.add('bg-thunderstorm');
    } else if (condition.includes('snow')) {
        document.body.classList.add('bg-snow');
    } else if (condition.includes('mist') || condition.includes('haze') || condition.includes('fog') || condition.includes('smoke')) {
        document.body.classList.add('bg-mist');
    }
}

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

        // Display Data Update
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = Math.round(data.main.temp);
        description.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

        // Update background based on current weather
        updateBackground(data.weather[0].main);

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
        statusText.textContent = '❌ Geolocation support nahi hai.';
    }
});

// Enter key shortcut
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

// About Section Toggle
aboutToggleBtn.addEventListener('click', () => {
    if (aboutSection.style.display === 'none' || aboutSection.style.display === '') {
        aboutSection.style.display = 'block';
    } else {
        aboutSection.style.display = 'none';
    }
});