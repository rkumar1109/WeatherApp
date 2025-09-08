const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const weather = document.getElementById("weather");
const weatherImage = document.getElementById("weather-img");
const windSpeed = document.getElementById("wind-speed");
const localTime = document.getElementById("local-time");
const searchField = document.getElementById("city");
const searchButton = document.getElementById("search");
let cityInput = "Gaya";

const fetchData = async (cityInput) => {
    const url = `https://api.weatherapi.com/v1/current.json?key=4abf9b538e1343b3bcf62815250709&q=${cityInput}&aqi=yes`

    const data = await fetch(url);
    const json = await data.json();
    console.log(json);

    let name = json.location.name;
    let temp = json.current.temp_f;
    let weath = json.current.condition.text;
    let weathImg = json.current.condition.icon;
    let localtime = json.location.localtime;
    let wind = json.current.wind_kph;

    cityName.innerText = name;
    temperature.innerText = `${temp} °F`;
    weather.innerText = weath;
    windSpeed.innerText = `${wind} kph`;
    localTime.innerText = localtime;
    let imgTag = document.getElementById("weather-img");
    imgTag.src = "https:" + weathImg;
}

fetchData(cityInput);

const searchData = (e) => {
    e.preventDefault();
    cityInput = searchField.value.trim();
    if (cityInput) {
        fetchData(cityInput);
    }
};

searchButton.addEventListener("click", searchData);