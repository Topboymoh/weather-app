const apiKey = "YOUR_API_KEY_HERE";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", function() {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.className = "weather-result show";
    weatherResult.innerHTML = '<p class="error">Please enter a city name.</p>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        weatherResult.className = "weather-result show";
        weatherResult.innerHTML = '<p class="error">City not found. Try again.</p>';
      } else {
        document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
        document.getElementById("condition").textContent = data.weather[0].description;
        document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById("humidity").textContent = `${data.main.humidity}%`;
        document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
        document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
        weatherResult.className = "weather-result show";
      }
    })
    .catch(() => {
      weatherResult.className = "weather-result show";
      weatherResult.innerHTML = '<p class="error">Something went wrong. Check your connection.</p>';
    });
});

cityInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") searchBtn.click();
});