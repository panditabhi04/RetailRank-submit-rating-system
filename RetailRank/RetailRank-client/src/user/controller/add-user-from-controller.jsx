import React, { useState } from "react";

import AddUserForm from "../components/add-user-form";

function AddUserFromController() {

    const API_URL = "http://localhost:5000/api/user/signup";

    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    // Handle Submit
    const handleAddUser = async (data, reset) => {
        try {
            setLoading(true);
            setSuccessMessage("");
            setErrorMessage("");

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (!response.ok) {
                setErrorMessage(
                    result.message || "Something went wrong"
                );
                return;
            }

            setSuccessMessage(
                result.message || "User added successfully"
            );

            console.log(result);
            reset();

        } catch (error) {
            console.log(error);
            setErrorMessage("Server Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <AddUserForm
                onSubmitForm={handleAddUser}
                loading={loading}
                successMessage={successMessage}
                errorMessage={errorMessage}
            />

        </div>
    );
}

export default AddUserFromController;