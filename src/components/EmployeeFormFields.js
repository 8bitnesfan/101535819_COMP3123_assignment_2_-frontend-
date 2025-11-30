import React from "react";

function EmployeeFormFields({
                                name,
                                email,
                                position,
                                department,
                                profilePic,
                                setName,
                                setEmail,
                                setPosition,
                                setDepartment,
                                setProfilePic,
                            }) {
    return (
        <div>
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
                {profilePic && typeof profilePic === "object" && (
                    <p>Selected file: {profilePic.name}</p>
                )}
            </div>
        </div>
    );
}

export default EmployeeFormFields;
