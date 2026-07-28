const apiKey = "986e7db5dd9627a4981eed67eee264b2";

async function getWeather() {

    const city = document.getElementById("city").value.trim();
    const weatherResult = document.getElementById("weatherResult");

    if (city === "") {
        weatherResult.innerHTML = `<p class="error">⚠ Please enter a city name.</p>`;
        return;
    }

    weatherResult.innerHTML = `<p class="loading">⏳ Loading weather...</p>`;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        // Check if API returned an error
        if (data.cod != 200) {
            weatherResult.innerHTML = `
                <p class="error">
                    ❌ ${data.message}
                </p>
            `;
            return;
        }

        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        weatherResult.innerHTML = `
            <h2 class="city">${data.name}, ${data.sys.country}</h2>

            <img src="${icon}" class="weather-icon" alt="Weather Icon">

            <div class="temp">${Math.round(data.main.temp)}°C</div>

            <div class="description">${data.weather[0].description}</div>

            <div class="details">

                <div class="detail-box">
                    <i class="fa-solid fa-temperature-half"></i>
                    <h4>Feels Like</h4>
                    <p>${Math.round(data.main.feels_like)}°C</p>
                </div>

                <div class="detail-box">
                    <i class="fa-solid fa-droplet"></i>
                    <h4>Humidity</h4>
                    <p>${data.main.humidity}%</p>
                </div>

                <div class="detail-box">
                    <i class="fa-solid fa-wind"></i>
                    <h4>Wind Speed</h4>
                    <p>${data.wind.speed} m/s</p>
                </div>

                <div class="detail-box">
                    <i class="fa-solid fa-gauge-high"></i>
                    <h4>Pressure</h4>
                    <p>${data.main.pressure} hPa</p>
                </div>

                <div class="detail-box">
                    <i class="fa-solid fa-sun"></i>
                    <h4>Sunrise</h4>
                    <p>${sunrise}</p>
                </div>

                <div class="detail-box">
                    <i class="fa-solid fa-moon"></i>
                    <h4>Sunset</h4>
                    <p>${sunset}</p>
                </div>

            </div>
        `;

    } catch (error) {

        console.error(error);

        weatherResult.innerHTML = `
            <p class="error">
                ❌ Failed to connect to the Weather API.
            </p>
        `;
    }
}