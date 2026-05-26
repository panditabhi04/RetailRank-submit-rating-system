import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "../components/dashboard";

function DashboardController() {

    const API_URL = "http://localhost:5000/api/administrator";

    const [deshbordData, setDashbordData] = useState(null);

    const fetchAllData = async () => {
        try {

            const response = await axios.get(
                `${API_URL}/dashboard`
            );

            console.log("API Response :", response.data);

            setDashbordData(response.data);

        } catch (error) {
            console.log(
                "Error in fetchAllData : ",
                error
            );
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    return (
        <div>
            <Dashboard deshbordData={deshbordData} />
        </div>
    );
}

export default DashboardController;