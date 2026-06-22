const apiKey="YOUR_API_KEY";

const cityInput=document.getElementById("cityInput");

const searchBtn=document.getElementById("searchBtn");

const weather=document.getElementById("weather");

async function getWeather(city){

try{

weather.innerHTML=

'<p class="loading">Loading...</p>';

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

);

if(!response.ok){

throw new Error("City not found");

}

const data=await response.json();

displayWeather(data);

}

catch(error){

weather.innerHTML=

`<p class="error">

${error.message}

</p>`;

}

}

function displayWeather(data){

const today=new Date();

weather.innerHTML=

`

<div class="weather-card">

<h2>

${data.name},

${data.sys.country}

</h2>

<p class="date">

${today.toDateString()}

</p>

<img src=

"https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"

>

<h3>

${data.weather[0].description}

</h3>

<div class="temp">

${data.main.temp}°C

</div>

<div class="info">

<div>

💧

<p>

${data.main.humidity}%

</p>

</div>

<div>

💨

<p>

${data.wind.speed}

m/s

</p>

</div>

</div>

</div>

`;

}

searchBtn.addEventListener("click",()=>{

const city=

cityInput.value.trim();

if(city===""){

alert("Enter a city");

return;

}

getWeather(city);

});

cityInput.addEventListener(

"keypress",

function(e){

if(e.key==="Enter"){

searchBtn.click();

}

}

);