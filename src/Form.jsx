import { useState } from "react"
import Checkbox from "./Checkbox"
import Radio from "./Radio"
function Form() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return (
        <div>
            <h2>Forms Related</h2>
            <form action="" method='get'>
                <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} /><br />
                <input type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} /><br />
                <input type="text" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} /><br /><hr />
                <Checkbox /><hr />
                <Radio /><hr />
                <button>Submit</button>
                <button onClick={() => { setName(''); setEmail(''), setPassword('') }}>Clear</button>
                <hr />
                <h3>{name}--{email}--{password}</h3>
            </form>
        </div>
    )
}

export default Form;