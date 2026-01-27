export const weatherAPI = async (lon, lat)=>{
    const URL = import.meta.env.VITE_WEATHER_API
    const params = {
        latitude : lat,
        longitude : lon,
        current : ["temperature_2m", "wind_speed_120m", "rain", "wind_direction_120m"],
        hourly : ["temperature_2m", "rain", "wind_speed_180m","wind_direction_120m", "precipitation_probability"],
        past_day : 7,
        forecast_day : 1
    }
    try{
        const paramQuery = new URLSearchParams(params).toString()
        const fetchURL = await fetch(`${URL}?${paramQuery}`)
        console.log("apiisfine")
        if(!fetchURL.ok){
            throw new Error("Can't fetch data")
        }
        const data = await fetchURL.json()
        return data;

    }catch(e){
        console.log(e)
    }
}

export const locationAPI = async () =>{
    return new Promise((resolve, reject)=>{
        navigator.geolocation.getCurrentPosition(
        function success(pos){
            resolve(pos.coords) 
        }, 
        function error(e){
            reject(new Error("position failed to fetch : " + e))
        }
    )
    })
  
}

export const reverseGeolocAPI = async (lon, lat)=>{
    const APIKEY = import.meta.env.VITE_GEOPIFY_API
    const URL = `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${APIKEY}`
    try{
        const fetchURL = await fetch(URL)
        if(!fetchURL.ok){
            throw new Error("cannot fetch reverseGEO")
        }
        const data = await fetchURL.json()
        return data
    }catch(e){
        console.log(e)
    }
}


