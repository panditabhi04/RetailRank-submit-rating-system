import express from "express";
import {
    getAllRatings,
    searchStore,
    submitRating
} from "../controllers/rating.controller.js";
import verifyJWT from "../middleware/verifyJWT.js";

const router = express.Router();

router.post("/submit", verifyJWT, submitRating);
router.get("/search", verifyJWT, searchStore);
router.get("/getAllratings",verifyJWT,getAllRatings );

export default router;