import { useState, useEffect } from "react";
import axios from "axios";

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [score, setScore] = useState("");

    // GET students
    const fetchStudents = async () => {
        const res = await axios.get("http://localhost:5000/students");
        setStudents(res.data);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // ADD student
    const addStudent = async () => {
        await axios.post("http://localhost:5000/students", {
            name,
            subject,
            score: Number(score),
        });
        fetchStudents();
    };

    // DELETE
    const deleteStudent = async (id) => {
        await axios.delete(`http://localhost:5000/students/${id}`);
        fetchStudents();
    };

    const passed = students.filter((s) => s.score > 50);
    const failed = students.filter((s) => s.score <= 50);

    return (
        <div style={{ padding: 20 }}>
            <h1>Student System</h1>

            <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
            <input placeholder="Subject" onChange={(e) => setSubject(e.target.value)} />
            <input placeholder="Score" onChange={(e) => setScore(e.target.value)} />
            <button onClick={addStudent}>Add</button>

            <h2>All Students</h2>
            {students.map((s) => (
                <div key={s._id}>
                    {s.name} - {s.subject} - {s.score}
                    <button onClick={() => deleteStudent(s._id)}>Delete</button>
                </div>
            ))}

            <h2>Passed</h2>
            {passed.map((s) => (
                <p key={s._id}>{s.name}</p>
            ))}

            <h2>Failed</h2>
            {failed.map((s) => (
                <p key={s._id}>{s.name}</p>
            ))}
        </div>
    );
}

export default App;
