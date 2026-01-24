import './CurrentTemp.css'
import {useState, useRef, useEffect} from 'react'
import {weatherAPI, locationAPI, reverseGeolocAPI} from '../../api/weatherApi'

function TodayTemp(){
    const [time, setTime] = useState(new Date());
    const intervalID = useRef(null)
    const hours = useRef('')
    const minutes = useRef('')
    const seconds = useRef('')

    const coordinates = useRef(null)
    const locationData= useRef({
        city : "",
        country : ""
    })

    useEffect(()=>{
        intervalID.current = setInterval(()=>{
            setTime(new Date())
            hours.current = time.getHours() < 13 ?  time.getHours() : Math.ceil(time.getHours() - 12) 
            minutes.current = time.getMinutes()
            seconds.current = time.getSeconds()
        },1000)

        return(() => clearInterval(intervalID.current))
    },[time])
    
    //learn the behavior of an async await or the promise then objetc
    useEffect(()=>{
        const LocAndWeatherData = async ()=>{
            coordinates.current = await locationAPI()
            const lon = coordinates.current.longitude
            const lat = coordinates.current.latitude

            const address = await reverseGeolocAPI(lon, lat);
            const weatherData = await weatherAPI(lon, lat)

            console.log(weatherData)
            locationData.current.city = address.features[0].properties.city
            locationData.current.country = address.features[0].properties.country
        }
        LocAndWeatherData()
    },[])


    return(
        <div className = "today-temp">
            <h3>{locationData.current.city}, {locationData.current.country}</h3>
            <p>{timeF(hours.current)} : {timeF(minutes.current)} : {timeF(seconds.current)} </p>
            <h1>30° C</h1>
        </div>
    )
}

function timeF(n){
    return n < 10 ? '0' + n : n;
}

export default TodayTemp