const API_KEY = "ea95a5c399064b22a0873118261606";

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url =
    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("weatherResult").style.display = "block";

        document.getElementById("cityName").innerText =
        `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerText =
        `${data.current.temp_c}°C`;

        document.getElementById("condition").innerText =
        data.current.condition.text;

        document.getElementById("humidity").innerText =
        `${data.current.humidity}%`;

        document.getElementById("wind").innerText =
        `${data.current.wind_kph} km/h`;

        document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

    }
    catch(error){
        alert("City not found!");
        console.log(error);
    }
}