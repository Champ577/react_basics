import { useEffect, useState } from "react";

function Effect(){
    const [count,setCount]=useState(0);
    const [data,setData]=useState(0);
    function user(){
        console.log("using user")
    }

     function callOnce(){
        console.log("call once user")
    }

    useEffect(() => {
        user()
    },[count])
    useEffect(()=>{
callOnce()
    },[])


return(
    <div>
        <h1>Use Effect</h1>
        <button onClick={()=>setCount(count+1)}>Counter: {count}</button>
        <button onClick={()=>setData(data+1)}>Data: {data}</button>
    </div>
)
}

export default Effect;

