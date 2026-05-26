import db from "../database/index.js";

export const createStore = async (req, res) => {

    try {

        const {
            name,
            email,
            address,
            owner_id
        } = req.body;

        const [existingStore] = await db.query(
            "SELECT * FROM stores WHERE email = ?",
            [email]
        );

        if (existingStore.length > 0) {

            return res.status(400).json({
                message: "Store already exists"
            });

        }

        const [result] = await db.query(
            `INSERT INTO stores 
            (name, email, address, owner_id)
            VALUES (?, ?, ?, ?)`,
            [name, email, address, owner_id]
        );

        res.status(201).json({
            message: "Store created successfully",
            store: {
                id: result.insertId,
                name,
                email,
                address,
                owner_id
            }
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getAllStores = async (req, res) => {

    try {

        const {
            name,
            email,
            address
        } = req.query;

        let query = `
            SELECT 
                s.id,
                s.name,
                s.email,
                s.address,

                COALESCE(
                    ROUND(AVG(r.rating), 1),
                    0
                ) AS rating

            FROM stores s

            LEFT JOIN ratings r
            ON s.id = r.store_id

            WHERE 1 = 1
        `;

        let values = [];

        // Search By Name
        if (name) {

            query += " AND s.name LIKE ?";

            values.push(`%${name}%`);

        }

        // Search By Email
        if (email) {

            query += " AND s.email LIKE ?";

            values.push(`%${email}%`);

        }

        // Search By Address
        if (address) {

            query += " AND s.address LIKE ?";

            values.push(`%${address}%`);

        }

        // GROUP BY
        query += `
            GROUP BY
                s.id,
                s.name,
                s.email,
                s.address
        `;

        const [stores] = await db.query(
            query,
            values
        );

        res.status(200).json(stores);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const getDashboard = async (req, res) => {

    try {

        const [users] = await db.query(
            "SELECT COUNT(*) AS totalUsers FROM users"
        );

        const [stores] = await db.query(
            "SELECT COUNT(*) AS totalStores FROM stores"
        );

        const [ratings] = await db.query(
            "SELECT COUNT(*) AS totalRatings FROM ratings"
        );

        res.status(200).json({
            totalUsers: users[0].totalUsers,
            totalStores: stores[0].totalStores,
            totalRatings: ratings[0].totalRatings
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getAllUsers = async (req, res) => {

    try {

        const {
            name,
            email,
            address,
            role
        } = req.query;

        let query = `
            SELECT
                id,
                name,
                email,
                address,
                role
            FROM users
            WHERE 1=1
        `;

        let values = [];

        if (name) {
            query += " AND name LIKE ?";
            values.push(`%${name}%`);
        }

        if (email) {
            query += " AND email LIKE ?";
            values.push(`%${email}%`);
        }

        if (address) {
            query += " AND address LIKE ?";
            values.push(`%${address}%`);
        }

        if (role) {
            query += " AND role = ?";
            values.push(role);
        }

        const [users] = await db.query(query, values);

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getUserById = async (req, res) => {

    try {

        const { id } = req.params;

        const [users] = await db.query(
            `
            SELECT
                u.id,
                u.name,
                u.email,
                u.address,
                u.role,
                ROUND(AVG(r.rating),1) AS rating
            FROM users u
            LEFT JOIN stores s
            ON u.id = s.owner_id
            LEFT JOIN ratings r
            ON s.id = r.store_id
            WHERE u.id = ?
            GROUP BY u.id
            `,
            [id]
        );

        if (users.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json(users[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const logoutUser = async (req, res) => {

    try {

        res.status(200).json({
            message: "Logout successful"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};