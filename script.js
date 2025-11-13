// Weather icons mapping
const weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Smoke': '🌫️',
    'Haze': '🌫️',
    'Dust': '🌫️',
    'Fog': '🌫️',
    'Sand': '🌫️',
    'Ash': '🌫️',
    'Squall': '💨',
    'Tornado': '🌪️'
};

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherDisplay = document.getElementById('weatherDisplay');

// API configuration (using Open-Meteo API which doesn't require API key)
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherByCity(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherByCity(city);
        }
    }
});

locationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        showLoading();
        navigator.geolocation.getCurrentPosition(
            (position) => {
                getWeatherByCoords(position.coords.latitude, position.coords.longitude);
            },
            (err) => {
                showError('Unable to get your location. Please enter a city name.');
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
});

// Get weather by city name
async function getWeatherByCity(city) {
    try {
        showLoading();
        
        // First, get coordinates from city name
        const geoResponse = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        const geoData = await geoResponse.json();
        
        if (!geoData.results || geoData.results.length === 0) {
            showError('City not found. Please try another city.');
            return;
        }
        
        const location = geoData.results[0];
        await getWeatherByCoords(location.latitude, location.longitude, location.name, location.country);
        
    } catch (err) {
        showError('Failed to fetch weather data. Please try again.');
        console.error(err);
    }
}

// Get weather by coordinates
async function getWeatherByCoords(lat, lon, cityName = null, country = null) {
    try {
        if (!cityName) {
            showLoading();
        }
        
        // Fetch weather data
        const weatherResponse = await fetch(
            `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,pressure_msl&timezone=auto`
        );
        const weatherData = await weatherResponse.json();
        
        // If we don't have city name, do reverse geocoding
        if (!cityName) {
            const geoResponse = await fetch(`${GEOCODING_API}?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`);
            const geoData = await geoResponse.json();
            if (geoData.results && geoData.results.length > 0) {
                cityName = geoData.results[0].name;
                country = geoData.results[0].country;
            } else {
                cityName = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
            }
        }
        
        displayWeather(weatherData, cityName, country);
        
    } catch (err) {
        showError('Failed to fetch weather data. Please try again.');
        console.error(err);
    }
}

// Display weather data
function displayWeather(data, city, country) {
    hideLoading();
    hideError();
    
    const current = data.current;
    
    // Get weather condition from weather code
    const weatherCondition = getWeatherCondition(current.weather_code);
    
    // Update DOM
    document.getElementById('cityName').textContent = country ? `${city}, ${country}` : city;
    document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    document.getElementById('temp').textContent = Math.round(current.temperature_2m);
    document.getElementById('weatherIcon').textContent = weatherIcons[weatherCondition] || '🌡️';
    document.getElementById('description').textContent = weatherCondition;
    
    document.getElementById('feelsLike').textContent = `${Math.round(current.apparent_temperature)}°C`;
    document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${current.wind_speed_10m} km/h`;
    document.getElementById('pressure').textContent = `${Math.round(current.pressure_msl)} hPa`;
    
    weatherDisplay.classList.remove('hidden');
}

// Convert WMO weather code to condition
function getWeatherCondition(code) {
    if (code === 0) return 'Clear';
    if (code <= 3) return 'Clouds';
    if (code <= 49) return 'Fog';
    if (code <= 59) return 'Drizzle';
    if (code <= 69) return 'Rain';
    if (code <= 79) return 'Snow';
    if (code <= 84) return 'Rain';
    if (code <= 94) return 'Snow';
    if (code <= 99) return 'Thunderstorm';
    return 'Clear';
}

// UI helper functions
function showLoading() {
    loading.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    error.classList.add('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    hideLoading();
    error.textContent = message;
    error.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

// Load default city on page load
window.addEventListener('load', () => {
    getWeatherByCity('London');
});
