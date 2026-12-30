
# WeatherCast 🌤️

A responsive live weather dashboard that allows users to search for any city and view its current weather conditions along with a five-day forecast.

## 🌐 Features

- **City Search:** Search for weather information by entering a city name.
- **Live Weather:** Displays current temperature and weather conditions.
- **Five-Day Forecast:** Shows daily weather descriptions, maximum and minimum temperatures.
- **Weather Icons:** Displays icons based on current weather conditions.
- **Glassmorphism UI:** Modern translucent cards with a scenic background.
- **Responsive Design:** Works across desktop, tablet and mobile devices.
- **Input Validation:** Handles empty searches and invalid city names.
- **Loading States:** Provides feedback while weather information is being fetched.
- **Error Handling:** Displays friendly messages when requests fail.
- **Last Searched City:** Remembers the previously searched city using localStorage.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
- Browser localStorage

## 🌦️ API Used

WeatherCast uses the free Open-Meteo APIs. No API key is required.

**Geocoding API:**
Converts city names into geographical coordinates (latitude and longitude).

**Weather Forecast API:**
Retrieves current weather conditions and daily forecast information using geographical coordinates.

API Documentation:
https://open-meteo.com/en/docs

## 📁 Project Structure

```text
WeatherCast/
│
├── index.html
├── style.css
├── app.js
│
└── images/
    └── weather-bg.png
```

## 👨‍💻 Developer

**Yash Palkar**

Computer Engineering Student | Aspiring Software Developer

GitHub: https://github.com/YashPalkar297

## 📄 License

This project was developed for educational purposes as part of a web development internship.

Weather data is provided by Open-Meteo.
https://open-meteo.com/
