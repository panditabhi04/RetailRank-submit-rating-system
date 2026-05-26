import React from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../../schemas/userSchema";

const AddUserForm = ({
    onSubmitForm,
    loading,
    successMessage,
    errorMessage,
}) => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(userSchema),

        defaultValues: {
            role: "User",
        },
    });

    // Submit
    const onSubmit = (data) => {
        onSubmitForm(data, reset);
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">

            <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8">

                {/* Heading */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-white">
                        Add New User
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Create a new user account for RetailRank
                    </p>

                </div>

                {/* Success Message */}
                {successMessage && (
                    <div className="mb-4 bg-green-500/20 border border-green-500 text-green-400 px-4 py-3 rounded-xl">
                        {successMessage}
                    </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                    <div className="mb-4 bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-xl">
                        {errorMessage}
                    </div>
                )}

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >

                    {/* Name */}
                    <div>

                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter full name"
                            {...register("name")}
                            className="
                                w-full
                                bg-gray-800
                                border border-gray-700
                                text-white
                                placeholder-gray-500
                                rounded-xl
                                px-4 py-3
                                outline-none
                            "
                        />

                        {errors.name && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.name.message}
                            </p>
                        )}

                    </div>

                    {/* Email */}
                    <div>

                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                            {...register("email")}
                            className="
                                w-full
                                bg-gray-800
                                border border-gray-700
                                text-white
                                placeholder-gray-500
                                rounded-xl
                                px-4 py-3
                                outline-none
                            "
                        />

                        {errors.email && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.email.message}
                            </p>
                        )}

                    </div>

                    {/* Password */}
                    <div>

                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            {...register("password")}
                            className="
                                w-full
                                bg-gray-800
                                border border-gray-700
                                text-white
                                placeholder-gray-500
                                rounded-xl
                                px-4 py-3
                                outline-none
                            "
                        />

                        {errors.password && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.password.message}
                            </p>
                        )}

                    </div>

                    {/* Address */}
                    <div>

                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Address
                        </label>

                        <textarea
                            rows={4}
                            placeholder="Enter address"
                            {...register("address")}
                            className="
                                w-full
                                bg-gray-800
                                border border-gray-700
                                text-white
                                placeholder-gray-500
                                rounded-xl
                                px-4 py-3
                                outline-none
                            "
                        />

                        {errors.address && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.address.message}
                            </p>
                        )}

                    </div>

                    {/* Role */}
                    <div>

                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Role
                        </label>

                        <select
                            {...register("role")}
                            className="
                                w-full
                                bg-gray-800
                                border border-gray-700
                                text-white
                                rounded-xl
                                px-4 py-3
                                outline-none
                            "
                        >
                            <option value="User">
                                User
                            </option>

                            <option value="Admin">
                                Admin
                            </option>

                            <option value="StoreOwner">
                                StoreOwner
                            </option>

                        </select>

                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            py-3
                            rounded-xl
                            font-semibold
                        "
                    >
                        {loading ? "Adding..." : "Add User"}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default AddUserForm;