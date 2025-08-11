//weather.js
const weatherData = [
    { city: "Seoul", temp: "24°C", desc: "맑음" },
    { city: "Busan", temp: "20°C", desc: "흐림" },
    { city: "Jeju", temp: "22°C", desc: "비" },
];

const refreshBtn = document.querySelector('#refresh_btn')
const weather = document.querySelector('main .weather')
console.log(refreshBtn, weather);