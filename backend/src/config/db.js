
const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// Vérifier la connexion uniquement hors des tests
if (process.env.NODE_ENV !== "test") {
    pool.connect()
        .then((client) => {
            console.log("PostgreSQL connected successfully!");
            client.release();
        })
        .catch((error) => {
            console.error("PostgreSQL connection error:", error.message);
        });
}

module.exports = pool;
