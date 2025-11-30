import "../styles/Global.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";

function EmployeeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) {
            setError("Invalid employee ID");
            return;
        }

        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`/employees/${id}`);
                setEmployee(response.data);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to fetch employee");
            }
        };

        fetchEmployee();
    }, [id]);

    if (error) return <p style={{ color: "red" }}>{error}</p>;
    if (!employee) return <p>Loading employee details...</p>;

    return (
        <div className="details-box">
            <h2 className="page-title">Employee Details</h2>
            {employee.profilePic && (
                <img
                    src={`http://localhost:5000${employee.profilePic}`}
                    alt={`${employee.name}'s profile`}
                    className="employee-profile-pic"
                    style={{ width: "150px", height: "150px", objectFit: "cover", marginBottom: "20px", borderRadius: "50%" }}
                />
            )}
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Position:</strong> {employee.position}</p>
            <p><strong>Department:</strong> {employee.department}</p>
            <button className="btn btn-cancel" onClick={() => navigate("/employees")}>
                Back to List
            </button>
        </div>
    );
}

export default EmployeeDetails;
