async function getweather() {
  const apiKey = "27af2864a3d24be2d7d3f80fff62cf83";
  const city = document.getElementById("cityinput").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("city nor found");

    const data = await response.json();
    const weather_info = document.getElementById("weatherInfo");

    weather_info.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
      <p>🌡️ Temperature: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon">`;
  } catch (error) {
    document.getElementById("weatherInfo").innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
