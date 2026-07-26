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
const weatherIcon = document.getElementById('weatherIcon');
const forecastContainer = document.getElementById('forecastContainer');
const statusText = document.getElementById('statusText');
const aboutToggleBtn = document.getElementById('aboutToggleBtn');
const aboutSection = document.getElementById('aboutSection');

function updateBackground(weatherMain) {
    document.body.className = '';
    const condition = weatherMain.toLowerCase();

    if (condition.includes('clear')) document.body.classList.add('bg-clear');
    else if (condition.includes('cloud')) document.body.classList.add('bg-clouds');
    else if (condition.includes('rain') || condition.includes('drizzle')) document.body.classList.add('bg-rain');
    else if (condition.includes('thunderstorm')) document.body.classList.add('bg-thunderstorm');
    else if (condition.includes('snow')) document.body.classList.add('bg-snow');
    else if (condition.includes('mist') || condition.includes('haze') || condition.includes('fog')) document.body.classList.add('bg-mist');
}

async function fetchWeatherAndForecast(weatherUrl, forecastUrl) {
    statusText.style.color = '#38bdf8';
    statusText.textContent = 'Loading weather data...';
    weatherDetails.style.display = 'none';

    try {
        const [weatherRes, forecastRes] = await Promise.all([
            fetch(weatherUrl),
            fetch(forecastUrl)
        ]);

        const data = await weatherRes.json();
        const forecastData = await forecastRes.json();

        if (weatherRes.status !== 200) {
            statusText.style.color = '#f87171';
            statusText.textContent = `❌ ${data.message || 'City not found!'}`;
            return;
        }

        // Live Weather Data Fill
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = Math.round(data.main.temp);
        description.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
        
        // Animated Weather Icon
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        updateBackground(data.weather[0].main);

        // Render 5-Day Forecast
        if (forecastData.list) {
            renderForecast(forecastData.list);
        }

        statusText.textContent = '';
        weatherDetails.style.display = 'block';

    } catch (error) {
        console.error(error);
        statusText.style.color = '#f87171';
        statusText.textContent = '❌ Connection Error!';
    }
}

function renderForecast(list) {
    forecastContainer.innerHTML = '';
    
    const dailyData = list.filter(item => item.dt_txt.includes('12:00:00'));

    dailyData.slice(0, 5).forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const temp = Math.round(item.main.temp);
        const icon = item.weather[0].icon;

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="day">${dayName}</div>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="icon">
            <div class="temp">${temp}°C</div>
        `;
        forecastContainer.appendChild(card);
    });
}

// Search Event
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        fetchWeatherAndForecast(weatherUrl, forecastUrl);
    }
});

// Geolocation Event
locationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        statusText.style.color = '#38bdf8';
        statusText.textContent = 'Detecting location...';
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lon = pos.coords.longitude;
                const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
                const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
                fetchWeatherAndForecast(weatherUrl, forecastUrl);
            },
            () => {
                statusText.style.color = '#f87171';
                statusText.textContent = '❌ Location permission denied.';
            }
        );
    } else {
        statusText.style.color = '#f87171';
        statusText.textContent = '❌ Geolocation not supported by browser.';
    }
});

// Enter key shortcut
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

// Toggle About Section
aboutToggleBtn.addEventListener('click', () => {
    aboutSection.style.display = (aboutSection.style.display === 'none' || aboutSection.style.display === '') ? 'block' : 'none';
});