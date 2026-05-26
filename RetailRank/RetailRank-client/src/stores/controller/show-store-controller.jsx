import React, { useEffect, useState } from 'react'
import ShowStore from '../components/show-store';
import axios from 'axios';

export default function ShowStoreController() {
  const API_URL =
    "http://localhost:5000/api/administrator/stores";

  // Loading State
  const [loading, setLoading] = useState(false);

  // Message State
  const [message, setMessage] = useState("");

  // Store List State
  const [stores, setStores] = useState([]);

  const getAllStores = async () => {

    try {

      const response = await axios.get(API_URL);

      console.log(
        "get stores :",
        response.data
      );

      // If API returns data directly
      setStores(response.data);

      // If API returns:
      // { stores: [...] }
      // then use:
      // setStores(response.data.stores);

    } catch (error) {

      console.log(
        "get store error :",
        error
      );

    }
  };

  useEffect(() => {
    getAllStores()
  }, [])
  return (
    <div>

      <ShowStore
        stores={stores}
        loading={loading}
        message={message}
      />

    </div>
  )
}
