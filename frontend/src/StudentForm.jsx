import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "./api";

const empty = { name: "", email: "", course: "", dob: "" };

export default function StudentForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState(empty);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (id) {
            api.get(`/students/${id}`).then((res) =>
                setForm({ ...res.data, dob: res.data.dob || "" })
            );
        } else {
            setForm(empty);
        }
        setErrors({});
    }, [id]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = { ...form, dob: form.dob || null };
        const request = id ? api.put(`/students/${id}`, payload) : api.post("/students", payload);

        request
            .then(() => navigate("/"))
            .catch((err) => setErrors(err.response?.data || { message: "Something went wrong" }));
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{id ? "Edit Student" : "Add Student"}</h2>

            {errors.message && <p className="error">{errors.message}</p>}

            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="error">{errors.name}</p>}

            <label>Email</label>
            <input name="email" value={form.email} onChange={handleChange} />
            {errors.email && <p className="error">{errors.email}</p>}

            <label>Course</label>
            <input name="course" value={form.course} onChange={handleChange} />
            {errors.course && <p className="error">{errors.course}</p>}

            <label>Date of Birth</label>
            <input type="date" name="dob" value={form.dob} onChange={handleChange} />

            <button type="submit">{id ? "Update" : "Save"}</button>
        </form>
    );
}