import './WeekStatus.css'
import {useState, useEffect, useContext, useRef} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider'
function WeekStatus(){

    const weatherData = useContext(WeatherData)

    const weeklyData = useRef(null)

    if (weatherData.addressData){
        weeklyData.current = [
            {day : 'Mon', 
            temp : weatherData.weatherData.hourly.temperature_2m[12],
            time : weatherData.weatherData.hourly.time[12]}
        ]
    }
    return(
    <div className = 'week-status'>
        <p className = 'title-weekly'>
            Average Weekly Temparature Prediction
        </p>
        
        <div className="days-week">
            <h2>{weeklyData.current.day}</h2>
            <h1>{weeklyData.current.temp}</h1>
        </div>
  
    </div>)
}

export default WeekStatus