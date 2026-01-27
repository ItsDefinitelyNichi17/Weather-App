import './OtherData.css'
import {useEffect, useState, useContext} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider'

function OtherData(){
    const otherData = useContext(WeatherData)
    const [data, setData] = useState({
        windSpeed : null,
        windDirection : null,
        rain : null
    })
    useEffect(()=>{
        if(otherData.weatherData){
            const rain = otherData.weatherData.current.rain
            const rainString = checkRainStatus(rain)     
            setData({
                windSpeed : otherData.weatherData.current.wind_speed_120m,
                windDirection : otherData.weatherData.current.wind_direction_120m,
                rain : rainString
            })
        }
    },[otherData])
    
    return(
        <div className="other-data">
            <div className="wind-speed">
                <h1>Wind Speed</h1>
                <h2>{data.windSpeed} km/h</h2>
            </div>
            <div className="wind-direction">
                <h1>Wind Direction</h1>
                <h2>{data.windDirection}°</h2>
            </div>
            <div className="rain">
                <h1>Rain Status</h1>
                <h2>{data.rain}</h2>
            </div>

        </div>
    )
}

function checkRainStatus(val){
    const rain = val
    if(rain === 0){
        return "No Rain"
    }else if(rain > 10){
        return "Violent Rain"
    }else if(rain > 5.0){
        return "Heavy Rain"
    }else if(rain > 1.0){
        return "Moderate Rain"
    }else if(rain > 0.1){
        return "Ligh Rain"
    }else{
        return "Error"
    }
}

export default OtherData