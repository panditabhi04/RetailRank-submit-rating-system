// components/ShowStoreTable.jsx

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

            <div className="min-h-screen bg-gray-950 flex items-center justify-center">

                <h1 className="text-white text-2xl font-bold">
                    Loading Stores...
                </h1>

            </div>
        );
    }



    

    return (

        <div className="min-h-screen bg-gray-950 p-6">

            <div className="max-w-7xl mx-auto">


                {/* HEADER */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-white">
                        User Store Ratings
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Submit and modify your ratings for stores
                    </p>

                </div>



                {/* TABLE */}

                <div className="overflow-x-auto rounded-2xl border border-gray-800">

                    <table className="w-full border-collapse">


                        {/* TABLE HEADER */}

                        <thead className="bg-gray-900">

                            <tr>

                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">
                                    Store Name
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">
                                    Address
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">
                                    Overall Rating
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">
                                    Your Rating
                                </th>

                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">
                                    Action
                                </th>

                            </tr>

                        </thead>



                        {/* TABLE BODY */}

                        <tbody>

                            {stores?.length > 0 ? (

                                stores.map((store) => (

                                    <tr
                                        key={store.id}
                                        className="border-t border-gray-800 hover:bg-gray-900 transition duration-300"
                                    >

                                        {/* STORE NAME */}

                                        <td className="px-6 py-5 text-white font-medium">
                                            {store.name}
                                        </td>



                                        {/* ADDRESS */}

                                        <td className="px-6 py-5 text-gray-300">
                                            {store.address}
                                        </td>



                                        {/* OVERALL RATING */}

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



                                        {/* USER RATING */}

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

                                                <span className="text-red-400 font-medium">
                                                    Not Rated
                                                </span>

                                            )}

                                        </td>



                                        {/* ACTION BUTTON */}

                                        <td className="px-6 py-5">

                                            {!store.userRating ? (

                                                <button
                                                    onClick={() =>
                                                        handleSubmitRating(store)
                                                    }
                                                    className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold transition duration-300"
                                                >
                                                    Submit Rating
                                                </button>

                                            ) : (

                                                <button
                                                    onClick={() =>
                                                        handleUpdateRating(store)
                                                    }
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-300"
                                                >
                                                    Modify Rating
                                                </button>

                                            )}

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center py-10 text-gray-400"
                                    >
                                        No Stores Found
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}