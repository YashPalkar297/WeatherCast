const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city");

const cityName = document.getElementById("city-name");
const weatherCondition = document.getElementById("weather-condition");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weather-icon");

const statusMessage = document.getElementById("status");
const forecastContainer = document.getElementById("forecast-container");

const searchButton = weatherForm.querySelector("button");

async function findCity(city) {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to find city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    return data.results[0];
}

async function getWeather(latitude, longitude) {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=5&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();

    return data;
}

function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky";

    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";

    if ([45, 48].includes(code)) return "Foggy";

    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";

    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";

    if ([71, 73, 75, 77].includes(code)) return "Snowy";

    if ([80, 81, 82].includes(code)) return "Rain Showers";

    if ([85, 86].includes(code)) return "Snow Showers";

    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown Weather";
}


function getWeatherIcon(code) {

    if (code === 0) return "☀️";

    if ([1, 2].includes(code)) return "🌤️";

    if (code === 3) return "☁️";

    if ([45, 48].includes(code)) return "🌫️";

    if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";

    if ([61, 63, 65, 66, 67].includes(code)) return "🌧️";

    if ([71, 73, 75, 77].includes(code)) return "❄️";

    if ([80, 81, 82].includes(code)) return "🌧️";

    if ([85, 86].includes(code)) return "🌨️";

    if ([95, 96, 99].includes(code)) return "⛈️";

    return "🌡️";
}

function displayForecast(weather) {

    forecastContainer.textContent = "";

    const daily = weather.daily;

    for (let i = 0; i < 5; i++) {

        const card = document.createElement("div");
        card.classList.add("forecast-card");

        const date = new Date(daily.time[i] + "T12:00:00");

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const dayElement = document.createElement("h3");
        dayElement.textContent = day;

        const icon = document.createElement("p");
        icon.textContent = getWeatherIcon(daily.weather_code[i]);

        const condition = document.createElement("p");
        condition.textContent =
            getWeatherDescription(daily.weather_code[i]);

        const maxTemp = document.createElement("p");
        maxTemp.textContent =
            `Max: ${daily.temperature_2m_max[i]}°C`;

        const minTemp = document.createElement("p");
        minTemp.textContent =
            `Min: ${daily.temperature_2m_min[i]}°C`;

        card.appendChild(dayElement);
        card.appendChild(icon);
        card.appendChild(condition);
        card.appendChild(maxTemp);
        card.appendChild(minTemp);

        forecastContainer.appendChild(card);
    }
}

async function searchWeather(city) {

    statusMessage.textContent = "Loading weather...";

    searchButton.disabled = true;

    try {

        const location = await findCity(city);

        const weather = await getWeather(
            location.latitude,
            location.longitude
        );


        cityName.textContent =
            `${location.name}, ${location.country}`;

        temperature.textContent =
            `${weather.current.temperature_2m}°C`;

        weatherCondition.textContent =
            getWeatherDescription(weather.current.weather_code);

        weatherIcon.textContent =
            getWeatherIcon(weather.current.weather_code);

          displayForecast(weather);


        localStorage.setItem("lastCity", city);

        statusMessage.textContent =
            "Weather updated successfully!";

    } catch (error) {

        statusMessage.textContent = error.message;

        console.error("WeatherCast Error:", error);

    } finally {

        searchButton.disabled = false;

    }
}

weatherForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {

        statusMessage.textContent =
            "Please enter a city name!";

        return;
    }

    searchWeather(city);

});

const lastCity = localStorage.getItem("lastCity");

if (lastCity) {

    cityInput.value = lastCity;

    searchWeather(lastCity);

}
