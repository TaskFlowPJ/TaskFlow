
// Définit les URL de gestion des tâches.

const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
} = require("../controllers/taskController");

const authMiddleware = require("../middleware/authMiddleware");

// Toutes les routes sont protégées par JWT
router.use(authMiddleware);

// 1. Ajouter une tâche
router.post("/add", createTask);

// 2. Afficher toutes les tâches
router.get("/all", getTasks);

// 3. Filtrer les tâches par statut
router.get("/filter/status", getTasks);

// 4. Filtrer les tâches par priorité
router.get("/filter/priority", getTasks);

// 5. Afficher une tâche par ID
router.get("/:id", getTaskById);

// 6. Modifier une tâche
router.put("/update/:id", updateTask);

// 7. Changer le statut d'une tâche
router.patch("/update-status/:id", updateTaskStatus);

// 8. Supprimer une tâche
router.delete("/delete/:id", deleteTask);

module.exports = router;
