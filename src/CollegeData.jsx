import StudentData from "./StudentData";

const CollegeData=({college})=>{
    // console.log(college)
    return(
        <div style={{
            backgroundColor:'#ccc',
            padding:'20px',
            borderBottom:'2px solid #000',
            margin:'20px',
            borderRadius:'10px'
        }}>
            <h1>{college.name}</h1>
            <ul>
              <li>
                <h3>City:{college.city}</h3>
              </li>
              <li>
                <h3>Website:{college.website}</h3>
              </li>
              <li>
              <StudentData student={college.student} />
              </li>
            </ul>
        </div>
    )
}

export default CollegeData;