import { strict as assert } from "assert";
import { leadSchema } from "@/schemas/leadSchema";

// Simple tests for the lead schema validation
function testValidPayload() {
  const payload = { name: "Alice", email: "alice@example.com", source: "hero" };
  const res = leadSchema.safeParse(payload);
  assert.equal(res.success, true, "Valid payload should parse");
}

function testInvalidPayload() {
  const payload = { name: "Bob" };
  const res = leadSchema.safeParse(payload);
  assert.equal(res.success, false, "Missing email should fail");
}

function run() {
  testValidPayload();
  testInvalidPayload();
  console.log("leadSchema tests passed");
}

if (require.main === module) run();
