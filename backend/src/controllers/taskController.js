
// Gère les opérations CRUD des tâches.

const pool = require("../config/db");

// 1. AJOUTER UNE TÂCHE
const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, due_date } = req.body;

        const allowedStatuses = ["TODO", "IN_PROGRESS", "DONE"];
        const allowedPriorities = ["LOW", "MEDIUM", "HIGH"];

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (priority && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        const result = await pool.query(
            `INSERT INTO tasks
            (user_id, title, description, status, priority, due_date)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                req.user.id,
                title.trim(),
                description || null,
                status || "TODO",
                priority || "MEDIUM",
                due_date || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Create task error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 2. AFFICHER ET FILTRER LES TÂCHES
const getTasks = async (req, res) => {
    try {
        const { status, priority } = req.query;

        const allowedStatuses = ["TODO", "IN_PROGRESS", "DONE"];
        const allowedPriorities = ["LOW", "MEDIUM", "HIGH"];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status filter"
            });
        }

        if (priority && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority filter"
            });
        }

        let query = "SELECT * FROM tasks WHERE user_id = $1";
        const values = [req.user.id];

        if (status) {
            values.push(status);
            query += ` AND status = $${values.length}`;
        }

        if (priority) {
            values.push(priority);
            query += ` AND priority = $${values.length}`;
        }

        query += " ORDER BY created_at DESC";

        const result = await pool.query(query, values);

        res.status(200).json({
            success: true,
            count: result.rows.length,
            tasks: result.rows
        });

    } catch (error) {
        console.error("Get tasks error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 3. AFFICHER UNE TÂCHE PAR ID
const getTaskById = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1 AND user_id = $2",
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Get task error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 4. MODIFIER UNE TÂCHE
const updateTask = async (req, res) => {
    try {
        const { title, description, status, priority, due_date } = req.body;

        const allowedStatuses = ["TODO", "IN_PROGRESS", "DONE"];
        const allowedPriorities = ["LOW", "MEDIUM", "HIGH"];

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (priority && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        const result = await pool.query(
            `UPDATE tasks
             SET title = $1,
                 description = $2,
                 status = $3,
                 priority = $4,
                 due_date = $5,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 AND user_id = $7
             RETURNING *`,
            [
                title.trim(),
                description || null,
                status || "TODO",
                priority || "MEDIUM",
                due_date || null,
                req.params.id,
                req.user.id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Update task error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 5. CHANGER LE STATUT D'UNE TÂCHE
const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const allowedStatuses = ["TODO", "IN_PROGRESS", "DONE"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const result = await pool.query(
            `UPDATE tasks
             SET status = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2 AND user_id = $3
             RETURNING *`,
            [status, req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Update status error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 6. SUPPRIMER UNE TÂCHE
const deleteTask = async (req, res) => {
    try {
        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id",
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error("Delete task error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
};
