import './HourlyStatus.css'
import { useContext, useRef} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider'
import {IoRainy} from "react-icons/io5"

function HourlyStatus(){

    const weatherData = useContext(WeatherData)
    const tempHours = useRef([
        {temp : null, chance : null},
        {temp : null, chance : null},
        {temp : null, chance : null},
        {temp : null, chance : null},
        {temp : null, chance : null},
        {temp : null, chance : null}
    ])
    if(weatherData.weatherData){
        tempHours.current[0] = {temp : weatherData.weatherData.hourly.temperature_2m[0], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[0]}
        tempHours.current[1] = {temp : weatherData.weatherData.hourly.temperature_2m[3], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[3]}
        tempHours.current[2] = {temp : weatherData.weatherData.hourly.temperature_2m[6], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[6]}
        tempHours.current[3] = {temp : weatherData.weatherData.hourly.temperature_2m[12], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[12]}
        tempHours.current[4] = {temp : weatherData.weatherData.hourly.temperature_2m[15], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[15]}
        tempHours.current[5] = {temp : weatherData.weatherData.hourly.temperature_2m[18], 
                                chance : weatherData.weatherData.hourly.precipitation_probability[18]}
    }
    
    return(
        <div className = 'hourly-status'>
            <ul className = 'time-intervals'>
                <li>
                    <p>12 am</p>
                    <h1>{tempHours.current[0].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[0].chance}%</p>
                </li>
                <li>
                    <p>3 am</p>
                    <h1>{tempHours.current[1].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[1].chance}%</p>
                </li>
                <li>
                    <p>6 am</p>
                    <h1>{tempHours.current[2].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[2].chance}%</p>
                </li>
                <li>
                    <p>12 pm</p>
                    <h1>{tempHours.current[3].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[3].chance}%</p>
                </li>
                <li>
                    <p>3pm</p>
                    <h1>{tempHours.current[4].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[4].chance}%</p>
                </li>
                <li>
                    <p>6 pm</p>
                    <h1>{tempHours.current[5].temp}°C</h1>
                    <IoRainy style = {{fontSize: '25px'}}></IoRainy>
                    <p>{tempHours.current[5].chance}%</p>
                </li>
            </ul>
        </div>
    )
}

export default HourlyStatus