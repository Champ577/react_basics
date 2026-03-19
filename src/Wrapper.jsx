function Wrapper({children,color="black"}){
    return(
        <div style={{color:color,border:"2px solid yellow",width:"500px"}}>
            {children}
        </div>
    )
}
export default Wrapper;