import React from "react";

function EmployeeTable({ employees, onView, onEdit, onDelete }) {
    return (
        <table border="1" cellPadding="10" cellSpacing="0">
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
                            {emp.profilePic ? (
                                <img
                                    src={`http://localhost:5000${emp.profilePic}`}
                                    alt={emp.name}
                                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                />
                            ) : (
                                <div
                                    style={{
                                        width: "50px",
                                        height: "50px",
                                        backgroundColor: "#ccc",
                                        textAlign: "center",
                                        lineHeight: "50px",
                                        fontSize: "12px",
                                        color: "#666",
                                    }}
                                >
                                    No Image
                                </div>
                            )}
                        </td>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.position}</td>
                        <td>{emp.department}</td>
                        <td>
                            <button onClick={() => onView(emp._id)}>View</button>
                            <button onClick={() => onEdit(emp._id)}>Edit</button>
                            <button onClick={() => onDelete(emp._id)}>Delete</button>
                        </td>
                    </tr>
                ))
            )}
            </tbody>
        </table>
    );
}

export default EmployeeTable;
