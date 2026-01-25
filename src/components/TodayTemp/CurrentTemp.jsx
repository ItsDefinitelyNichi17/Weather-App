import './CurrentTemp.css'
import {useState, useRef, useEffect, useContext} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider';
import Clock from './Clock';


function TodayTemp(){
    const weatherData = useContext(WeatherData)
    let country = useRef()
    let city = useRef()
    let temp = useRef()

    if(weatherData.addressData){
        country.current = weatherData.addressData.features[0].properties.country
        city.current =  weatherData.addressData.features[0].properties.city
        temp.current = weatherData.weatherData.current.temperature_2m 
    }
    console.log(weatherData)
    return(
        <div className = "today-temp">
            <h3>{city.current}, {country.current}</h3>
            <Clock/>
            <h1>{Math.ceil(temp.current)} °C</h1>
        </div>
    )
}

export default TodayTemp

