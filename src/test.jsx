function Test(){
   const name = "Sachin Kumar"
   const userObj = {
    name:"peter",
    age:30,
    email:"sk@gmail.com"
   }
   const userArray = ['sam','test','onh']
   let x =10;
   let y =20;
   let path = "https://instasize.com/_next/image?url=%2FV169WnBir5QwcI5uGBAp%2Fs%2Fe09ca6048b2f5c06acb25dcb7a4c308d1b177453fcca6cfefeb64686494ba396&w=750&q=75"
   function fruit(){
    return "Apple"
   }
   function sum(a,b){
    return a+b;
   }
   function operation(a,b,op){
    if(op == "+"){
      return a+b;
    }else if(op == "-"){
      return a-b;
    }else{
      return a*b;
    }
   }
  return (
    <>
    <h1>Name : {name?name:"user not found"}</h1>
    <h2>Sum : {x+y}</h2>
    <h2>Fruit : {fruit()}</h2>
    <h2>Sum : {sum(5,20)}</h2>
    <h2>Operation : {operation(5,20,"jj")}</h2>
    <h2>Obj : {userObj.age}</h2>
    <h2>Array : {userArray[1]}</h2>
    <input type="text" name="" value={name} id="" />
    <img src={path} alt="" />
    </>
  ) 
}
export default Test;