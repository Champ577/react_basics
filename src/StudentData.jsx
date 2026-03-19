const StudentData = ({ student }) => {
    return (
        <div>
            <h2>Students</h2>
            {
                student.map((student) => (
                    <ul>
                        <li>{student.name}</li>
                        {/* <li>{student.age}</li>
                        <li>{student.email}</li> */}
                    </ul>
                ))
            }
        </div>
    )
}

export default StudentData;