const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

process.env.FORCE_MOCK_MODE = "1";
const app = require("../src/index.js");

test("POST /api/demo-chat returns a reply for a valid message", async () => {
  const res = await request(app)
    .post("/api/demo-chat")
    .send({ message: "Do you service Trane units?", sessionId: "demo-test-" + Date.now() });
  assert.equal(res.status, 200);
  assert.equal(typeof res.body.reply, "string");
  assert.ok(res.body.reply.length > 0);
});

test("POST /api/demo-chat validates input like /api/chat", async () => {
  const res = await request(app).post("/api/demo-chat").send({ sessionId: "demo-test-missing" });
  assert.equal(res.status, 400);
  assert.match(res.body.error, /message is required/);
});

test("demo client ID comes from server config, not the request body", async () => {
  const config = require("../src/config");
  assert.equal(config.n8nDemoClientId, "demo-inland-comfort-hvac");
  assert.notEqual(config.n8nDemoClientId, config.n8nClientId);
});
