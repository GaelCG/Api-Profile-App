const request = require("supertest");
const app = require("../src/app");

describe("Camper Bot Profile API", () => {
  test("GET / returns the homepage message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("Welcome to Camper Bot's homepage!");
  });

  test("GET /hobbies returns the hobbies", async () => {
    const response = await request(app).get("/hobbies");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("I cycle, go boating, and play guitar.");
  });

  test("GET /skills returns the skills", async () => {
    const response = await request(app).get("/skills");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("JavaScript, Node.js, and Express.js!");
  });

  test("GET /api/profile returns the expected JSON profile", async () => {
    const response = await request(app).get("/api/profile");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      name: "Camper Bot",
      hobbies: ["cycling", "boating", "guitar"],
      skills: ["JavaScript", "Node.js", "Express.js"]
    });
  });

  test("GET /api/health returns a healthy status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("Unknown routes return JSON 404", async () => {
    const response = await request(app).get("/does-not-exist");

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe("Route not found");
  });
});
