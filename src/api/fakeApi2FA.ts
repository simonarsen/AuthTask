import type { LoginResponse, LoginError } from "../types";

const users = [
  {
    email: "user@example.com",
    password: "password123",
    name: "Demo User",
    requires2FA: true,
  },
  {
    email: "test@example.com",
    password: "password123",
    name: "Test User",
    requires2FA: false,
  },
];

let currentCode = "123456";

export const getNew2FACode = () => {
  currentCode = currentCode === "123456" ? "654321" : "123456";
  return currentCode;
};

export async function verify2FA(
  email: string,
  code: string
): Promise<LoginResponse> {
  await new Promise((res) => setTimeout(res, 500));

  const user = users.find((u) => u.email === email);
  if (!user) throw { status: 401, message: "User not found" } as LoginError;

  if (code !== currentCode)
    throw { status: 400, message: "Invalid code" } as LoginError;

  return { user: { id: 1, name: user.name, email }, token: "fake-jwt-token" };
}
