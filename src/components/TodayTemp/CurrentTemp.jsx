import './CurrentTemp.css'
import {useState, useRef, useEffect, useContext} from 'react'
import { getWeatAddres } from '../../utils/helpers/apiHelpers';
import { WeatherData } from '../WeatherDataProvider/WeatherDataProvider';
import Clock from './Clock';



function TodayTemp(){
    const weatherData = useContext(WeatherData)
    const intervalID  = useRef(null)
    const [allData, setAllData] = useState({
        country : null,
        city : null,
        temp : null
    })

    /** Persistent State Update:
     * To actively update the temp every 2 mins
     *  -first useEffect data: used to initilized the initial value sent by the weatherData
     *  -seconds useEffects: update the value without being dependent on the weatherData. uses the getWeatAddress()
    */

    useEffect(()=>{
        if(weatherData.addressData){
            setAllData({
                country : weatherData.addressData.features[0].properties.country,
                city :  weatherData.addressData.features[0].properties.city,
                temp : weatherData.weatherData.current.temperature_2m 
            }) 
        }
    },[weatherData])

    useEffect(()=>{
        intervalID.current = setInterval( async ()=>{
            const {address, weatherData} = await getWeatAddres();
            setAllData({
                country : address.features[0].properties.country,
                city : address.features[0].properties.city,
                temp : weatherData.current.temperature_2m
            })
        },120000)
        return ()=> clearInterval(intervalID.current)
    },[])

    return(
        <div className = "today-temp">
            <h3>{allData.city}, {allData.country}</h3>
            <Clock/>
            <h1>{Math.ceil(allData.temp)} °C</h1>
        </div>
    )
}

export default TodayTemp

