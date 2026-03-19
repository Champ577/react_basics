import { useState } from "react";

function Radio(){
    const [gender,setGender] =useState("male")
    const [city,setCity] = useState('delhi')
    return(
        <div>
            <h3>Radio</h3>
            <input type="radio" checked={gender=='male'} value="male" onChange={(e)=>setGender(e.target.value)} name="gender" id="male" /><label htmlFor="male">Male</label><br />
            <input type="radio"  checked={gender=='female'}  value="female" onChange={(e)=>setGender(e.target.value)} name="gender" id="female" /><label htmlFor="female">Female</label><br />

            <h3>Gender : {gender}</h3>
            <hr /><br />
            <h3>select City</h3>
            <select   defaultValue={"delhi"} onChange={(e)=>setCity(e.target.value)}>
                <option value="noida">Noida</option>
                <option value="delhi">Delhi</option>
                <option value="grugram">Gurugram</option>
            </select>
            <h3>City : {city}</h3>
        </div>
    )
}
export default Radio;