const WEATHER_API_KEY = "7aa8177b5a486cbe758efd521d1685ca";

async function getWeather(cityName) {
    const city = cityName || document.getElementById("city-input").value.trim();
    if (city === "") return alert("Enter a city name!");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.cod === "404" || data.cod === 404) {
            alert("City not found!");
            return;
        }

        displayWeather(data);

    } catch (err) {
        alert("Error fetching weather!");
        console.error(err);
    }
}

function displayWeather(data) {
    document.getElementById("weather-city").innerText = data.name || "Unknown";
    document.getElementById("weather-temp").innerText = Math.round(data.main.temp) + "°C";
    document.getElementById("weather-desc").innerText = data.weather[0].description;

    const iconElement = document.getElementById("weather-icon");
    iconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    iconElement.style.display = "block";
}

function loadMyLocationWeather() {
    if (!navigator.geolocation) {
        document.getElementById("weather-city").innerText = "Geolocation not supported";
        document.getElementById("weather-desc").innerText = "Please search for a city manually";
        return;
    }

    document.getElementById("weather-city").innerText = "Loading your location...";
    document.getElementById("weather-temp").innerText = "";
    document.getElementById("weather-desc").innerText = "";
    document.getElementById("weather-icon").style.display = "none";

    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`;

            try {
                const res = await fetch(url);
                const data = await res.json();
                
                console.log("Weather data:", data);
                
                if (data.cod === 200) {
                    displayWeather(data);
                } else {
                    document.getElementById("weather-city").innerText = "Error: " + (data.message || "Unknown error");
                    document.getElementById("weather-desc").innerText = "Please try searching for a city";
                }
            } catch (err) {
                console.error("Fetch error:", err);
                document.getElementById("weather-city").innerText = "Network Error";
                document.getElementById("weather-desc").innerText = "Please check your connection and try again";
            }
        },
        (error) => {
            console.error("Geolocation error:", error);
            document.getElementById("weather-city").innerText = "Location Access Denied";
            document.getElementById("weather-desc").innerText = "Please search for a city manually (e.g., Srinagar, London)";
            document.getElementById("weather-icon").style.display = "none";
        },
        {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0
        }
    );
}
