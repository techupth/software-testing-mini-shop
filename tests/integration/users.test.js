import { describe, test, expect, beforeEach, afterEach } from "vitest";
import request from "supertest";
import { app } from "../../src/app.js";
import { db } from "../../src/store/db.js";

describe("POST /users", () => {
  beforeEach(() => {
    db.users.deleteAll();
  });

  afterEach(() => {
    db.users.deleteAll();
  });

  test("สมัครสมาชิกสำเร็จเมื่อข้อมูลครบและถูกต้อง", async () => {
    const response = await request(app).post("/users").send({
      email: "somchai.jai@example.com",
      password: "Pass1234",
      confirmPassword: "Pass1234",
      acceptedTerms: true,
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toEqual(expect.any(Number));
    expect(response.body.email).toBe("somchai.jai@example.com");
    expect(response.body).not.toHaveProperty("password");
  });

  test("คืน status 400 เมื่อไม่ส่ง email", async () => {
    const response = await request(app).post("/users").send({
      password: "Pass1234",
      confirmPassword: "Pass1234",
      acceptedTerms: true,
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("email is required");
  });

  test("คืน status 400 เมื่อ confirmPassword ไม่ตรงกับ password", async () => {
    const response = await request(app).post("/users").send({
      email: "mali.suk@example.com",
      password: "Pass1234",
      confirmPassword: "Pass9999",
      acceptedTerms: true,
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("confirmPassword does not match password");
  });

  test("คืน status 400 เมื่อไม่ยอมรับเงื่อนไข", async () => {
    const response = await request(app).post("/users").send({
      email: "nuch.wan@example.com",
      password: "Pass1234",
      confirmPassword: "Pass1234",
      acceptedTerms: false,
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("acceptedTerms must be true");
  });

  test("คืน status 400 เมื่อ password สั้นกว่าขั้นต่ำ (7 ตัวอักษร)", async () => {
    const response = await request(app).post("/users").send({
      email: "bee.short@example.com",
      password: "Pass123",
      confirmPassword: "Pass123",
      acceptedTerms: true,
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "password must be 8-20 characters long and contain both letters and numbers"
    );
  });

  test("สมัครสำเร็จเมื่อ password ยาวพอดีขั้นต่ำ (8 ตัวอักษร)", async () => {
    const response = await request(app).post("/users").send({
      email: "bee.ok@example.com",
      password: "Pass1234",
      confirmPassword: "Pass1234",
      acceptedTerms: true,
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toEqual(expect.any(Number));
    expect(response.body.email).toBe("bee.ok@example.com");
  });

  test("คืน status 409 เมื่อ email ซ้ำในระบบ", async () => {
    db.users.insert({
      email: "dup.user@example.com",
      password: "OldPass1234",
      membership: "basic",
    });

    const response = await request(app).post("/users").send({
      email: "dup.user@example.com",
      password: "Pass1234",
      confirmPassword: "Pass1234",
      acceptedTerms: true,
    });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("email is already registered");
  });
});
