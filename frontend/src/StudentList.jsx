import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "./api";

export default function StudentList() {
    const [students, setStudents] = useState([]);
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState("");
    const [reload, setReload] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            api
                .get("/students", { params: { q: query, page, size: 5, sort: "id,desc" } })
                .then((res) => {
                    setStudents(res.data.content);
                    setTotalPages(res.data.totalPages);
                    setError("");
                })
                .catch(() => setError("Could not load students. Is the backend running?"));
        }, 300);
        return () => clearTimeout(timer);
    }, [query, page, reload]);

    const handleDelete = (id) => {
        if (!window.confirm("Delete this student?")) return;
        api
            .delete(`/students/${id}`)
            .then(() => setReload((r) => r + 1))
            .catch(() => setError("Delete failed"));
    };

    return (
        <div>
            <input
                className="search"
                placeholder="Search by name or email..."
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(0);
                }}
            />

            {error && <p className="error">{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>DOB</th><th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.length === 0 ? (
                        <tr><td colSpan="6">No students found</td></tr>
                    ) : (
                        students.map((s) => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>{s.course}</td>
                                <td>{s.dob}</td>
                                <td>
                                    <Link to={`/edit/${s.id}`}>Edit</Link>{" "}
                                    <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <div className="pager">
                <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
                <span>Page {totalPages === 0 ? 0 : page + 1} of {totalPages}</span>
                <button disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
}