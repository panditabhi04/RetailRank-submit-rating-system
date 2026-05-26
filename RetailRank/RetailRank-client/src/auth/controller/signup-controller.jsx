import React, { useState } from "react";

import axios from "axios";

import Signup from "../components/signup";
import { useNavigate } from "react-router-dom";

export default function SignupController() {
    const navigetion = useNavigate()
    const API_URL =
        "http://localhost:5000/api/user/signup";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    // Handle Input Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle Signup
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            setMessage("");

            const response = await axios.post(
                API_URL,
                formData
            );

            setMessage(
                response.data.message ||
                "Signup successful"
            );

            // Reset Form
            setFormData({
                name: "",
                email: "",
                address: "",
                password: "",
            });
            navigetion("/login")
        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <Signup
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
            message={message}
        />
    );
}