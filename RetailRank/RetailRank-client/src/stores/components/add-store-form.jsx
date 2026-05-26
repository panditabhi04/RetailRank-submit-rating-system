import React from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { storeSchema } from "../../schemas/storeSchema";

const AddStoreForm = ({
    onSubmitForm,
    loading,
    message,
}) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(storeSchema),

        defaultValues: {
            name: "",
            email: "",
            address: "",
            rating: 1,
        },
    });

    const onSubmit = (data) => {

        onSubmitForm(data, reset);

    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">

            <div className="w-full max-w-2xl bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-lg">

                {/* Heading */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-white">
                        Add Store
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Create new store with Zod validation
                    </p>

                </div>

                {/* Message */}
                {message && (
                    <div className="mb-4 bg-indigo-600 text-white p-3 rounded-lg">
                        {message}
                    </div>
                )}

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >

                    {/* Name */}
                    <div>

                        <label className="block text-sm text-gray-300 mb-2">
                            Store Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter store name"
                            {...register("name")}
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
                        />

                        {errors.name && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.name.message}
                            </p>
                        )}

                    </div>

                    {/* Email */}
                    <div>

                        <label className="block text-sm text-gray-300 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                            {...register("email")}
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
                        />

                        {errors.email && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.email.message}
                            </p>
                        )}

                    </div>

                    {/* Address */}
                    <div>

                        <label className="block text-sm text-gray-300 mb-2">
                            Address
                        </label>

                        <textarea
                            rows="4"
                            placeholder="Enter address"
                            {...register("address")}
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
                        />

                        {errors.address && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.address.message}
                            </p>
                        )}

                    </div>

                    {/* Rating */}
                    <div>

                        <label className="block text-sm text-gray-300 mb-2">
                            Rating
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="5"
                            {...register("rating", {
                                valueAsNumber: true,
                            })}
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
                        />

                        {errors.rating && (
                            <p className="text-red-400 text-sm mt-2">
                                {errors.rating.message}
                            </p>
                        )}

                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
                    >
                        {loading ? "Adding..." : "Add Store"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddStoreForm;