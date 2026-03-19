import { useState } from 'react'
function Condition(){
  const [count,setCount] = useState(0)   
    return(
        <div>
    {/* <button onClick={()=>setDisplay(!display)}>Toggle</button>            */}
    {/* {display?<h2>Sachin kumar</h2>:null} */}
    {/* {display?<User />:null} */}
    <button onClick={()=>setCount(count+1)}>Click Me</button>
    {
      count ==0?<h1>Condition {count}</h1>
      :count ==1?<h1>Condition {count}</h1>
      :count ==2?<h1>Condition {count}</h1>
      :count ==3?<h1>Condition {count}</h1>
      :count ==4?<h1>Condition {count}</h1>
      :null
    }
        </div>
    )
}

export default Condition;