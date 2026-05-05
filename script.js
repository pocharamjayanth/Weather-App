const apiKey = "53ffdd6e419755a401db290be6218436";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.getElementById("weatherIcon");
const weatherBox = document.getElementById("weatherBox");

async function checkWeather(city) {
    if (!city) return;

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            alert("City not found. Please check the spelling!");
            return;
        }

        const data = await response.json();

        // Updating UI elements
        document.getElementById("city").innerHTML = data.name;
        document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerHTML = data.weather[0].description;
        
        // Dynamic Icon fetching
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        // Smoothly show the weather box
        weatherBox.style.display = "block";
        
        // Clear input after search
        cityInput.value = "";

    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

// Click listener
searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

// Enter key listener for better UX
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(cityInput.value);
    }
});