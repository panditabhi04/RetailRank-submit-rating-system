import express from "express"
import {
    getStoreOwnerDashboard
} from "../controllers/store.controller.js";
import verifyJWT from "../middleware/verifyJWT.js";

const router = express.Router();


router.get(
    "/store-rating",
    verifyJWT,
    getStoreOwnerDashboard
);

export default router