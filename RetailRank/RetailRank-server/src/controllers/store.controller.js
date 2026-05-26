export const getStoreOwnerDashboard = async (req, res) => {
    try {

        const owner_id = req.user.id;

        // Get Store Details + Average Rating
        const [storeData] = await db.query(
            `
            SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                ROUND(AVG(r.rating),1) AS average_rating
            FROM stores s
            LEFT JOIN ratings r
            ON s.id = r.store_id
            WHERE s.owner_id = ?
            GROUP BY s.id
            `,
            [owner_id]
        );

        // Store Not Found
        if (storeData.length === 0) {

            return res.status(404).json({
                message: "Store not found"
            });

        }

        // Users Who Submitted Ratings
        const [ratedUsers] = await db.query(
            `
            SELECT
                u.id,
                u.name,
                u.email,
                u.address,
                r.rating,
                r.created_at
            FROM ratings r
            JOIN users u
            ON r.user_id = u.id
            JOIN stores s
            ON r.store_id = s.id
            WHERE s.owner_id = ?
            `,
            [owner_id]
        );

        res.status(200).json({

            message: "Store owner dashboard fetched successfully",

            store: storeData[0],

            totalRatedUsers: ratedUsers.length,

            ratedUsers

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};