import { useState } from "react";
function Checkbox(){
    const [skills, setSkills] = useState([])
    const handleSkills=(event)=>{
        console.log(
            event.target.value,event.target.checked
        );
        if(event.target.checked){
            setSkills([...skills,event.target.value])
        }else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
        
    }
    return(
        <div>
            <h3>Checkbox</h3>
            <input type="checkbox" id="php" value="php" onChange={handleSkills}/> 
            <label htmlFor="php">PHP</label> <br />
            <input type="checkbox" id="javascript" value="JavaScript" onChange={handleSkills} /> 
            <label htmlFor="javascript">Javascript</label> <br />
            <input type="checkbox" value="Java" id="java" onChange={handleSkills} /> 
            <label htmlFor="java" >Java</label> <br />
            <input type="checkbox" id="mysql" value="Mysql" onChange={handleSkills} />
            <label htmlFor="mysql">MySQL</label> <br />
            <h1>{skills}</h1>
            </div>
    )
}

export default Checkbox;