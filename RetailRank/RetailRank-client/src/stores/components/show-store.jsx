import React from "react";

export default function ShowStore({
    stores,
    loading,
    message,
}) {

    return (
        <div className="bg-gray-950 min-h-screen p-6">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="mb-6">

                    <h1 className="text-3xl font-bold text-white">
                        Store List
                    </h1>

                    <p className="text-gray-400 mt-2">
                        All available stores with ratings
                    </p>

                </div>

                {/* Message */}
                {message && (
                    <div className="mb-4 bg-indigo-600 text-white px-4 py-3 rounded-lg">
                        {message}
                    </div>
                )}

                {/* Loading */}
                {loading ? (

                    <div className="text-center text-white text-lg">
                        Loading...
                    </div>

                ) : (

                    <div className="overflow-x-auto rounded-2xl border border-gray-800">

                        <table className="w-full text-left">

                            {/* Table Head */}
                            <thead className="bg-gray-900 border-b border-gray-800">

                                <tr>

                                    <th className="px-6 py-4 text-gray-300 font-semibold">
                                        ID
                                    </th>

                                    <th className="px-6 py-4 text-gray-300 font-semibold">
                                        Store Name
                                    </th>

                                    <th className="px-6 py-4 text-gray-300 font-semibold">
                                        Email
                                    </th>

                                    <th className="px-6 py-4 text-gray-300 font-semibold">
                                        Address
                                    </th>

                                    <th className="px-6 py-4 text-gray-300 font-semibold">
                                        Rating
                                    </th>

                                </tr>

                            </thead>

                            {/* Table Body */}
                            <tbody>

                                {stores?.length > 0 ? (

                                    stores.map((store) => (

                                        <tr
                                            key={store.id}
                                            className="border-b border-gray-800 hover:bg-gray-900 transition"
                                        >

                                            <td className="px-6 py-4 text-gray-300">
                                                {store.id}
                                            </td>

                                            <td className="px-6 py-4 text-white font-medium">
                                                {store.name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-300">
                                                {store.email}
                                            </td>

                                            <td className="px-6 py-4 text-gray-300">
                                                {store.address}
                                            </td>

                                            <td className="px-6 py-4">

                                                <span className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">
                                                    {store.rating}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="5"
                                            className="text-center py-8 text-gray-400"
                                        >
                                            No Stores Found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}