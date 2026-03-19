import CollegeData from "./CollegeData"

function App() {
  const collegeData = [
    {
      name: 'Delhi university',
      city:'Delhi',
      website:"www.delhi.in",
      student:[
        {
        name:'Sachin1',
        age:'30',
        email:'sachin@test.com'
      },
       {
        name:'Aarav1',
        age:'1',
        email:'aarav@test.com'
      }
    ]
    },
    {
      name:'IIT university',
      city:'Mumbai',
      website:"www.delhi.in",
      student:[
        {
        name:'Sachin2',
        age:'30',
        email:'sachin@test.com'
      },
       {
        name:'Aarav2',
        age:'1',
        email:'aarav@test.com'
      }
    ]
    },
    {
      name:'Kiit university',
      city:'Keral',
      website:"www.delhi.in",
      student:[
        {
        name:'Sachin3',
        age:'30',
        email:'sachin@test.com'
      },
       {
        name:'Aarav3',
        age:'1',
        email:'aarav@test.com'
      }
    ]
    }
  ]
  return (
    <div>
      {/* <h1>Listing College</h1> */}
      {
        collegeData.map((college,index)=>(
          <div key={index}>
             <CollegeData college={college} />
          </div>
        ))
      }

    </div>
  )
}
export default App
