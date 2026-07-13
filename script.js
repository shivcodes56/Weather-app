console.log("js loaded");
const form = document.getElementById("weather-app");
const cityInput = document.getElementById("city");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const status = document.getElementById("status");
let currentTemp = null;
// creates a variable to remember the current temperature
//function to show the given temperature and this code runs when ever the button is clicked
function updateTemperatureDisplay() {
    if (currentTemp === null) return;
    temperature.textContent = isCelsius
        ? `Temperature:${currentTemp}°C`
        : `Temperature:${((currentTemp * 9) / 5 + 32).toFixed(1)}°F`;
}
const unitToggle = document.getElementById("unit-toggle");
let isCelsius = true;  // let is used if we want to change the values const is for permanent values 
unitToggle.addEventListener("click", function () {
    isCelsius = !isCelsius;
    if (isCelsius) {
        unitToggle.textContent = "Switch to F";
    } else {
        unitToggle.textContent = "Switch to C";
    }
    updateTemperatureDisplay();
});
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const city = cityInput.value;
    cityName.textContent = city;
    console.log(city);
    status.textContent = "Loading...";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=f54662d5f33015b8ef8e5e2cbc15c1b2`)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data);
            currentTemp = data.main.temp;
            updateTemperatureDisplay();
            status.textContent = "Weather Loaded";
            description.textContent =
                `Description:${data.weather[0].description}`
            humidity.textContent =
                `Humidity:${data.main.humidity}%`
            windSpeed.textContent =
                `Wind Speed:${data.wind.speed} m/s`
        })
        .catch(function (error) {
            status.textContent = "City not Found. Try again"
        });
})