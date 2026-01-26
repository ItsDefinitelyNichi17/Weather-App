
function DaysComponent(props){
    const {day, temp, time} = props
    return(
        <div className="days-week">
            <h1>{temp} °C</h1>
            <div>
                <p>{time.slice(0, 10)}</p>
            </div>
        </div>
    )
}

export default DaysComponent