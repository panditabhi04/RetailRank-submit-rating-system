import express from "express";

const router = express.Router();
import UserRoute from "./auth.routes.js"
import administratorRoute from "./administrator.routes.js"
import ratingRoute from "./rating.routes.js"
import storeRoute from "./store.routes.js"

router.use("/user", UserRoute);
router.use("/administrator", administratorRoute);
router.use("/rating", ratingRoute);
router.use("/store", storeRoute);

export default router;