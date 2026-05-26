import express from "express";
import {
    signup,
    login,
    getProfile,
    updatePassword
} from "../controllers/auth.controller.js";
import verifyJWT from "../middleware/verifyJWT.js";

const router = express.Router();

router.post("/signup", signup);
router.put(
    "/update-password",
    verifyJWT,
    updatePassword
);
router.post("/login", login);
router.get(
    "/profile",
    verifyJWT,
    getProfile
);

export default router;