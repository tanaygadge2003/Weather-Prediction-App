const API_KEY = "96c275eaa6b6439dbe054105262306";

async function getWeather() {

    const location = document.getElementById("locationInput").value.trim();

    if (!location) {
        alert("Please enter a location");
        return;
    }

    const weatherInfo = document.getElementById("weatherInfo");

    weatherInfo.innerHTML = "<p>Loading...</p>";

    try {

        const response = await fetch(
            `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&aqi=yes`
        );

        const data = await response.json();

        if (data.error) {
            weatherInfo.innerHTML = `<p>${data.error.message}</p>`;
            return;
        }

        weatherInfo.innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>

            <img class="weather-icon"
                 src="https:${data.current.condition.icon}"
                 alt="weather icon">

            <div class="temp">${data.current.temp_c}°C</div>

            <div class="condition">
                ${data.current.condition.text}
            </div>

            <div class="details">
                <div class="detail-box">
                    <h4>💧 Humidity</h4>
                    <p>${data.current.humidity}%</p>
                </div>

                <div class="detail-box">
                    <h4>🌬 Wind</h4>
                    <p>${data.current.wind_kph} km/h</p>
                </div>

                <div class="detail-box">
                    <h4>☁ Cloud</h4>
                    <p>${data.current.cloud}%</p>
                </div>

                <div class="detail-box">
                    <h4>👁 Visibility</h4>
                    <p>${data.current.vis_km} km</p>
                </div>
            </div>
        `;

    } catch (error) {
        weatherInfo.innerHTML =
            "<p>Unable to fetch weather data.</p>";
    }
}

document.getElementById("locationInput")
.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        getWeather();
    }
});