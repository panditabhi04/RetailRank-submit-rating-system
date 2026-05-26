import React, { useEffect, useState } from "react";

import axios from "axios";

import ShowUserList from "../components/show-user";
import UserFilter from "../components/user-filter";



export default function ShowUserController() {

    const API_URL =
        "http://localhost:5000/api/administrator/users";

    // Users State
    const [users, setUsers] = useState([]);

    // Loading
    const [loading, setLoading] = useState(true);

    // Error
    const [error, setError] = useState("");

    // Filter States
    const [searchName, setSearchName] = useState("");

    const [searchEmail, setSearchEmail] = useState("");

    const [searchAddress, setSearchAddress] = useState("");

    const [searchRole, setSearchRole] = useState("");

    // Fetch Users
    const fetchUsers = async () => {

        try {

            setLoading(true);

            setError("");

            // API Call
            const response = await axios.get(API_URL);

            console.log("response :", response.data);

            // Axios Data
            const result = response.data;

            // Save Users
            setUsers(result || []);

        } catch (error) {

            console.log("Error :", error);

            setError(
                error.response?.data?.message ||
                "Failed to fetch users"
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Filter Users
    const filteredUsers = users.filter((user) => {

        const matchName =
            user.name
                ?.toLowerCase()
                .includes(searchName.toLowerCase());

        const matchEmail =
            user.email
                ?.toLowerCase()
                .includes(searchEmail.toLowerCase());

        const matchAddress =
            (user.address || "")
                .toLowerCase()
                .includes(searchAddress.toLowerCase());

        const matchRole =
            searchRole === ""
                ? true
                : user.role === searchRole;

        return (
            matchName &&
            matchEmail &&
            matchAddress &&
            matchRole
        );
    });

    return (
        <div className="min-h-screen bg-gray-950 p-6">

            {/* Filter UI */}
            <UserFilter
                searchName={searchName}
                setSearchName={setSearchName}
                searchEmail={searchEmail}
                setSearchEmail={setSearchEmail}
                searchAddress={searchAddress}
                setSearchAddress={setSearchAddress}
                searchRole={searchRole}
                setSearchRole={setSearchRole}
            />

            {/* User Table */}
            <ShowUserList
                users={filteredUsers}
                loading={loading}
                error={error}
            />

        </div>
    );
}