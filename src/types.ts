export type LoginBody = {
  email: string;
  password: string;
};

export type LoginResponse = {
  user: { id: number; name: string; email: string };
  token: string;
};

export type LoginError = {
  status: number;
  message?: string;
  errors?: { [key: string]: string };
};
