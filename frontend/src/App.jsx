import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./StudentList";
import StudentForm from "./StudentForm";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <h1>Student Management System</h1>
      <nav>
        <Link to="/">All Students</Link>
        <Link to="/add">Add Student</Link>
      </nav>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
      </Routes>
    </div>
  );
}