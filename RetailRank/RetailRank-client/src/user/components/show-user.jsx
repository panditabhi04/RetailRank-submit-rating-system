import React from "react";

const ShowUserList = ({
    users,
    loading,
    error,
}) => {
    console.log("users : ", users);
    
    return (
        <div className="min-h-screen bg-gray-950 p-6">

            {/* Heading */}
            <div className="mb-8">

                <h1 className="text-3xl font-bold text-white">
                    Users List
                </h1>

                <p className="text-gray-400 mt-2">
                    Manage all registered users
                </p>

            </div>

            {/* Loading */}
            {loading && (

                <div className="text-center text-gray-400 py-10">
                    Loading users...
                </div>

            )}

            {/* Error */}
            {error && (

                <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-5">
                    {error}
                </div>

            )}

            {/* Empty */}
            {!loading && users.length === 0 && (

                <div className="text-center text-gray-500 py-10">
                    No users found
                </div>

            )}

            {/* Table */}
            {!loading && users.length > 0 && (

                <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">

                    <table className="w-full text-left">

                        {/* Header */}
                        <thead className="bg-gray-800 border-b border-gray-700">

                            <tr>

                                <th className="px-6 py-4 text-sm font-semibold text-gray-300">
                                    Name
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-gray-300">
                                    Email
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-gray-300">
                                    Address
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-gray-300">
                                    Role
                                </th>

                            </tr>

                        </thead>

                        {/* Body */}
                        <tbody>

                            {users.map((user) => (

                                <tr
                                    key={user.id}
                                    className="
                                        border-b border-gray-800
                                        hover:bg-gray-800/50
                                        transition-all duration-300
                                    "
                                >

                                    {/* Name */}
                                    <td className="px-6 py-4 text-white font-medium">
                                        {user.name}
                                    </td>

                                    {/* Email */}
                                    <td className="px-6 py-4 text-gray-300">
                                        {user.email}
                                    </td>

                                    {/* Address */}
                                    <td className="px-6 py-4 text-gray-300">
                                       {
                                        user.address ? user.address : "-" 
                                       } 
                                    </td>

                                    {/* Role */}
                                    <td className="px-6 py-4">

                                        <span
                                            className={`
                                                px-3 py-1 rounded-full text-xs font-semibold
                                                ${user.role === "Admin"
                                                    ? "bg-red-500/20 text-red-400"
                                                    : user.role === "StoreOwner"
                                                        ? "bg-yellow-500/20 text-yellow-400"
                                                        : "bg-blue-500/20 text-blue-400"
                                                }
                                            `}
                                        >
                                            {user.role}
                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
};

export default ShowUserList;