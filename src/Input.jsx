import { useState } from "react"
function Input(){
        const [name,setName]= useState("")
          const [age,setAge]= useState("")
          const [email,setEmail]= useState("")
          const handleClear =()=>{
            setName('')
            setAge('')
            setEmail('')
          }
          return (
            <>
            <h1>Input field in React js </h1>  
             <input type="text" value={name} placeholder='Enter user name' onChange={(event)=>setName(event.target.value)} />
             <input type="text" value={age} placeholder='Age' onChange={(event)=>setAge(event.target.value)} />
             <input type="text" value={email} placeholder='Email' onChange={(event)=>setEmail(event.target.value)} />
             <h2>{name}{age}{email}</h2>
             <button onClick={handleClear}>Clear</button>
            </>
          )
}

export default Input;