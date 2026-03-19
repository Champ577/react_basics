import { useEffect, useState } from "react";

const Counter = ()=>{
    const [count,setCount] = useState(0)
    const [data,setData] = useState(0)
    const [display,setDisplay] = useState(true)
    useEffect(()=>{
        console.log("Mounting")
    })

    useEffect(()=>{
        console.log("Updating")
    },[count])
    useEffect(()=>{
       return()=>{
        console.log("Unmonting")
       } 
    },[])
    return(
        <div>
            <h2>Toggle {display?"Show":"Hide"}</h2>
            <button onClick={()=>setCount(count+1)}>Counter: {count}</button>
            <button onClick={()=>setData(data+1)}>Data: {data}</button>
            <button onClick={()=>setDisplay(!display)}>Toogle</button>
        </div>
    )
}

export default Counter;