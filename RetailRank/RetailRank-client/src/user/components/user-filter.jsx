import React from "react";

const UserFilter = ({
    searchName,
    setSearchName,
    searchEmail,
    setSearchEmail,
    searchAddress,
    setSearchAddress,
    searchRole,
    setSearchRole,
}) => {

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 mb-6">

            <h2 className="text-xl font-semibold text-white mb-5">
                Filter Users
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* Name */}
                <input
                    type="text"
                    placeholder="Search Name"
                    value={searchName}
                    onChange={(e) =>
                        setSearchName(e.target.value)
                    }
                    className="
                        bg-gray-800
                        border border-gray-700
                        text-white
                        rounded-xl
                        px-4 py-3
                        outline-none
                    "
                />

                {/* Email */}
                <input
                    type="text"
                    placeholder="Search Email"
                    value={searchEmail}
                    onChange={(e) =>
                        setSearchEmail(e.target.value)
                    }
                    className="
                        bg-gray-800
                        border border-gray-700
                        text-white
                        rounded-xl
                        px-4 py-3
                        outline-none
                    "
                />

                {/* Address */}
                <input
                    type="text"
                    placeholder="Search Address"
                    value={searchAddress}
                    onChange={(e) =>
                        setSearchAddress(e.target.value)
                    }
                    className="
                        bg-gray-800
                        border border-gray-700
                        text-white
                        rounded-xl
                        px-4 py-3
                        outline-none
                    "
                />

                {/* Role */}
                <select
                    value={searchRole}
                    onChange={(e) =>
                        setSearchRole(e.target.value)
                    }
                    className="
                        bg-gray-800
                        border border-gray-700
                        text-white
                        rounded-xl
                        px-4 py-3
                        outline-none
                    "
                >

                    <option value="">
                        All Roles
                    </option>

                    <option value="Admin">
                        Admin
                    </option>

                    <option value="User">
                        User
                    </option>

                    <option value="StoreOwner">
                        StoreOwner
                    </option>

                </select>

            </div>
        </div>
    );
};

export default UserFilter;