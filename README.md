# Real-Time Weather and Forecast Dashboard

A modern, responsive meteorological web application delivering live worldwide weather forecasts, UV radiation indices, 16-point wind compass headings, and 6-day extended horizon predictions.

---

## Executive Summary and Description

The Real-Time Weather and Forecast Dashboard is an engineering-focused web application that connects directly to the global Open-Meteo Public Meteorological REST API. Built with vanilla JavaScript and a minimalist slate UI, it delivers sub-second global weather retrieval without requiring private API keys or subscription services.

The system decodes the comprehensive 0-99 World Meteorological Organization (WMO) weather code standard with Day/Night awareness (is_day), calculates 16-point cardinal compass wind headings from degree vectors, displays maximum solar UV hazard indices, and plots a 24-hour hourly scroll horizon with precipitation probabilities.

---

## System Architecture and Workflow

```
[User Action: Search City Name OR Click GPS Geo-Button]
                           |
                           v
[Geocoding Resolution: api.open-meteo.com/v1/search]
                           |
                           v
[Coordinates Resolution: Latitude, Longitude, Country]
                           |
                           v
[Live Satellite Forecast Query: api.open-meteo.com/v1/forecast]
                           |
                           v
[WMO Meteorological Decoder (0-99 Codes) + Day/Night Filter]
                           |
                           v
[Dynamic DOM Rendering: Current Card + Solar Gauges + 24h Timeline + 6-Day Outlook]
```

---

## Key Features

- Live Meteorological Data: 100% real-time data powered by the Open-Meteo API (public, no API keys needed).
- Global City Search and Geocoding: Search across 10,000+ cities worldwide with fast autocomplete resolution.
- Solar and Environmental Gauges:
  - UV Index Max Meter: Real-time UV hazard classification (Low, Moderate, High, Very High, Extreme).
  - Sunrise and Sunset Timestamps: Local sunrise and sunset times.
  - 16-Point Wind Compass: Converts degrees (0-360 deg) into compass vectors (e.g., 14 km/h WSW).
- 24-Hour Horizon and 6-Day Outlook: Hourly temperature carousel with rain probability percentages and 6-day extended daily forecast.
- Instant C / F Unit Toggle: Unit switching across all hourly and daily metrics.
- GPS Geolocation Support: One-click device location detection.

---

## Tech Stack and Prerequisites

- Frontend: Semantic HTML5, CSS3 (Custom Variables)
- Scripting: Vanilla JavaScript (ES6+ Async/Await, Fetch API)
- External APIs: Open-Meteo Forecast and Geocoding REST APIs
- Prerequisites: Any modern web browser (Chrome, Edge, Firefox, Safari).

---

## Installation and Quickstart Guide

### 1. Navigate to Directory
```bash
cd "C:\Users\shiva\OneDrive\Documents\projects\02-weather-forecast-dashboard"
```

### 2. Launch the Application
Double-click index.html to open in your default browser, or serve locally using Python:
```bash
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

---

## Usage Instructions and Examples

1. City Search: Type any global city name (e.g., "Pune", "London", "Tokyo") into the search bar and press Enter or click Search.
2. Quick Location Tabs: Click on popular preset buttons (Mumbai, Bengaluru, Pune, London, New York, Tokyo) for instant updates.
3. Unit Toggle: Click the C / F button in the top right to instantly convert all temperature displays.
4. GPS Geolocation: Click the location arrow icon to fetch weather based on your device coordinates.

---

## Author and Attribution

- Developer: Shivam Patil
- Designation: Aspiring Software Engineer | CSE Undergraduate
- Portfolio: [https://shivam.dev](https://shivampatilck-1010.github.io/portfolio-website/)

---

## License and Copyright

Copyright (c) 2026 Shivam Patil (shivam.dev). All rights reserved.
