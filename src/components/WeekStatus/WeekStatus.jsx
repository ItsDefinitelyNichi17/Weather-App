import './WeekStatus.css'
import {useContext, useRef} from 'react'
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider'
import DaysComponent from './DaysComponent'
function WeekStatus(){

    const weatherData = useContext(WeatherData)

    const weeklyData = useRef(null)
    let weeklyComponents = []

    if (weatherData.addressData){
        weeklyData.current = [
        {temp : weatherData.weatherData.hourly.temperature_2m[12], time : weatherData.weatherData.hourly.time[12]},
        {temp : weatherData.weatherData.hourly.temperature_2m[36], time : weatherData.weatherData.hourly.time[36]},
        {temp : weatherData.weatherData.hourly.temperature_2m[60], time : weatherData.weatherData.hourly.time[60]},
        {temp : weatherData.weatherData.hourly.temperature_2m[84], time : weatherData.weatherData.hourly.time[84]},
        {temp : weatherData.weatherData.hourly.temperature_2m[108], time : weatherData.weatherData.hourly.time[108]},
        {temp : weatherData.weatherData.hourly.temperature_2m[132], time : weatherData.weatherData.hourly.time[132]},
        {temp : weatherData.weatherData.hourly.temperature_2m[156], time : weatherData.weatherData.hourly.time[156]}
        ]
        weeklyComponents = weeklyData.current.map((element, i)=>{
            return <DaysComponent 
            temp = {element.temp}
            time = {element.time}
            key = {i}/>
        })
    }

    return(
    <div className = 'week-status'>
        <p className = 'title-weekly'>
            Average Weekly Temparature Prediction
        </p>
           {weeklyComponents}
    </div>)
}


export default WeekStatus