import {useState, useRef, useEffect, useContext} from 'react'

function Clock(){
    const [time, setTime] = useState(new Date());
    const intervalID = useRef(null)
    const hours = useRef('')
    const minutes = useRef('')
    const seconds = useRef('')

    useEffect(()=>{
        intervalID.current = setInterval(()=>{
            setTime(new Date())
            hours.current = time.getHours() < 13 ?  time.getHours(): Math.ceil(time.getHours() - 12) 
            minutes.current = time.getMinutes()
            seconds.current = time.getSeconds()
        },1000)

        return(() => clearInterval(intervalID.current))
    },[time])


    return(<p>{timeF(hours.current)} : {timeF(minutes.current)} : {timeF(seconds.current)} </p>)
}

function timeF(n){
    return n < 10 ? '0' + n : n;
}

export default Clock