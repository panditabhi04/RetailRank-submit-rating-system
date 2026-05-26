import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import Sidebar from "./common/sidebar";
import DashboardController from "./dashboard/controller/dashboard-controller";
import AddUserFromController from "./user/controller/add-user-from-controller";
import ShowUserController from "./user/controller/show-user-controller";
import AddStoreFormController from "./stores/controller/add-store-form-controller";
import ShowStoreController from "./stores/controller/show-store-controller";
import LoginController from "./auth/controller/login-controller";
import ShowRatingList from "./rating/controller/store-rating-controller";
import UpdatePasswordController from "./auth/controller/update-password-controller";
import SignupController from "./auth/controller/signup-controller";
import ShowUserRating from "./rating/controller/user-rating-store-controller"

// Protected Route
const ProtectedRoute = () => {

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  console.log("TOKEN :", token);

  console.log("USER :", user);

  console.log("ROLE :", user?.role);

  // If not logged in
  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  // Only ADMIN allowed
  if (
    user.role !== "Admin" &&
    user.role !== "StoreOwner" &&
    user.role !== "User"
  ) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex bg-gray-950 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-6 text-white">

        <Outlet />

      </main>

    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={<LoginController />}
        />

        <Route
          path="/signup"
          element={<SignupController />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/"
            element={<DashboardController />}
          />

          <Route
            path="/add-normal-users"
            element={<AddUserFromController />}
          />

          <Route
            path="/normal-users"
            element={<ShowUserController />}
          />

          <Route
            path="/add-store"
            element={<AddStoreFormController />}
          />

          <Route
            path="/store-list"
            element={<ShowStoreController />}
          />

          <Route
            path="/store-owner/rating-list"
            element={<ShowRatingList />}
          />
          <Route
            path="/update-password"
            element={<UpdatePasswordController />}
          />
           <Route
            path="/show-user-store"
            element={<ShowUserRating />}
          />
        </Route>

      </Routes>

    </BrowserRouter>
  );
};

export default App;