
function DaysComponent(props){
    const {day, temp, time} = props
    return(
        <div className="days-week">
            <h1>{temp} °C</h1>
            <p>{time.slice(0, 10)}</p>
        </div>
    )
}

export default DaysComponent