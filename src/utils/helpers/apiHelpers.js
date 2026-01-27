import {weatherAPI, locationAPI, reverseGeolocAPI} from '../../utils/api/weatherApi'

export async function getWeatAddres(){
    const coordinates = await locationAPI()
    const lon = coordinates.longitude
    const lat = coordinates.latitude
    const [address, weatherData] = await Promise.all([
        await reverseGeolocAPI(lon, lat),
        await weatherAPI(lon, lat)
    ])
    return {address, weatherData}
}