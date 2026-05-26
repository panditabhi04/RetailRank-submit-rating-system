import React, { useState } from "react";

import axios from "axios";

import UpdatePassword from "../components/update-password";

export default function UpdatePasswordController() {

    const API_URL =
        "http://localhost:5000/api/user/update-password";

    const [formData, setFormData] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    // Handle Input Change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        // Password Match Validation
        if (
            formData.newPassword !==
            formData.confirmPassword
        ) {
            return setError(
                "New password and confirm password do not match"
            );
        }

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await axios.put(
                API_URL,
                {
                    oldPassword: formData.oldPassword,
                    newPassword: formData.newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );
            setMessage(
                response.data.message ||
                "Password updated successfully"
            );

            // Reset Form
            setFormData({
                oldPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <UpdatePassword
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
            message={message}
            error={error}
        />
    );
}