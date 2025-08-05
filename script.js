document.addEventListener('DOMContentLoaded', () => {
    const apiKey = '78dfd0c92c24c10f1f324615efa803cc';
    const city = 'dubai';

    const elements = {
        cityName: document.getElementById('city-name'),
        currentDate: document.getElementById('current-date'),
        updateTime: document.getElementById('update-time'),
        currentTime: document.getElementById('current-time'),
        sunriseTime: document.getElementById('sunrise-time'),
        humidity: document.getElementById('humidity'),
        pressure: document.getElementById('pressure'),
        wind: document.getElementById('wind'),
        weatherIcon: document.getElementById('weather-icon'),
        temperature: document.getElementById('temperature'),
        weatherDescription: document.getElementById('weather-description'),
        feelsLike: document.getElementById('feels-like'),
        refreshBtn: document.getElementById('refresh-btn')
    };

    const getWeatherData = async () => {
        elements.refreshBtn.style.transform = `rotate(${parseInt(elements.refreshBtn.style.transform?.replace('deg','') || 0) + 360}deg)`;

        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ua`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`Помилка: ${response.statusText}`);
            }
            const data = await response.json();
            updateWidget(data);
        } catch (error) {
            console.error("Не вдалося отримати дані про погоду:", error);
            elements.cityName.textContent = 'Помилка';
            elements.weatherDescription.textContent = 'Перевірте назву міста або API ключ';
        }
    };

    const updateWidget = (data) => {
        const now = new Date();

        const sunriseDate = new Date((data.sys.sunrise + data.timezone) * 1000);
        const sunriseHours = sunriseDate.getUTCHours().toString().padStart(2, '0');
        const sunriseMinutes = sunriseDate.getUTCMinutes().toString().padStart(2, '0');

        const windSpeedKmh = (data.wind.speed * 3.6).toFixed(1);

        elements.cityName.textContent = data.name;
        elements.updateTime.textContent = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
        elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
        elements.weatherDescription.textContent = data.weather[0].description;
        elements.feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        elements.humidity.textContent = data.main.humidity;
        elements.pressure.textContent = data.main.pressure;
        elements.wind.textContent = `${windSpeedKmh}`;
        elements.sunriseTime.textContent = `${sunriseHours}:${sunriseMinutes}`;
        elements.weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        elements.weatherIcon.alt = data.weather[0].description;
    };

    const updateDateTime = () => {
        const now = new Date();
        elements.currentDate.textContent = now.toLocaleDateString('uk-UA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        elements.currentTime.textContent = now.toLocaleTimeString('uk-UA', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    elements.refreshBtn.addEventListener('click', getWeatherData);

    getWeatherData();
    updateDateTime();

    setInterval(updateDateTime, 1000);
});