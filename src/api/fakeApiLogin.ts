import type { LoginBody, LoginError, LoginResponse } from "../types";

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

export async function loginApi(
  body: LoginBody
): Promise<LoginResponse | { requires2FA: true }> {
  const { email, password } = body;
  await new Promise((res) => setTimeout(res, 500));

  const user = users.find((u) => u.email === email);

  if (!user || user.password !== password) {
    throw { status: 401, message: "Wrong email or password" } as LoginError;
  }

  if (user.requires2FA) {
    return { requires2FA: true };
  }

  return {
    user: { id: 1, name: user.name, email },
    token: "fake-jwt-token",
  };
}
