// Tarjimalar lug'ati
const translations = {
  en: {
    // inglizcha
    searchPlaceholder: "Search city...",
    search: "Search",
    metricsTitle: "FORECAST & METRICS",
    brand: "WEATHER APP",
    humidity: "HUMIDITY",
    wind: "WIND",
    feelsLike: "FEELS LIKE",
    pressure: "PRESSURE",
    precip: "PRECIPITATION",
    uv: "UV INDEX",
    aqi: "AIR QUALITY",
    clearSky: "CLEAR SKY",
    cloudy: "CLOUDY",
    fog: "FOG",
    rain: "RAIN",
    snow: "SNOW",
    showers: "SHOWERS",
    storm: "STORM",
  },
  ja: {
    // yaponcha
    searchPlaceholder: "都市名を入力...",
    search: "検索",
    metricsTitle: "予報と指標",
    brand: "天気アプリ",
    humidity: "湿度",
    wind: "風速",
    feelsLike: "体感温度",
    pressure: "気圧",
    precip: "降水量",
    uv: "紫外線",
    aqi: "大気質",
    clearSky: "快晴",
    cloudy: "曇り",
    fog: "霧",
    rain: "雨",
    snow: "雪",
    showers: "にわか雨",
    storm: "嵐",
  },
  ru: {
    // ruscha
    brand: "ПОГОДА",
    humidity: "ВЛАЖНОСТЬ",
    wind: "ВЕТЕР",
    feelsLike: "ОЩУЩАЕТСЯ",
    pressure: "ДАВЛЕНИЕ",
    precip: "ОСАДКИ",
    uv: "УФ-ИНДЕКС",
    aqi: "КАЧЕСТВО ВОЗДУХА",
    searchPlaceholder: "Введите город...",
    search: "Поиск",
    metricsTitle: "ПРОГНОЗ И ПОКАЗАТЕЛИ",
    clearSky: "ЯСНО",
    cloudy: "ОБЛАЧНО",
    fog: "ТУМАН",
    rain: "ДОЖДЬ",
    snow: "СНЕГ",
    showers: "ЛИВЕНЬ",
    storm: "ГРОЗА",
  },
  uz: {
    // o'zbekcha
    brand: "OB-HAVO",
    humidity: "NAMLIK",
    wind: "SHAMOL",
    feelsLike: "HIS QILINADI",
    pressure: "BOSIM",
    precip: "YOG'IN",
    uv: "UV INDEKS",
    aqi: "HAVO SIFATI",
    searchPlaceholder: "Shahar nomini yozing...",
    search: "Qidirish",
    metricsTitle: "PROGNOZ VA KO'RSATKICHLAR",
    clearSky: "OCHIQ OSMON",
    cloudy: "BULUTLI",
    fog: "TUMAN",
    rain: "YOMG'IR",
    snow: "QOR",
    showers: "JALA",
    storm: "BO'RON",
  },
};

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

const langSelect = document.getElementById("lang-select"); // til ro'yxati
let currentLang = "en"; // hozirgi til
let lastWeatherCode = 0; // oxirgi ob-havo kodi

function applyLanguage(lang) {
  // tilni qo'llash
  currentLang = lang; // tanlangan tilni eslab qolish
  const t = translations[lang]; // tanlangan til yozuvlari
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    // kalitli yozuvlar
    el.textContent = t[el.dataset.i18n]; // almashtirish
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    // qidiruv yozuvi
    el.placeholder = t[el.dataset.i18nPlaceholder]; // almashtirish
  });
  conditionEl.textContent = t[getWeatherLabel(lastWeatherCode)]; // holatni almashtirish
}

langSelect.addEventListener("change", () => {
  // til tanlanganda
  applyLanguage(langSelect.value); // yangi tilni qo'llash
});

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
    lastWeatherCode = current.weather_code; // kodni eslab qolish
    conditionEl.textContent =
      translations[currentLang][getWeatherLabel(lastWeatherCode)]; // tanlangan tilda chiqarish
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
  // kodni kalitga aylantiradi
  if (code === 0) return "clearSky";
  if (code <= 3) return "cloudy";
  if (code <= 48) return "fog";
  if (code <= 67) return "rain";
  if (code <= 77) return "snow";
  if (code <= 82) return "showers";
  return "storm";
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
// Sahifa ochilganda Tokio ob-havosini yuklash
getWeather("Samarkand"); // qidiruv funksiyasini o'zi chaqiradi

