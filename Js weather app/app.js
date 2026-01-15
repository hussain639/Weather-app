const input = document.getElementById("input")
const city = document.getElementById("city")
const temp = document.getElementById("temp")
const condition = document.getElementById("condition")
const windSpeed = document.getElementById("Wind-Speed")
const humidity = document.getElementById("Humidity")
const pressure = document.getElementById("Pressure")
const UVrays = document.getElementById("UV-rays")

async function getWeatherData() {
    
    // event.preventDefault()
    try {
       const cityName = input.value
        
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=1f4ee1dd4b6f4d4aaac142934261201&q=${cityName}&aqi=no`)
        const newResp = await response.json()
        city.textContent = newResp.location.name
        temp.textContent = `${newResp.current.temp_c}℃`
        condition.textContent=newResp.current.condition.text
        windSpeed.textContent = `${newResp.current.wind_kph}kph`
        humidity.textContent = `${newResp.current.humidity}%`
        pressure.textContent = `${newResp.current.pressure_in}hPa`
        UVrays.textContent = newResp.current.uv

        input.value=""
       
    }
    


    catch (e) {
        city.textContent="Incorrect city"

    }

}
