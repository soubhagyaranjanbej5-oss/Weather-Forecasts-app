
const startbtn=document.querySelector(".start");
const search=document.querySelector("#inputfield");
const searchIcon=document.querySelector("#searchIcon");
const desc=document.querySelector("#desc");
const temp=document.querySelector("#temp");
const cityName=document.querySelector("#city");
const wind=document.querySelector("#windSpeed");
const humiditySpeed=document.querySelector("#humiditySpeed");
const goHome=document.querySelector(".homebtn");
const icon=document.querySelector("#icon");
const mainbox1=document.querySelector(".mainbox1");
const mainbox2=document.querySelector(".mainbox2");
const mainbox3=document.querySelector(".mainbox3");


startbtn.addEventListener("click",()=>{
    mainbox1.classList.add("inactive");
    mainbox2.classList.remove("inactive");
});

function changeIcon(weatherMain){
    let icons={
        Clouds: "/Weather app/images/clouds.png",
        Rain: "/Weather app/images/rain.png",
        Mist: "/Weather app/images/mist.png",
        Haze: "/Weather app/images/haze.png",
        Snow: "/Weather app/images/snow.png",
        Clear: "/Weather app/images/clear.png"
    };

    icon.src=icons[weatherMain] || "/Weather app/images/clear.png";
}

const url="https://api.openweathermap.org/data/2.5/weather?";
const apiKey="da86507758b22da38618e20675337217";

async function getWeatherData(city) {
    let finalUrl=`${url}q=${city}&appid=${apiKey}`;
    let weatherData = await fetch(finalUrl).then(res=>res.json());
    console.log(weatherData);

    if(weatherData.cod == 404){
        mainbox2.classList.add("inactive");
        mainbox3.classList.remove("inactive");

        desc.innerHTML="description";
        temp.innerHTML="0°c";
        cityName.innerHTML="New York";
        wind.innerHTML="0km/h";
        humiditySpeed.innerHTML="0%";
        search.value="";
        icon.src="/Weather app/images/clear.png";

        return;
    }

    desc.innerHTML=weatherData.weather[0].description;
    temp.innerHTML=Math.round(weatherData.main.temp-273.15)+"°c";
    cityName.innerHTML=weatherData.name;
    wind.innerHTML=weatherData.wind.speed+"km/h";
    // humidity.innerHTML=weatherData.main.humidity+"%";
    humiditySpeed.innerHTML=weatherData.main.humidity+"%";

    changeIcon(weatherData.weather[0].main);
}

searchIcon.addEventListener("click",()=>{
    console.log("Button click ho gaya!",search.value);
    getWeatherData(search.value);
})

search.addEventListener("keypress",(e)=>{
        if(e.key=="Enter"){
        getWeatherData(search.value);
    }
})

    goHome.addEventListener("click",()=>{
        mainbox3.classList.add("inactive");
        mainbox1.classList.remove("inactive");
    })