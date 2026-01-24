import './WeekStatus.css'

function WeekStatus(){
    return(

        //make the days-week a component
    <div className = 'week-status'>
        <p className = 'title-weekly'>
            Average Weekly Temparature
        </p>
        
        <div className="days-week">
            <h2>Mon</h2>
            <h1>30C</h1>
        </div>
        <div className="days-week">
            <h2>Tue</h2>
        </div>
        <div className="days-week">
            <h2>Wed</h2>
        </div>
        <div className="days-week">
            <h2>Thu</h2>
        </div>
        <div className="days-week">
            <h2>Fri</h2>
        </div>
        <div className="days-week">
            <h2>Sat</h2>
        </div>
    </div>)
}

export default WeekStatus