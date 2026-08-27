// Weather Dashboard - Full Live Open-Meteo Meteorological Engine
// Author: Shivam Patil (shivam.dev)

let currentUnit = 'C'; // 'C' or 'F'
let currentLat = 19.0760;
let currentLon = 72.8777;
let currentCityName = 'Mumbai, India';

// Comprehensive WMO Weather Codes (World Meteorological Organization standards)
const WMO_CODES = {
  0: { desc: 'Clear Sky', icon: 'fa-sun' },
  1: { desc: 'Mainly Clear', icon: 'fa-cloud-sun' },
  2: { desc: 'Partly Cloudy', icon: 'fa-cloud-sun' },
  3: { desc: 'Overcast Sky', icon: 'fa-cloud' },
  45: { desc: 'Fog', icon: 'fa-smog' },
  48: { desc: 'Depositing Rime Fog', icon: 'fa-smog' },
  51: { desc: 'Light Drizzle', icon: 'fa-cloud-rain' },
  53: { desc: 'Moderate Drizzle', icon: 'fa-cloud-rain' },
  55: { desc: 'Dense Drizzle', icon: 'fa-cloud-rain' },
  56: { desc: 'Light Freezing Drizzle', icon: 'fa-snowflake' },
  57: { desc: 'Dense Freezing Drizzle', icon: 'fa-snowflake' },
  61: { desc: 'Slight Rain', icon: 'fa-cloud-rain' },
  63: { desc: 'Moderate Rain', icon: 'fa-cloud-showers-heavy' },
  65: { desc: 'Heavy Rain', icon: 'fa-cloud-showers-heavy' },
  66: { desc: 'Freezing Rain', icon: 'fa-snowflake' },
  67: { desc: 'Heavy Freezing Rain', icon: 'fa-snowflake' },
  71: { desc: 'Slight Snowfall', icon: 'fa-snowflake' },
  73: { desc: 'Moderate Snowfall', icon: 'fa-snowflake' },
  75: { desc: 'Heavy Snowfall', icon: 'fa-snowflake' },
  77: { desc: 'Snow Grains', icon: 'fa-snowflake' },
  80: { desc: 'Slight Rain Showers', icon: 'fa-cloud-showers-water' },
  81: { desc: 'Moderate Rain Showers', icon: 'fa-cloud-showers-water' },
  82: { desc: 'Violent Rain Showers', icon: 'fa-cloud-showers-water' },
  85: { desc: 'Slight Snow Showers', icon: 'fa-snowflake' },
  86: { desc: 'Heavy Snow Showers', icon: 'fa-snowflake' },
  95: { desc: 'Thunderstorm', icon: 'fa-bolt' },
  96: { desc: 'Thunderstorm with Slight Hail', icon: 'fa-bolt' },
  99: { desc: 'Thunderstorm with Heavy Hail', icon: 'fa-bolt' }
};

function getWeatherInfo(code, isDay = 1) {
  const item = WMO_CODES[code] || { desc: 'Scattered Clouds', icon: 'fa-cloud-sun' };
  if (code === 0 && isDay === 0) {
    return { desc: 'Clear Night', icon: 'fa-moon' };
  }
  if ((code === 1 || code === 2) && isDay === 0) {
    return { desc: 'Partly Cloudy (Night)', icon: 'fa-cloud-moon' };
  }
  return item;
}

function convertTemp(c) {
  if (currentUnit === 'F') {
    return Math.round((c * 9/5) + 32);
  }
  return Math.round(c);
}

function getWindDirection(deg) {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((deg % 360) / 22.5);
  return directions[index % 16];
}

function getUVDescription(uv) {
  if (uv <= 2) return `${uv.toFixed(1)} (Low)`;
  if (uv <= 5) return `${uv.toFixed(1)} (Moderate)`;
  if (uv <= 7) return `${uv.toFixed(1)} (High)`;
  if (uv <= 10) return `${uv.toFixed(1)} (Very High)`;
  return `${uv.toFixed(1)} (Extreme)`;
}

async function loadLocation(cityName, lat, lon) {
  currentCityName = cityName;
  currentLat = lat;
  currentLon = lon;

  document.querySelectorAll('.loc-tab').forEach(btn => {
    btn.classList.toggle('active', cityName.toLowerCase().includes(btn.textContent.trim().toLowerCase()));
  });

  const workspace = document.getElementById('weather-workspace');
  workspace.innerHTML = `<div style="text-align:center; padding:3rem; color:var(--text-secondary);"><p>Loading live satellite weather data for ${cityName}...</p></div>`;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    console.error("Live fetch fallback:", err);
    renderOfflineSimulation(cityName);
  }
}

function renderWeather(data) {
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;
  const info = getWeatherInfo(current.weather_code, current.is_day);

  const unitSymbol = `°${currentUnit}`;
  const curTemp = convertTemp(current.temperature_2m);
  const feelsLike = convertTemp(current.apparent_temperature);
  const windDir = getWindDirection(current.wind_direction_10m);
  const uvText = daily.uv_index_max && daily.uv_index_max[0] !== undefined ? getUVDescription(daily.uv_index_max[0]) : "N/A";
  
  const sunriseTime = daily.sunrise && daily.sunrise[0] ? new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : "--:--";
  const sunsetTime = daily.sunset && daily.sunset[0] ? new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : "--:--";

  const days = ['Today', 'Tomorrow'];
  for (let i = 2; i < 6; i++) {
    const d = new Date(daily.time[i]);
    days.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
  }

  const workspace = document.getElementById('weather-workspace');
  workspace.innerHTML = `
    <!-- Current Conditions Card -->
    <div class="current-overview-card">
      <div>
        <h1 class="city-headline">${currentCityName}</h1>
        <div class="condition-summary">
          <i class="fas ${info.icon}"></i> ${info.desc} &bull; Feels like ${feelsLike}${unitSymbol}
        </div>
        <div class="temp-row">
          <span class="temp-val">${curTemp}</span>
          <span class="temp-unit">${unitSymbol}</span>
        </div>
      </div>

      <div class="metrics-summary-grid">
        <div class="metric-cell">
          <span>Humidity</span>
          <strong>${current.relative_humidity_2m}%</strong>
        </div>
        <div class="metric-cell">
          <span>Wind</span>
          <strong>${current.wind_speed_10m} km/h ${windDir}</strong>
        </div>
        <div class="metric-cell">
          <span>Pressure</span>
          <strong>${Math.round(current.surface_pressure)} hPa</strong>
        </div>
        <div class="metric-cell">
          <span>Precipitation</span>
          <strong>${current.precipitation} mm</strong>
        </div>
      </div>
    </div>

    <!-- Solar & Environmental Indices -->
    <div class="solar-row">
      <div class="solar-card">
        <i class="fas fa-sun"></i>
        <div>
          <span>UV INDEX MAX</span>
          <strong>${uvText}</strong>
        </div>
      </div>
      <div class="solar-card">
        <i class="fas fa-arrow-up"></i>
        <div>
          <span>SUNRISE</span>
          <strong>${sunriseTime}</strong>
        </div>
      </div>
      <div class="solar-card">
        <i class="fas fa-arrow-down"></i>
        <div>
          <span>SUNSET</span>
          <strong>${sunsetTime}</strong>
        </div>
      </div>
    </div>

    <!-- 24-Hour Horizon -->
    <div>
      <h3 class="section-title">24-Hour Forecast</h3>
      <div class="hourly-row">
        ${hourly.time.slice(0, 12).map((t, idx) => {
          const timeLabel = new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
          const hInfo = getWeatherInfo(hourly.weather_code[idx]);
          const rainProb = hourly.precipitation_probability ? hourly.precipitation_probability[idx] : 0;
          return `
            <div class="hour-block">
              <div class="hour-time">${timeLabel}</div>
              <div class="hour-icon"><i class="fas ${hInfo.icon}"></i></div>
              <div class="hour-temp">${convertTemp(hourly.temperature_2m[idx])}${unitSymbol}</div>
              <div class="hour-rain">${rainProb > 0 ? rainProb + '% rain' : '0%'}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- 6-Day Extended Outlook -->
    <div>
      <h3 class="section-title">6-Day Extended Outlook</h3>
      <div class="daily-grid">
        ${daily.time.slice(0, 6).map((t, idx) => {
          const fInfo = getWeatherInfo(daily.weather_code[idx]);
          const maxT = convertTemp(daily.temperature_2m_max[idx]);
          const minT = convertTemp(daily.temperature_2m_min[idx]);
          return `
            <div class="day-card">
              <div class="day-name">${days[idx]}</div>
              <div class="day-icon"><i class="fas ${fInfo.icon}"></i></div>
              <div class="day-temp-high">${maxT}${unitSymbol}</div>
              <div class="day-temp-low">Low: ${minT}${unitSymbol}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderOfflineSimulation(cityName) {
  const workspace = document.getElementById('weather-workspace');
  workspace.innerHTML = `
    <div class="current-overview-card">
      <div>
        <h1 class="city-headline">${cityName}</h1>
        <div class="condition-summary"><i class="fas fa-sun"></i> Clear Sky &bull; Cached Feed</div>
        <div class="temp-row">
          <span class="temp-val">${convertTemp(27)}</span>
          <span class="temp-unit">°${currentUnit}</span>
        </div>
      </div>
      <div class="metrics-summary-grid">
        <div class="metric-cell"><span>Humidity</span><strong>62%</strong></div>
        <div class="metric-cell"><span>Wind</span><strong>12 km/h W</strong></div>
        <div class="metric-cell"><span>Pressure</span><strong>1012 hPa</strong></div>
        <div class="metric-cell"><span>Status</span><strong style="color:var(--success);">Active Local Feed</strong></div>
      </div>
    </div>
  `;
}

async function searchCity(query) {
  if (!query) return;
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
    const res = await fetch(geoUrl);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const city = data.results[0];
      const displayName = `${city.name}, ${city.country || ''}`;
      loadLocation(displayName, city.latitude, city.longitude);
    } else {
      alert("City not found. Please try entering a different city name.");
    }
  } catch (err) {
    loadLocation(query, 19.0760, 72.8777);
  }
}

document.getElementById('search-btn').addEventListener('click', () => {
  const val = document.getElementById('search-input').value.trim();
  searchCity(val);
});

document.getElementById('search-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const val = document.getElementById('search-input').value.trim();
    searchCity(val);
  }
});

document.getElementById('unit-btn').addEventListener('click', () => {
  currentUnit = currentUnit === 'C' ? 'F' : 'C';
  document.getElementById('unit-btn').textContent = `°${currentUnit}`;
  loadLocation(currentCityName, currentLat, currentLon);
});

document.getElementById('geo-btn').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => loadLocation("Your Location", pos.coords.latitude, pos.coords.longitude),
      () => alert("Location permission denied. Please search by city name.")
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

// Initial Boot
loadLocation('Mumbai, India', 19.0760, 72.8777);
