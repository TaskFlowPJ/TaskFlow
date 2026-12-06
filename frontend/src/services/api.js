
const API_URL = "";;

// Récupérer le token JWT enregistré après la connexion
function getAuthHeaders() {
    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
}

// Inscription
export async function registerUser(name, email, password) {
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur lors de l'inscription");
    }

    return data;
}

// Connexion
export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur de connexion");
    }

    return data;
}

// Récupérer toutes les tâches de l'utilisateur connecté
export async function getTasks() {
    const response = await fetch(`${API_URL}/api/tasks/all`, {
        headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur de récupération des tâches");
    }

    return data.tasks;
}

// Ajouter une tâche
export async function addTask(task) {
    const response = await fetch(`${API_URL}/api/tasks/add`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(task)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur lors de l'ajout");
    }

    return data.task;
}

// Modifier une tâche
export async function updateTask(id, task) {
    const response = await fetch(`${API_URL}/api/tasks/update/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(task)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur lors de la modification");
    }

    return data.task;
}

// Supprimer une tâche
export async function deleteTask(id) {
    const response = await fetch(`${API_URL}/api/tasks/delete/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur lors de la suppression");
    }

    return data;
}
