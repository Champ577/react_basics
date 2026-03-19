function ReuseLoop(){
    const userData =[{id:1,name:"Sachin",age:30,email:"sk@gmail.com"},{id:2,name:"sam",age:22,email:"sam@gmail.com"},{id:3,name:"Peter",age:44,email:"peter@gmail.com"}]
    return(
        <div>
            <h2>ReuseLoop Component</h2>
            <table border="1">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Name</td>
                        <td>Age</td>
                        <td>Email</td>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Sachin</td>
                        <td>29</td>
                        <td>sk@gmail.com</td>
                    </tr>
                    {userData.map((user)=>
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.age}</td>
                        <td>{user.email}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    )
}
export default ReuseLoop;