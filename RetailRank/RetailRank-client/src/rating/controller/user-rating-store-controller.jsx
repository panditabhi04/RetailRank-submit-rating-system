// pages/UserStores.jsx

import React, { useEffect, useState } from "react";

import axios from "axios";

import ShowStoreTable from "../components/show-user-store";

export default function UserStores() {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(false);
    const API = "http://localhost:5000/api";

    const fetchStores = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `${API}/administrator/stores`
            );
            setStores(response.data);
    } catch (error) {
            console.log(
                "Fetch Stores Error :",
                error.response?.data || error.message
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchStores();

    }, []);

    const handleRating = async (store) => {

        const rating = prompt(
            `Enter Rating For ${store.name} (1 to 5)`
        );

        if (!rating) return;


        // VALIDATION

        if (rating < 1 || rating > 5) {
            alert("Rating must be between 1 and 5");
            return;
        }


        try {

            await axios.post(
                `${API}/rating/submit`,
                {
                    storeId: store.id,
                    rating: Number(rating),
                }
            );


            alert(
                store.userRating
                    ? "Rating Updated Successfully"
                    : "Rating Submitted Successfully"
            );


            // REFRESH STORE LIST
            fetchStores();

        } catch (error) {

            console.log(
                "Rating Error :",
                error.response?.data || error.message
            );
        }
    };



    return (

        <ShowStoreTable
            stores={stores}
            loading={loading}
            handleSubmitRating={handleRating}
            handleUpdateRating={handleRating}
        />

    );
}