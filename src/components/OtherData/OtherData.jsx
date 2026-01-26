import './OtherData.css'
import {useRef, useContext} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider'
function OtherData(){

    const otherData = useContext(WeatherData)
    const data = useRef({
        windSpeed : null,
        windDirection : null,
        rain : null
    })
    if(otherData.weatherData){
        const rain = otherData.weatherData.current.rain
        data.current.windSpeed = otherData.weatherData.current.wind_speed_120m   
        data.current.windDirection = otherData.weatherData.current.wind_direction_120m
        if(rain === 0){
            data.current.rain = "No Rain"
        }else if(rain > 10){
            data.current.rain = "Violent Rain"
        }else if(rain > 5.0){
            data.current.rain = "Heavy Rain"
        }else if(rain > 1.0){
            data.current.rain = "Moderate Rain"
        }else if(rain > 0.1){
            data.current.rain =  "Ligh Rain"
        }else{
            data.current.rain = "Error"
        }       
    }

    return(
        <div className="other-data">
            <div className="wind-speed">
                <h1>Wind Speed</h1>
                <h2>{data.current.windSpeed} km/h</h2>
            </div>
            <div className="wind-direction">
                <h1>Wind Direction</h1>
                <h2>{data.current.windDirection}°</h2>
            </div>
            <div className="rain">
                <h1>Rain Status</h1>
                <h2>{data.current.rain}</h2>
            </div>

        </div>
    )
}

export default OtherData