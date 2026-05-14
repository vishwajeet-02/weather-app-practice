const apiKey = "d6363499cfee6d9ad0ef332254b9ee21";

const searchBtn =
 document.getElementById("searchBtn");

searchBtn.addEventListener("click",getWeather);

async function getWeather() {
    const city = document.getElementById("city").value;
    if(city ===""){
        alert("Please enter city name");
    return;
}
const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
const response = await fetch(url);
const data = await response.json();
if(data.cod =="404"){
    alert("City not found");
    return;
}
    document.getElementById("temp").innerHTML = Math.round(data.main.temp) +"°C";
    document.getElementById("cityName").innerHTML = data.name;

     document.getElementById("weatherText").innerHTML = data.weather[0].main;
      document.getElementById("humidity").innerHTML = data.main.humidity + "%";
       document.getElementById("wind").innerHTML = data.wind.speed + "km/h";
        document.getElementById("cloud").innerHTML = data.clouds.all + "%";
       const icon = data.weather[0].icon;
        document.getElementById("icon").src=`https//openweathermap.org/img/wn/${icon}@4x.png`;


}