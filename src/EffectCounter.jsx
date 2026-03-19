import { useEffect } from "react";

const EffectCounter=({count,data})=>{
    const handleCounter=()=>{
        console.log("handleCounter called...")
    }
    const handleData=()=>{
        console.log("handle data");
    }
    // handleCounter();
    useEffect(()=>{handleCounter()},[])
    useEffect(()=>{handleData()},[data])
    return(
        <div>
            Counter value: {count}
            Data value: {data}
        </div>
    )
}

export default EffectCounter;