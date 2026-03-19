function Event(){
    function callFun(){
    alert("test")
  } 
  const fruit=(name)=>{
    alert(name);
  }
    return(
        <>
    <h1>Event and Function call</h1>
    <button onClick={callFun}>callFun Click Me</button>
    <button onClick={()=>fruit("apple")}>Click fruit</button>
    <button onClick={()=>fruit("banana")}>Click Me</button>
    </>
    )
}
export default Event;