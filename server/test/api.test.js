const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const { createApp } = require("../app");

const validId = "507f1f77bcf86cd799439011";

async function withServer(Project, callback) {
  const server = createApp(Project).listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();

  try {
    await callback(`http://127.0.0.1:${port}`);
  } finally {
    server.closeAllConnections?.();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("malformed project IDs return 400 without querying the model", async () => {
  let modelCalls = 0;
  const Project = {
    findById: async () => { modelCalls++; },
    findByIdAndUpdate: async () => { modelCalls++; },
    findByIdAndDelete: async () => { modelCalls++; },
  };

  await withServer(Project, async (baseUrl) => {
    const requests = [
      ["GET", "/api/events/not-an-id"],
      ["PUT", "/api/events/not-an-id"],
      ["DELETE", "/api/events/not-an-id"],
    ];

    for (const [method, path] of requests) {
      const response = await fetch(baseUrl + path, {
        method,
        headers: method === "PUT" ? { "content-type": "application/json" } : {},
        ...(method === "PUT" ? { body: "{}" } : {}),
      });
      assert.equal(response.status, 400);
      assert.deepEqual(await response.json(), { message: "Invalid project ID" });
    }
  });

  assert.equal(modelCalls, 0);
});

test("valid but missing project IDs return 404 for get, update and delete", async () => {
  const Project = {
    findById: async () => null,
    findByIdAndUpdate: async () => null,
    findByIdAndDelete: async () => null,
  };

  await withServer(Project, async (baseUrl) => {
    const requests = [
      ["GET", `/api/events/${validId}`],
      ["PUT", `/api/events/${validId}`],
      ["DELETE", `/api/events/${validId}`],
    ];

    for (const [method, path] of requests) {
      const response = await fetch(baseUrl + path, {
        method,
        headers: method === "PUT" ? { "content-type": "application/json" } : {},
        ...(method === "PUT" ? { body: "{}" } : {}),
      });
      assert.equal(response.status, 404);
      assert.deepEqual(await response.json(), { message: "Project not found" });
    }
  });
});
