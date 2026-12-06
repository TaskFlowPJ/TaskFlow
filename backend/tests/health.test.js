
const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../app");

let server;
let baseUrl;

// Démarrer le serveur de test sur un port disponible
test.before(async () => {
    server = app.listen(0);

    await new Promise((resolve) => {
        server.once("listening", resolve);
    });

    const port = server.address().port;
    baseUrl = `http://127.0.0.1:${port}`;
});

// Fermer le serveur après les tests
test.after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => {
            if (error) reject(error);
            else resolve();
        });
    });
});

// Tester la route de vérification
test("GET /api/health returns HTTP 200 and the expected message", async () => {
    const response = await fetch(`${baseUrl}/api/health`);

    assert.equal(response.status, 200);

    const data = await response.json();

    assert.deepEqual(data, {
        success: true,
        message: "TaskFlow API is running"
    });
});
