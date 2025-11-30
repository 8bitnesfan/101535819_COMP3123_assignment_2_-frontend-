import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../api/axiosInstance";

function EditEmployee() {
    const { id } = useParams(); // Get employee ID from URL
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [position, setPosition] = useState("");
    const [department, setDepartment] = useState("");
    const [profilePic, setProfilePic] = useState(null); // New file selected
    const [currentPicUrl, setCurrentPicUrl] = useState(""); // Existing profile pic URL
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`/employees/${id}`);
                const emp = response.data;
                setName(emp.name);
                setEmail(emp.email);
                setPosition(emp.position);
                setDepartment(emp.department);
                setCurrentPicUrl(emp.profilePic); // Store existing pic
            } catch (err) {
                setError(err.response?.data?.message || "Failed to fetch employee");
            }
        };
        fetchEmployee();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("email", email);
            formData.append("position", position);
            formData.append("department", department);
            if (profilePic) {
                formData.append("profilePic", profilePic);
            }

            await axios.put(`/employees/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/employees"); // Redirect to employee list
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update employee");
        }
    };

    return (
        <div>
            <h2>Edit Employee</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Position:</label>
                    <input
                        type="text"
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                    />
                </div>

                <div>
                    <label>Department:</label>
                    <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                    />
                </div>

                <div>
                    <label>Profile Picture:</label>
                    <input
                        type="file"
                        onChange={(e) => setProfilePic(e.target.files[0])}
                    />
                </div>

                {profilePic && (
                    <img
                        src={URL.createObjectURL(profilePic)}
                        alt="Preview"
                        style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    />
                )}
                {!profilePic && currentPicUrl && (
                    <img
                        src={`http://localhost:5000/${currentPicUrl}`}
                        alt="Current"
                        style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    />
                )}

                <button type="submit">
                    Update Employee
                </button>
            </form>
        </div>
    );
}

export default EditEmployee;
