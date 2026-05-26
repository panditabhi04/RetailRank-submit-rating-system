import db from "../database/index.js";


// SUBMIT RATING
export const submitRating = async (req, res) => {

    try {

        const { store_id, rating } = req.body;

        const user_id = req.user.id;

        // Validation
        if (!store_id || !rating) {
            return res.status(400).json({
                message: "Store ID and Rating are required"
            });
        }

        // Rating Check
        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 to 5"
            });
        }

        // Check Existing Rating
        const [existingRating] = await db.query(
            "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
            [user_id, store_id]
        );

        if (existingRating.length > 0) {
            return res.status(400).json({
                message: "You already rated this store"
            });
        }

        // Insert Rating
        const [result] = await db.query(
            "INSERT INTO ratings(user_id, store_id, rating) VALUES(?,?,?)",
            [user_id, store_id, rating]
        );

        // Get User Data
        const [userData] = await db.query(
            "SELECT id, name, email, address, role FROM users WHERE id = ?",
            [user_id]
        );

        // Get Rating Data
        const [ratingData] = await db.query(
            "SELECT * FROM ratings WHERE id = ?",
            [result.insertId]
        );

        res.status(201).json({
            message: "Rating submitted successfully",

            user: userData[0],

            rating: ratingData[0]
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getAllRatings = async (req, res) => {

    try {

        // Logged in Store Owner ID
        const ownerId = req.user.id;

        // Query
        const query = `
            SELECT
                ratings.id,
                ratings.rating,

                users.id AS user_id,
                users.name AS user_name,
                users.email AS user_email,

                stores.id AS store_id,
                stores.name AS store_name,

                (
                    SELECT ROUND(AVG(r.rating), 1)
                    FROM ratings r
                    WHERE r.store_id = stores.id
                ) AS average_rating

            FROM ratings

            JOIN users
            ON ratings.user_id = users.id

            JOIN stores
            ON ratings.store_id = stores.id

            WHERE stores.owner_id = ?
        `;

        const [ratings] = await db.execute(
            query,
            [ownerId]
        );

        return res.status(200).json({
            success: true,
            totalRatings: ratings.length,
            ratings,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Failed To Fetch Ratings",
            error: error.message,
        });
    }
};

// SEARCH STORE
export const searchStore = async (req, res) => {

    try {

        const { search } = req.query;

        // Validation
        if (!search) {
            return res.status(400).json({
                message: "Search keyword is required"
            });
        }

        // Search Query
        const [stores] = await db.query(
            `
            SELECT 
                id,
                name,
                email,
                address
            FROM stores
            WHERE 
                name LIKE ?
                OR address LIKE ?
            `,
            [`%${search}%`, `%${search}%`]
        );

        res.status(200).json({
            message: "Stores fetched successfully",
            total: stores.length,
            stores
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};