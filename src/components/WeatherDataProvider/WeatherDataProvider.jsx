import {useState, useRef, useEffect, createContext} from 'react'
import {weatherAPI, locationAPI, reverseGeolocAPI} from '../../api/weatherApi'

export const WeatherData = createContext()

function WeatherDataProvider({children}){
    const IntervalID = useRef()
    const coordinates = useRef(null)
    const [weatLoc, setWeatLoc]= useState({
        addressData: null,
        weatherData: null,
    })
    
    useEffect(()=>{
            const LocAndWeatherData = async ()=>{
                try{
                    coordinates.current = await locationAPI()
                    const lon = coordinates.current.longitude
                    const lat = coordinates.current.latitude

                    const [address, weatherData] = await Promise.all([
                        await reverseGeolocAPI(lon, lat),
                        await weatherAPI(lon, lat)
                    ])

                    setWeatLoc({ addressData : address, weatherData : weatherData})
                }catch(e){
                    console.log(e)
                }
            }
            LocAndWeatherData()
        },[])

    return(
        <WeatherData.Provider value = {weatLoc}>
            {children}
        </WeatherData.Provider>
       
    )
}

export default WeatherDataProvider