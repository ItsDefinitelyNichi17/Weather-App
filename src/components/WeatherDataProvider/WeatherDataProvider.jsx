import {useState, useEffect, createContext} from 'react'
import { getWeatAddres } from '../../utils/helpers/apiHelpers'

export const WeatherData = createContext()

function WeatherDataProvider({children}){
    const [weatLoc, setWeatLoc]= useState({
        addressData: null,
        weatherData: null,
    })
    useEffect(()=>{
        const LocAndWeatherData = async ()=>{
            try{
                const {address , weatherData} = await getWeatAddres()
                setWeatLoc({ addressData : address, weatherData : weatherData})
            }catch(e){
                console.log(e)
            }
        }
        LocAndWeatherData()
    },[])
    
    if(!weatLoc.addressData){
        return(  
        <div className = "loading-component">
            <div>
                <div className = "loading-anim"></div>
                <p>Fetching Data...</p>
            </div>
         </div>)
    }else{
        return(
        <WeatherData.Provider value = {weatLoc}>
            {children}
        </WeatherData.Provider>
    )}
    
}

export default WeatherDataProvider