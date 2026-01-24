import './HourlyStatus.css'

function HourlyStatus(){
    return(
         //make this a component
        <div className = 'hourly-status'>
            <ul className = 'time-intervals'>
               
                <li>
                    <p>12 am</p>
                </li>
                <li>
                    <p>3 am</p>
                </li>
                <li>
                    <p>6 am</p>
                </li>
                <li>
                    <p>12 pm</p>
                </li>
                <li>
                    <p>3pm</p>
                </li>
                <li>
                    <p>6 pm</p>
                </li>
            </ul>
        </div>
    )
}

export default HourlyStatus