const images=[

"https://picsum.photos/id/1015/500/300",

"https://picsum.photos/id/1016/500/300",

"https://picsum.photos/id/1018/500/300"

];

let index=0;

function nextImage(){

index++;

if(index>=images.length){

index=0;

}

document.getElementById("slider").src=
images[index];

}

function previousImage(){

index--;

if(index<0){

index=images.length-1;

}

document.getElementById("slider").src=
images[index];

}
async function getWeather(){

let city=document.getElementById("city").value;

let apiKey="d2ead3b5eeec3e11ec5a736c0a946915";

let url=
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response=await fetch(url);

let data=await response.json();

document.getElementById("weather").innerHTML=

`
<h3>${data.name}</h3>

<p>Temperature :
${data.main.temp} °C</p>

<p>Weather :
${data.weather[0].main}</p>

`;

}