document.getElementById('searchButton').addEventListener('click', function() {
    const city = document.getElementById('cityInput').value.trim(); // Trim whitespace
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name');
    }
});

function fetchWeather(city) {
    const apiKey = '15cf7adeb88312572fd7e2ed737f6025';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            console.log('Weather data:', data); // Log data to inspect
            if (data.cod === 200) {
                displayWeather(data);
                fetchForecast(city);
            } else {
                alert('City not found');
            }
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
            alert('An error occurred while fetching weather data');
        });
}

function capitalizeDescription(description) {
    return description
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function displayWeather(data) {
    const weatherIcons = {
        "clear sky": "Warm Sunny.png",
        "few clouds": "Pleasant Few Clouds.png",
        "scattered clouds": "Mild Partly Cloudy.png",
        "broken clouds": "Mild Partly Cloudy.png",
        "overcast clouds": "Pleasant Few Clouds.png",
        "light rain": "Chilly Light Rain.png",
        "moderate rain": "Cool Moderate rain.png",
        "heavy intensity rain": "Heavy Intensity Rain.png",
        "very heavy rain": "Heavy Intensity Rain.png",
        "extreme rain": "Heavy Intensity Rain.png",
        "freezing rain": "Freezing Rain Sleet.png",
        "light snow": "Light Snow.png",
        "snow": "Light Snow.png",
        "heavy snow": "Heavy Snow.png",
        "sleet": "Freezing Rain Sleet.png",
        "shower sleet": "Freezing Rain Sleet.png",
        "light shower snow": "Overcast Frosty.png",
        "shower snow": "Light Snow.png",
        "heavy shower snow": "Extreme arctic cold.png",
        "mist": "Fog.png",
        "smoke": "Smoke.png",
        "haze": "Hot Hazy.png",
        "sand/dust whirls": "Intense Heat Clear Skies.png",
        "fog": "Fog.png",
        "sand": "Scorching Few Clouds.png",
        "tornado": "tornado.png",
        "drizzle": "Drizzle.png",
        "thunderstorm": "thunderstorm.png"
    };

    const weatherQuotes = {
        "clear sky": "Sunglasses and smiles all around – it’s a beautiful sunny day!",
        "few clouds": "A perfect day to enjoy the outdoors; just a few clouds to keep things interesting.",
        "scattered clouds": "Enjoy the day; the sun and clouds are sharing the sky today.",
        "broken clouds": "The clouds are breaking up; the sun is trying to peek through.",
        "overcast clouds": "The sky might be grey, but a warm scarf will brighten your day.",
        "light rain": "Don’t forget your umbrella – it’s a drizzle kind of day.",
        "moderate rain": "A steady rain is falling; perfect for a cozy day indoors.",
        "heavy intensity rain": "It’s pouring! Keep your umbrella close and your rain boots ready.",
        "very heavy rain": "It’s a torrential downpour; make sure to stay dry and safe.",
        "extreme rain": "The rain is relentless; seek shelter and stay dry.",
        "freezing rain": "Watch your step! The world is a slippery slope today.",
        "light snow": "A gentle snow is falling; a perfect day to enjoy the quiet beauty of winter.",
        "snow": "The snow is covering everything in a beautiful white blanket.",
        "heavy snow": "Time for snow boots and hot cocoa; the world is turning into a winter wonderland.",
        "sleet": "Sleet is coming down; it’s a mix of rain and snow.",
        "shower sleet": "Sleet showers are moving through; be cautious on the roads.",
        "light shower snow": "Light snow showers are falling; enjoy the serene winter scene.",
        "shower snow": "Snow showers are moving through; it’s a classic winter day.",
        "heavy shower snow": "Heavy snow showers are expected; stay warm and safe.",
        "mist": "A misty morning; the world is soft and mysterious.",
        "smoke": "Smoke is in the air; be cautious if you’re outdoors.",
        "haze": "Stay cool and hydrated; the haze is turning up the heat.",
        "sand/dust whirls": "Dust and sand are swirling around; it’s a blustery day.",
        "fog": "The fog is thick; drive carefully and watch for low visibility.",
        "sand": "The sand is blowing; it’s a dusty day.",
        "dust": "Dust is in the air; it’s a bit gritty out there.",
        "volcanic ash": "Volcanic ash is in the air; stay indoors and protect your respiratory health.",
        "squalls": "Squalls are moving through; be prepared for sudden changes in weather.",
        "tornado": "A tornado is on the way; seek immediate shelter and stay safe.",
        "drizzle": "Light drizzle is falling; it’s a misty, gentle rain.",
        "thunderstorm": "Thunderstorm approaching! Stay safe and indoors if possible."
    };

    const weatherDescription = data.weather[0].description.toLowerCase();
    const iconFileName = weatherIcons[weatherDescription] || "default.png"; // Default to default.png if no match
    const weatherQuote = weatherQuotes[weatherDescription] || "Keep safe everyone";

    // Update modal content with weather data
    document.getElementById('modalCityName').textContent = data.name;
    document.getElementById('modalWeatherDate').textContent = new Date().toLocaleDateString();
    document.getElementById('modalTemp').textContent = `${data.main.temp}°C`;
    document.getElementById('modalHumidity').textContent = `Humidity Level: ${data.main.humidity}%`;
    document.getElementById('modalDescription').textContent = capitalizeDescription(weatherDescription);
    document.getElementById('modalIcon').src = `js/${iconFileName}`;

    // Display the quote below the weather description
    const quoteElement = document.getElementById('modalQuote');
    quoteElement.classList.add('weather-quote');
    quoteElement.textContent = weatherQuote;

    // Move the quote element to be just after the weather description
    document.getElementById('modalDescription').insertAdjacentElement('afterend', quoteElement);

    // Show modal
    const modal = document.getElementById('weatherModal');
    modal.style.display = "flex";

    // Close modal on click
    const closeButton = document.querySelector('.close');
    closeButton.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', event => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
}

function fetchForecast(city) {
    const apiKey = '15cf7adeb88312572fd7e2ed737f6025';
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    fetch(forecastUrl)
        .then(response => response.json())
        .then(data => {
            displayForecast(data);
        })
        .catch(error => {
            console.error('Error fetching forecast data:', error);
            alert('An error occurred while fetching forecast data');
        });
}

function displayForecast(data) {
    const forecastElement = document.getElementById('forecastContainer');
    forecastElement.innerHTML = '';

    const tempIcons = {
        "extreme cold": "Extreme arctic cold.png",   // for temperatures <= -10°C
        "very cold": "Heavy Snow.png",              // for temperatures between -9°C and 0°C
        "cold": "Light Snow.png",                   // for temperatures between 1°C and 5°C
        "cool": "Freezing Rain Sleet.png",          // for temperatures between 6°C and 10°C
        "mild": "Overcast Frosty.png",              // for temperatures between 11°C and 15°C
        "pleasant": "Pleasant Few Clouds.png",      // for temperatures between 16°C and 20°C
        "warm": "Warm Sunny.png",                   // for temperatures between 21°C and 25°C
        "hot": "Hot Hazy.png",                      // for temperatures between 26°C and 30°C
        "very hot": "Very Hot Moderate Clouds.png", // for temperatures between 31°C and 35°C
        "intense heat": "Intense Heat Clear Skies.png" // for temperatures > 35°C
    };

    // Filter forecast data for noon each day
    const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    // Limit to 3 days
    const threeDayData = dailyData.slice(0, 3);

    threeDayData.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.classList.add('forecast-day');

        const date = new Date(day.dt_txt);
        const temperature = day.main.temp;

        // Determine which icon to display based on the temperature
        let iconFileName;
        if (temperature <= -10) {
            iconFileName = tempIcons["extreme cold"];
        } else if (temperature > -10 && temperature <= 0) {
            iconFileName = tempIcons["very cold"];
        } else if (temperature > 0 && temperature <= 5) {
            iconFileName = tempIcons["cold"];
        } else if (temperature > 5 && temperature <= 10) {
            iconFileName = tempIcons["cool"];
        } else if (temperature > 10 && temperature <= 15) {
            iconFileName = tempIcons["mild"];
        } else if (temperature > 15 && temperature <= 20) {
            iconFileName = tempIcons["pleasant"];
        } else if (temperature > 20 && temperature <= 25) {
            iconFileName = tempIcons["warm"];
        } else if (temperature > 25 && temperature <= 30) {
            iconFileName = tempIcons["hot"];
        } else if (temperature > 30 && temperature <= 35) {
            iconFileName = tempIcons["very hot"];
        } else {
            iconFileName = tempIcons["intense heat"];
        }

        dayElement.innerHTML = `
            <div class="forecast-box">
                <p>${date.toLocaleDateString()}</p>
                <img src="js/${iconFileName}" alt="Weather icon">
                <p>${temperature}°C</p>
            </div>
        `;

        forecastElement.appendChild(dayElement);
    });
}
