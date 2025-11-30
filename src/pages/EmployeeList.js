import "../styles/Global.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            const url = search ? `/employees/search?query=${search}` : "/employees";
            const response = await axios.get(url);
            setEmployees(response.data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch employees");
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [search]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            await axios.delete(`/employees/${id}`);
            setEmployees(employees.filter((emp) => emp._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete employee");
        }
    };

    return (
        <div className="container">
            <h2 className="page-title">Employee List</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <div className="employee-controls">
                <input
                    type="text"
                    placeholder="Search by name, department, or position"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
                <button className="add-btn" onClick={() => navigate("/employees/add")}>
                    Add Employee
                </button>
            </div>

            <table>
                <thead>
                <tr>
                    <th>Profile</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {employees.length === 0 ? (
                    <tr>
                        <td colSpan="6">No employees found</td>
                    </tr>
                ) : (
                    employees.map((emp) => (
                        <tr key={emp._id}>
                            <td>
                                {emp.profilePic && (
                                    <img
                                        src={`http://localhost:5000${emp.profilePic}`}
                                        alt={emp.name}
                                        style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                    />
                                )}
                            </td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.position}</td>
                            <td>{emp.department}</td>
                            <td>
                                <button className="btn btn-view" onClick={() => emp._id && navigate(`/employees/${emp._id}`)}>View</button>
                                <button className="btn btn-update" onClick={() => emp._id && navigate(`/employees/edit/${emp._id}`)}>Edit</button>
                                <button className="btn btn-delete" onClick={() => emp._id && handleDelete(emp._id)}>Delete</button>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;


