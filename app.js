// 1. HTML elementlarini ulash
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const cityName = document.getElementById("city-name");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsLikeEl = document.getElementById("feels-like");
const pressureEl = document.getElementById("pressure");
const precipEl = document.getElementById("precip");
const conditionEl = document.getElementById("condition");
const uvEl = document.getElementById("uv");
const aqiEl = document.getElementById("aqi");

// 2. Asosiy qidiruv funksiyasi
async function getWeather(city) {
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      cityName.textContent = "NOT FOUND";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    console.log(name, country, latitude, longitude);

    const params =
      "temperature_2m,relative_humidity_2m,apparent_temperature," +
      "precipitation,weather_code,surface_pressure,wind_speed_10m,uv_index";
   const weatherUrl =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${latitude}&longitude=${longitude}&current=${params}` +
  `&wind_speed_unit=ms`;

    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    const current = weatherData.current;

    cityName.textContent = `${name}, ${country}`;
    tempEl.textContent = `${Math.round(current.temperature_2m)}°C`;
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${current.wind_speed_10m} m/s`;
    feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
    pressureEl.textContent = `${Math.round(current.surface_pressure)} hPa`;
   precipEl.textContent = `${current.precipitation} mm`;
    conditionEl.textContent = getWeatherLabel(current.weather_code);
    uvEl.textContent = `${getUvLabel(current.uv_index)} / ${Math.round(current.uv_index)}`;
    getAirQuality(latitude, longitude);
  } catch (err) {
    console.error("WEATHER ERROR:", err);
    cityName.textContent = "NETWORK ERROR";
  }
}

// 3. Tugma bosilganda ishlaydigan qism
searchBtn.addEventListener("click", () => {
  const query = cityInput.value.trim();
  if (!query) {
    return;
  }

  cityName.textContent = "LOADING...";
  getWeather(query);
});
// Input ichida Enter bosilsa, Search tugmasi bosilgandek ishlaydi
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});

function getWeatherLabel(code) {
  if (code === 0) return "CLEAR SKY";
  if (code <= 3) return "CLOUDY";
  if (code <= 48) return "FOG";
  if (code <= 67) return "RAIN";
  if (code <= 77) return "SNOW";
  if (code <= 82) return "SHOWERS";
  return "STORM";
}
// UV sonini so'zga aylantiradi
function getUvLabel(uv) {
  const value = Math.round(uv);
  if (value <= 2) return "Low";
  if (value <= 5) return "Moderate";
  if (value <= 7) return "High";
  if (value <= 10) return "Very high";
  return "Extreme";
}

// Havo tozaligini alohida API'dan oladi
async function getAirQuality(latitude, longitude) {
  aqiEl.textContent = "...";
  try {
    const url =
      `https://air-quality-api.open-meteo.com/v1/air-quality` +
      `?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm2_5`;
    const res = await fetch(url);
    const data = await res.json();
    const { us_aqi, pm2_5 } = data.current;

    aqiEl.textContent = `${getAqiLabel(us_aqi)} / AQI ${us_aqi} (PM2.5: ${pm2_5} μg/m³)`;
  } catch (err) {
    console.error("AIR QUALITY ERROR:", err);
    aqiEl.textContent = "--";
  }
}

// AQI sonini so'zga aylantiradi
function getAqiLabel(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very unhealthy";
  return "Hazardous";
}
// Qorong'u va yorug' rejim
const themeBtn = document.getElementById("theme-btn");
// Brauzer eslab qolgan rejimni o'qiydi
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});