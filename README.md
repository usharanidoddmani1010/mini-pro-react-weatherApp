
# 🌦️ Weather App

A responsive Weather Application built using **React.js and Material UI** that allows users to search for any city and view its current weather information using the OpenWeather API.

## 🚀 Features

- Search weather information by city name.
- Fetch real-time weather data using OpenWeather API.
- Display current temperature.
- Display minimum and maximum temperature.
- Display humidity levels.
- Show weather conditions and feels-like temperature.
- Dynamic weather icons based on weather conditions.
- Dynamic weather images based on temperature and humidity.
- Error handling for invalid city names.

## 🛠️ Technologies Used

- React.js
- JavaScript
- Material UI (MUI)
- HTML5
- CSS3
- OpenWeather API
- Vite

## 📸 Application Screenshots

### 1. Bengaluru Weather

Displays the current weather conditions in Bengaluru, including temperature, humidity, and weather description.

<p align="center">
  <img src="./weather-bengaluru.png" alt="Bengaluru Weather" width="350"/>
</p>

### 2. Switzerland Weather

Displays the weather information for Switzerland with dynamic weather images and weather icons.

<p align="center">
  <img src="./weather-switzerland.png" alt="Switzerland Weather" width="350"/>
</p>

### 3. Seoul Weather

Displays the weather information for Seoul, including temperature, humidity, and weather conditions.

<p align="center">
  <img src="./weather-seoul.png" alt="Seoul Weather" width="350"/>
</p>

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/usharanidoddmani1010/mini-pro-react-weatherApp.git
```

### 2. Navigate to the project directory

```bash
cd mini-pro-react-weatherApp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure OpenWeather API

Get an API key from:

https://openweathermap.org/api

Create a `.env` file in the project root:

```env
VITE_OPENWEATHER_API_KEY=your_api_key
```

Use the environment variable in SearchBox.jsx:

```javascript
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
```

### 5. Start the development server

```bash
npm run dev
```

## 🌐 API Integration

This application uses the OpenWeather Current Weather API to fetch weather information based on the city entered by the user.

API Documentation: https://openweathermap.org/current

## 👩‍💻 Author

**Usharani**

- GitHub: [usharanidoddmani1010](https://github.com/usharanidoddmani1010)
- LinkedIn: [Usharani](https://www.linkedin.com/in/usharani-s-39a397374/)

---

⭐ If you like this project, consider giving it a star!
