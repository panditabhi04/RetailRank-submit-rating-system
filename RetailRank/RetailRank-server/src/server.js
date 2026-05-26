import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./database/index.js";
import userRouter from "./routes/index.js"

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 6000;

// Routes
app.use("/api",userRouter)

app.listen(PORT, async () => {
    try {
        // Check MySQL Connection
        await db.connect();
        console.log("MySQL Connected Successfully");
        console.log(
            `Server Running On http://localhost:${PORT}`
        );
    } catch (error) {
        console.log(
            "Database Connection Error:",
            error.message
        );
    }
});