
require("dotenv").config({ quiet: true });

// Test-only environment values
process.env.JWT_SECRET =
    process.env.JWT_SECRET || "test-secret-for-ci";

process.env.OPENROUTER_API_KEY =
    process.env.OPENROUTER_API_KEY || "test-key-for-ci";

// Mock the Task model so tests do not require MongoDB
jest.mock("../models/Task", () => ({
    find: jest.fn()
}));

const request = require("supertest");
const jwt = require("jsonwebtoken");
const Task = require("../models/Task");
const app = require("../server");

describe("JWT Authentication", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should reject request without token", async () => {
        const response = await request(app)
            .get("/tasks/getTask");

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    test("should allow request with valid token", async () => {

        Task.find.mockResolvedValue([]);

        const validToken = jwt.sign(
            { id: "123" },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const response = await request(app)
            .get("/tasks/getTask")
            .set("Authorization", `Bearer ${validToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.data).toEqual([]);
        expect(Task.find).toHaveBeenCalledWith({
            user: "123"
        });
    });

    test("should reject request with invalid token", async () => {
        const response = await request(app)
            .get("/tasks/getTask")
            .set("Authorization", "Bearer invalid-token");

        expect(response.statusCode).toBe(401);
    });
});
