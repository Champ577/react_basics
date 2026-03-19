function Todo() {
    const callFun=()=>{
    alert("function called");
   }
    return (
        
        <>
            <img src='https://picsum.photos/id/237/200/300' alt="sachin kumar" className="photo" />
            <ul>
                <li>Invert new traffic lights</li>
                <li>Rehearse movie scene</li>
                <li>Improve the spectrum technologies</li>
            </ul>
            <button onClick={callFun}>Click Me</button>
        </>
    )
}
export default Todo;