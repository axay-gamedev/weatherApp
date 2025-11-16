
 const apiKey = '0921d08403218db1cebdb5df6b1107d1';

const cityN = document.querySelector('.inputBar');
const wIcon = document.querySelector('.wImage');
const sButton = document.querySelector('.searchIcon');
const boxCon = document.querySelector('.container');
cityN.addEventListener('keyup' , function(event){


    if (event.key === 'Enter'){
        getWeather(cityN.value);
         cityN.value='';
    }
   
})

sButton.addEventListener('click', ()=>{

    getWeather(cityN.value);
   cityN.value='';

})


  async function getWeather(city){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    const temp_ = data.main.temp;
    document.querySelector('.temp').innerHTML = Math.round(temp_) +'°C'; 
     document.querySelector('.cityName').innerHTML = data.name;
     document.querySelector('.tempMax').innerHTML = `H: ${Math.round(data.main.temp_max)}°C`;
     document.querySelector('.humidity').innerHTML = `Humidity <br> ${data.main.humidity}%`;
      document.querySelector('.windsp').innerHTML = `WindSpeed <br> ${data.wind.speed}m/s`;
     document.querySelector('.tempMin').innerHTML = `L: ${Math.round(data.main.temp_min)}°C`;
     
       boxCon.classList.remove("fade-in");
    void boxCon.offsetWidth;
    boxCon.classList.add("fade-in");

     const id = data.weather[0].id;
     wIcon.src = getWeatherIcon(id);
    document.querySelector('.status').innerHTML = data.weather[0].description;

run(city);










  }
 
  navigator.geolocation.getCurrentPosition((position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    userLocWeather(lat, lon);
   
});
async function userLocWeather(lat, lon){
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
     const response = await fetch(url);
    const data = await response.json();
    getWeather(data.name);
     
}



function getWeatherIcon(id){
    console.log(id);
    if (id <= 232) return 'storm.png';
    if (id <= 321) return 'rain.png';
    if (id <= 531) return 'rain.png';
    if (id <= 622) return 'snow.png';
    if (id <= 781) return 'sun.png';
    if (id <= 800) return 'sun.png';
    else return 'rain.png';
}

async function weekForecast(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

function getForecast(data) {
  const result = [];
  const usedDates = new Set();

  for (let item of data.list) {
    const date = item.dt_txt.substring(0, 10); // "YYYY-MM-DD"

    if (!usedDates.has(date)) {
      const tempC = (item.main.temp - 273.15).toFixed(1);
      const weatherID = item.weather[0].id; // <-- THIS is the weather ID

      result.push({
        date: date,
        temp: tempC,
        id: weatherID
      });

      usedDates.add(date);
    }

    if (result.length === 4) break;
  }

  return result;
}

async function run(city) {
  const data = await weekForecast(city);
  const result = getForecast(data);
  renderForecast(result);
}



function renderForecast(forecast) {
  const container = document.getElementById("forecastContainer");
  container.innerHTML = ""; // Clear previous

  forecast.forEach(day => {
    const icon = getWeatherIcon(day.id);

    container.innerHTML += `
      <div class="tinyCard">
        <div class="day">${formatDate(day.date)}</div>
        <img src="${icon}" class="miniIcon">
        <div class="temp1_">${Math.round(day.temp)}°C</div>
      </div>
    `;
  });
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short"
  });
}