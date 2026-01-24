import TodayTemp from './components/TodayTemp/CurrentTemp.jsx'
import WeekStatus from './components/WeekStatus/WeekStatus.jsx'
import HourlyStatus from './components/HourlyStatus/HourlyStatus.jsx'
import OtherData from './components/OtherData/OtherData.jsx'

function App() {
  return (
    <div className = 'main'>
      <div className = 'weather-container'>
        <TodayTemp></TodayTemp>
        <WeekStatus></WeekStatus>
        <HourlyStatus></HourlyStatus>
        <OtherData></OtherData>
      </div>
    </div>
  
  )
}
export default App
