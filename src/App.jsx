import TodayTemp from './components/TodayTemp/CurrentTemp.jsx'
import WeekStatus from './components/WeekStatus/WeekStatus.jsx'
import HourlyStatus from './components/HourlyStatus/HourlyStatus.jsx'
import OtherData from './components/OtherData/OtherData.jsx'
import WeatherDataProvider from './components/WeatherDataProvider/WeatherDataProvider.jsx'

function App() {
  return (
    <div className = 'main'>
      <div className = 'weather-container'>
        <WeatherDataProvider>
          <TodayTemp></TodayTemp>
          <WeekStatus></WeekStatus>
          <HourlyStatus></HourlyStatus>
          <OtherData></OtherData>
        </WeatherDataProvider>
      </div>
    </div>
  
  )
}
export default App
