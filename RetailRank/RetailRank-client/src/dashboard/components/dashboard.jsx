// components/Dashboard.jsx

import React from "react";

const Dashboard = ({ deshbordData }) => {

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-4">
        Dashboard Analytics
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Stores */}
        <div className="bg-gray-800 p-5 rounded-2xl shadow-md">
          <h2 className="text-gray-400">
            Total Stores
          </h2>

          <p className="text-3xl font-bold mt-2">
            {deshbordData?.totalStores || 0}
          </p>
        </div>

        {/* Users */}
        <div className="bg-gray-800 p-5 rounded-2xl shadow-md">
          <h2 className="text-gray-400">
            Users
          </h2>

          <p className="text-3xl font-bold mt-2">
            {deshbordData?.totalUsers || 0}
          </p>
        </div>

        {/* Admins */}
        <div className="bg-gray-800 p-5 rounded-2xl shadow-md">
          <h2 className="text-gray-400">
            Admins
          </h2>

          <p className="text-3xl font-bold mt-2">
            {deshbordData?.totalAdmins || 0}
          </p>
        </div>

        {/* Ratings */}
        <div className="bg-gray-800 p-5 rounded-2xl shadow-md">
          <h2 className="text-gray-400">
            Ratings
          </h2>

          <p className="text-3xl font-bold mt-2">
            {deshbordData?.totalRatings || 0}
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;