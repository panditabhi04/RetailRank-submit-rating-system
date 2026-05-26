import React from "react";
import { Star } from "lucide-react";

export default function ShowStoreTable({
    stores,
    loading,
    handleSubmitRating,
    handleUpdateRating,
}) {

    if (loading) {
        return (
            <div className="text-center text-white py-10">
                Loading Stores...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-950 p-6">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        Store Ratings
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Submit and manage your store ratings
                    </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-gray-800">

                    <table className="w-full border-collapse">

                        {/* Header */}
                        <thead className="bg-gray-900">

                            <tr>

                                <th className="px-6 py-4 text-left text-gray-300">
                                    Store Name
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300">
                                    Address
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300">
                                    Overall Rating
                                </th>
{/* 
                                <th className="px-6 py-4 text-left text-gray-300">
                                    Your Rating
                                </th> */}

                                <th className="px-6 py-4 text-left text-gray-300">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        {/* Body */}
                        <tbody>

                            {stores?.map((store) => (

                                <tr
                                    key={store.id}
                                    className="border-t border-gray-800 hover:bg-gray-900 transition"
                                >

                                    {/* Store Name */}
                                    <td className="px-6 py-5 text-white font-medium">
                                        {store.name}
                                    </td>

                                    {/* Address */}
                                    <td className="px-6 py-5 text-gray-300">
                                        {store.address}
                                    </td>

                                    {/* Overall Rating */}
                                    <td className="px-6 py-5">

                                        <div className="flex items-center gap-2">

                                            <Star
                                                size={18}
                                                className="text-yellow-400 fill-yellow-400"
                                            />

                                            <span className="text-white font-semibold">
                                                {store.overallRating || 0}/5
                                            </span>

                                        </div>

                                    </td>

                                    {/* User Rating
                                    <td className="px-6 py-5">

                                        {store.userRating ? (

                                            <div className="flex items-center gap-2">

                                                <Star
                                                    size={18}
                                                    className="text-yellow-400 fill-yellow-400"
                                                />

                                                <span className="text-white">
                                                    {store.userRating}/5
                                                </span>

                                            </div>

                                        ) : (

                                            <span className="text-red-400">
                                                Not Rated
                                            </span>

                                        )}

                                    </td> */}

                                    {/* Actions */}
                                    <td className="px-6 py-5">

                                        {!store.userRating ? (

                                            <button
                                                onClick={() => handleSubmitRating(store)}
                                                className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold transition"
                                            >
                                                Submit Rating
                                            </button>

                                        ) : (

                                            <button
                                                onClick={() => handleUpdateRating(store)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                                            >
                                                Modify Rating
                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}