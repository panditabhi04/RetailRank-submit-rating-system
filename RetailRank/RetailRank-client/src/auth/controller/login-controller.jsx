import React, { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import LoginView from "../components/login";

export default function LoginController() {
    const navigate = useNavigate();

    const API_URL = "http://localhost:5000/api/user/login";

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // const handleLogin = async (e) => {
    //     e.preventDefault();

    //     try {
    //         setLoading(true);
    //         setMessage("");

    //         const response = await axios.post(
    //             API_URL,
    //             formData
    //         );

    //         console.log("login response :", response.data);

    //         const user = response.data.user;

    //         const token = response.data.token;

    //         console.log("token : ", token);
    //         if (token) {
    //             navigate("/")
    //         }

    //         // Check Admin
    //         if (user.role !== "Admin") {
    //             return <Navigate to="/login" />;
    //             setMessage(
    //                 "Only Admin Can Login"
    //             );

    //             return;
    //         }

    //         // Store data in localStorage
    //         localStorage.setItem(
    //             "user",
    //             JSON.stringify(user)
    //         );

    //         localStorage.setItem(
    //             "token",
    //             token
    //         );

    //         setMessage("Login Successful");

    //         // Navigate Dashboard
    //         navigate("/");

    //     } catch (error) {

    //         console.log(error);

    //         setMessage(
    //             error?.response?.data?.message ||
    //             "Login Failed"
    //         );

    //     } finally {

    //         setLoading(false);
    //     }
    // };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            setMessage("");

            const response = await axios.post(
                API_URL,
                formData
            );

            console.log(
                "login response :",
                response.data
            );

            // Store data in localStorage
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            setMessage("Login Successful");

            // Role
            const role =
                response.data.user.role;

            console.log("ROLE :", role);

            // Role Wise Navigation
            if (role === "Admin") {

                navigate("/");

            }

            else if (role === "StoreOwner") {

                navigate("/store-owner/rating-list");

            }

            else {

                navigate("/");

            }

        } catch (error) {

            console.log(error);

            setMessage(
                error?.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);
        }
    };
    return (
        <LoginView
            formData={formData}
            handleChange={handleChange}
            handleLogin={handleLogin}
            loading={loading}
            message={message}
        />
    );
}