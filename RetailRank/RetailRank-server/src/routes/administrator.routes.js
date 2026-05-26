import express from "express";

import {
    getDashboard,
    createStore,
    getAllStores,
    getAllUsers,
    getUserById,
    logoutUser
} from "../controllers/administrator.controller.js";

const router = express.Router();

router.get("/dashboard", getDashboard);
router.post("/stores", createStore);
router.get("/stores", getAllStores);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.post("/logout", logoutUser);

export default router;