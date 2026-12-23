// ===== 1. Tarjimalar lug'ati =====
const translations = {
  en: {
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
    uvLow: "Low",
    uvModerate: "Moderate",
    uvHigh: "High",
    uvVeryHigh: "Very high",
    uvExtreme: "Extreme",
    aqiGood: "Good",
    aqiModerate: "Moderate",
    aqiSensitive: "Unhealthy for sensitive groups",
    aqiUnhealthy: "Unhealthy",
    aqiVeryUnhealthy: "Very unhealthy",
    aqiHazardous: "Hazardous",
    forecastTitle: "7-DAY FORECAST",
  },
  ja: {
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
    uvLow: "低い",
    uvModerate: "中程度",
    uvHigh: "高い",
    uvVeryHigh: "非常に高い",
    uvExtreme: "極端",
    aqiGood: "良い",
    aqiModerate: "中程度",
    aqiSensitive: "敏感な人に不健康",
    aqiUnhealthy: "不健康",
    aqiVeryUnhealthy: "非常に不健康",
    aqiHazardous: "危険",
    forecastTitle: "7日間予報",
    },
  ru: {
    searchPlaceholder: "Введите город...",
    search: "Поиск",
    metricsTitle: "ПРОГНОЗ И ПОКАЗАТЕЛИ",
    brand: "ПОГОДА",
    humidity: "ВЛАЖНОСТЬ",
    wind: "ВЕТЕР",
    feelsLike: "ОЩУЩАЕТСЯ",
    pressure: "ДАВЛЕНИЕ",
    precip: "ОСАДКИ",
    uv: "УФ-ИНДЕКС",
    aqi: "КАЧЕСТВО ВОЗДУХА",
    clearSky: "ЯСНО",
    cloudy: "ОБЛАЧНО",
    fog: "ТУМАН",
    rain: "ДОЖДЬ",
    snow: "СНЕГ",
    showers: "ЛИВЕНЬ",
    storm: "ГРОЗА",
    uvLow: "Низкий",
    uvModerate: "Средний",
    uvHigh: "Высокий",
    uvVeryHigh: "Очень высокий",
    uvExtreme: "Экстремальный",
    aqiGood: "Хорошее",
    aqiModerate: "Среднее",
    aqiSensitive: "Вредно для чувствительных",
    aqiUnhealthy: "Вредное",
    aqiVeryUnhealthy: "Очень вредное",
    aqiHazardous: "Опасное",
    forecastTitle: "ПРОГНОЗ НА 7 ДНЕЙ",

    
    

  },
  uz: {
    searchPlaceholder: "Shahar nomini yozing...",
    search: "Qidirish",
    metricsTitle: "PROGNOZ VA KO'RSATKICHLAR",
    brand: "OB-HAVO",
    humidity: "NAMLIK",
    wind: "SHAMOL",
    feelsLike: "HIS QILINADI",
    pressure: "BOSIM",
    precip: "YOG'IN",
    uv: "UV INDEKS",
    aqi: "HAVO SIFATI",
    clearSky: "OCHIQ OSMON",
    cloudy: "BULUTLI",
    fog: "TUMAN",
    rain: "YOMG'IR",
    snow: "QOR",
    showers: "JALA",
    storm: "BO'RON",
    uvLow: "Past",
    uvModerate: "O'rtacha",
    uvHigh: "Yuqori",
    uvVeryHigh: "Juda yuqori",
    uvExtreme: "Haddan tashqari",
    aqiGood: "Yaxshi",
    aqiModerate: "O'rtacha",
    aqiSensitive: "Sezgirlar uchun zararli",
    aqiUnhealthy: "Zararli",
    aqiVeryUnhealthy: "Juda zararli",
    aqiHazardous: "Xavfli",
    forecastTitle: "7 KUNLIK PROGNOZ",
  },
};

// ===== 2. HTML elementlari va holat =====
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const cityName = document.getElementById("city-name");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsLikeEl = document.getElementById("feels-like");
const pressureEl = document.getElementById("pressure");
const precipEl = document.getElementById("precip");
const conditionEl = document.getElementById("condition-text");
const conditionIcon = document.getElementById("condition-icon");
const uvEl = document.getElementById("uv");
const aqiEl = document.getElementById("aqi");
const coordsEl = document.getElementById("coords");
const langSelect = document.getElementById("lang-select");
let currentLang = "en";
let lastWeatherCode = 0,
  lastUv = 0,
  lastAqi = null,
  lastPm25 = null;
let lastCity = "",
  lastCountryCode = "";
let lastQuery = "Samarkand"; // qidiruv nomi, o'zgarmaydi

function renderCityName() {
  const uzNames = {
    Samarkand: "Samarqand",
    Tashkent: "Toshkent",
    Bukhara: "Buxoro",
    Khiva: "Xiva",
    Andijan: "Andijon",
    Namangan: "Namangan",
    Fergana: "Farg'ona",
  };
  const city =
    currentLang === "uz" && uzNames[lastCity] ? uzNames[lastCity] : lastCity;
  const uzCountries = {
    UZ: "O'zbekiston",
    JP: "Yaponiya",
    RU: "Rossiya",
    US: "AQSh",
    GB: "Buyuk Britaniya",
    DE: "Germaniya",
    FR: "Fransiya",
    TR: "Turkiya",
    KR: "Janubiy Koreya",
    CN: "Xitoy",
    KZ: "Qozog'iston",
    KG: "Qirg'iziston",
    TJ: "Tojikiston",
    TM: "Turkmaniston",
    AF: "Afg'oniston",
    IN: "Hindiston",
    AE: "BAA",
  };
  const country =
    currentLang === "uz" && uzCountries[lastCountryCode]
      ? uzCountries[lastCountryCode]
      : new Intl.DisplayNames([currentLang], { type: "region" }).of(
          lastCountryCode,
        );
  cityName.textContent = `${city}, ${country}`;
}
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang); // tilni eslab qolish
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t[el.dataset.i18nPlaceholder];
  });
  conditionEl.textContent = t[getWeatherLabel(lastWeatherCode)];
  conditionIcon.innerHTML = getWeatherIcon(lastWeatherCode);
  uvEl.textContent = `${t[getUvLabel(lastUv)]} / ${Math.round(lastUv)}`;
  if (lastAqi !== null)
    aqiEl.textContent = `${t[getAqiLabel(lastAqi)]} / AQI ${lastAqi} (PM2.5: ${lastPm25} μg/m³)`;
  if (lastCity) getWeather(lastQuery); // asl nom bilan qidirish
}
langSelect.addEventListener("change", () => applyLanguage(langSelect.value));

// ===== 4. Ob-havo olish =====
async function getWeather(city) {
  try {
    const apiLang = currentLang === "uz" ? "en" : currentLang; // API uz bilmaydi
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${apiLang}`;
    const geoData = await (await fetch(geoUrl)).json();
    if (!geoData.results?.length) {
      cityName.textContent = "NOT FOUND";
      return;
    }
    const { latitude, longitude, name, country_code } = geoData.results[0];
    const params =
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m,uv_index";
  
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=${params}&daily=weather_code,temperature_2m_max,temperature_2m_min&wind_speed_unit=ms&timezone=auto`;
    const weatherData = await (await fetch(weatherUrl)).json();
    const current = weatherData.current;
    lastCity = name;
    lastCountryCode = country_code;
    renderCityName();
    const latDeg = Math.floor(Math.abs(latitude));
    const latMin = ((Math.abs(latitude) - latDeg) * 60).toFixed(2);
    const lonDeg = Math.floor(Math.abs(longitude));
    const lonMin = ((Math.abs(longitude) - lonDeg) * 60).toFixed(2);
    const daysByLang = {
      en: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
      ja: ["日", "月", "火", "水", "木", "金", "土"],
      ru: ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"],
      uz: ["YAK", "DU", "SE", "CHOR", "PAY", "JU", "SHA"],
    };

    const dayName = daysByLang[currentLang][new Date(current.time).getDay()];
    coordsEl.textContent = `${latDeg}° ${latMin}' ${latitude >= 0 ? "N" : "S"} / ${lonDeg}° ${lonMin}' ${longitude >= 0 ? "E" : "W"} • ${current.time.slice(11, 16)} • ${dayName}`;

    const forecastList = document.getElementById("forecast-list");

    tempEl.textContent = `${Math.round(current.temperature_2m)}°C`;
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${current.wind_speed_10m} m/s`;
    feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
    pressureEl.textContent = `${Math.round(current.surface_pressure)} hPa`;
    precipEl.textContent = `${current.precipitation} mm`;
    lastWeatherCode = current.weather_code;
    conditionEl.textContent =
      translations[currentLang][getWeatherLabel(lastWeatherCode)];
    conditionIcon.innerHTML = getWeatherIcon(lastWeatherCode);
    lastUv = current.uv_index;
    uvEl.textContent = `${translations[currentLang][getUvLabel(lastUv)]} / ${Math.round(lastUv)}`;

    forecastList.innerHTML = "";
    weatherData.daily.time.forEach((date, i) => {
      const row = document.createElement("div");
      row.className = "forecast-row";
      row.innerHTML = `<span class="forecast-day">${daysByLang[currentLang][new Date(date).getDay()]}</span>
    <span class="forecast-icon">${getWeatherIcon(weatherData.daily.weather_code[i])}</span>
    <span class="forecast-temp"><span class="muted">${Math.round(weatherData.daily.temperature_2m_min[i])}°</span> / ${Math.round(weatherData.daily.temperature_2m_max[i])}°</span>`;
      forecastList.appendChild(row);
    });
    7 + getAirQuality(latitude, longitude);
  } catch (err) {
    console.error("WEATHER ERROR:", err);
    cityName.textContent = "NETWORK ERROR";
  }
}
async function getAirQuality(latitude, longitude) {
  aqiEl.textContent = "...";
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm2_5`;
    const { us_aqi, pm2_5 } = (await (await fetch(url)).json()).current;
    lastAqi = us_aqi;
    lastPm25 = pm2_5;
    aqiEl.textContent = `${translations[currentLang][getAqiLabel(lastAqi)]} / AQI ${lastAqi} (PM2.5: ${lastPm25} μg/m³)`;
  } catch (err) {
    console.error("AIR QUALITY ERROR:", err);
    aqiEl.textContent = "--";
  }
}

// ===== 5. Qidiruv tugmasi va Enter =====
searchBtn.addEventListener("click", () => {
  const query = cityInput.value.trim();
  if (!query) return;
  cityName.textContent = "LOADING...";
  lastQuery = query; // yangi shaharni eslab qolish
  localStorage.setItem("city", query); // shaharni eslab qolish
  getWeather(query);
});
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// ===== 6. Kodlarni kalitga aylantirish =====
function getWeatherLabel(code) {
  if (code === 0) return "clearSky";
  if (code <= 3) return "cloudy";
  if (code <= 48) return "fog";
  if (code <= 67) return "rain";
  if (code <= 77) return "snow";
  if (code <= 82) return "showers";
  return "storm";
}
function getWeatherIcon(code) {
  const icons = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/><path d="M17 4l.6 1.6L19.2 6.2l-1.6.6L17 8.4l-.6-1.6L14.8 6.2l1.6-.6z"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.6A4 4 0 0 0 7 19z"/></svg>',
    rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.5 15a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.6A4 4 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.5 15a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.6A4 4 0 0 0 7 15z"/><path d="M8 19h.01M12 20h.01M16 19h.01"/></svg>',
    storm:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.5 15a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.6A4 4 0 0 0 7 15z"/><path d="M12 15l-2 4h3l-2 4"/></svg>',
  };
  if (code === 0) return icons.sun;
  if (code <= 3) return icons.cloud;
  if (code <= 48) return icons.cloud;
  if (code <= 67) return icons.rain;
  if (code <= 77) return icons.snow;
  if (code <= 82) return icons.rain;
  return icons.storm;
}

function getUvLabel(uv) {
  const v = Math.round(uv);
  if (v <= 2) return "uvLow";
  if (v <= 5) return "uvModerate";
  if (v <= 7) return "uvHigh";
  if (v <= 10) return "uvVeryHigh";
  return "uvExtreme";
}
function getAqiLabel(aqi) {
  if (aqi <= 50) return "aqiGood";
  if (aqi <= 100) return "aqiModerate";
  if (aqi <= 150) return "aqiSensitive";
  if (aqi <= 200) return "aqiUnhealthy";
  if (aqi <= 300) return "aqiVeryUnhealthy";
  return "aqiHazardous";
}

// ===== 7. Tema va boshlang'ich yuklash =====
const themeBtn = document.getElementById("theme-btn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

const sunIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moonIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
function updateThemeIcon() {
  themeBtn.innerHTML =
    document.documentElement.getAttribute("data-theme") === "light"
      ? moonIcon
      : sunIcon;
}
updateThemeIcon();
themeBtn.addEventListener("click", () => {
  const next =
    document.documentElement.getAttribute("data-theme") === "light"
      ? "dark"
      : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeIcon();
});
const savedLang = localStorage.getItem("lang") || "en";
langSelect.value = savedLang;
applyLanguage(savedLang);
lastQuery = localStorage.getItem("city") || "Samarkand";
getWeather(lastQuery);
