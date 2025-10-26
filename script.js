const apikey = "058a911e6ffc16e47df3b0ba56811640";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox =document.querySelector(".search input");
const searchBtn =document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon")



async function checkWether(city) {
  const response = await fetch(apiUrl + city + `&appid=${apikey}`);

  if(response.status == 404){
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  }

  else{
    
  var data = await response.json();

 

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp)+ "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == 'Clouds'){
      weatherIcon.src = 'https://i.pinimg.com/1200x/77/c1/56/77c156b0888f37b0d75f552eebd9f5ef.jpg'
    }

else if(data.weather[0].main == "Clear"){
weatherIcon.src = "https://in.pinterest.com/pin/603552787602848223/";
}
else if(data.weather[0].main == "Rain"){
weatherIcon.src = "https://in.pinterest.com/pin/326229566776434886/";
}
else if(data.weather[0].main == "Drizzle"){
weatherIcon.src = "https://in.pinterest.com/pin/642748178104067448/";
}
else if(data.weather[0].main == "Mist"){
weatherIcon.src = "image\download.jpg";
    
}

document.querySelector(".weather").style.display ="block";
    document.querySelector(".error").style.display = "none";

}

}

searchBtn.addEventListener('click', () => {
  checkWether(searchBox.value);
});

