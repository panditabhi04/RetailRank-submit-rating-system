import React, {
    useEffect,
    useState,
} from "react";

import axios from "axios";

import StoreRatingView from "../components/store-rating-view";

export default function StoreRatingController() {

    const API_URL =
        "http://localhost:5000/api/rating/getAllratings";

    const [ratings, setRatings] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [averageRating, setAverageRating] =
        useState(0);

    const getAllRatings = async () => {

        try {

            setLoading(true);

            setError("");

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                API_URL,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "ratings response :",
                response.data
            );

            const data =
                response.data.ratings || [];

            setRatings(data);

            // Get Average Rating
            if (data.length > 0) {

                setAverageRating(
                    data[0].average_rating
                );
            }

        } catch (error) {

            console.log(error);

            setError(
                error?.response?.data?.message ||
                "Failed To Fetch Ratings"
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        getAllRatings();

    }, []);

    return (
        <StoreRatingView
            ratings={ratings}
            loading={loading}
            error={error}
            averageRating={averageRating}
        />
    );
}