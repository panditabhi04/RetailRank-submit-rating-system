import React, {
    useEffect,
    useState,
} from "react";

import axios from "axios";

import AddStoreForm from "../components/add-store-form";
import ShowStore from "../components/show-store";

export default function AddStoreFormController() {

    const API_URL =
        "http://localhost:5000/api/administrator/stores";

    // Loading State
    const [loading, setLoading] = useState(false);

    // Message State
    const [message, setMessage] = useState("");
    const handleAddStore = async (
        data,
        reset
    ) => {

        try {

            setLoading(true);

            setMessage("");

            const response = await axios.post(
                API_URL,
                data
            );

            console.log(
                "add store response :",
                response.data
            );

            setMessage(
                "Store added successfully"
            );

            // Reset Form
            reset();

            // Refresh Store List
            getAllStores();

        } catch (error) {

            console.log(
                "add store error :",
                error
            );

            setMessage(
                error?.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

        }
    };

 

    return (
        <div>

            {/* Add Store Form */}
            <AddStoreForm
                onSubmitForm={handleAddStore}
                loading={loading}
                message={message}
            />
          

        </div>
    );
}