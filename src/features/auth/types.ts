export interface LoginPayload {
  email: string;
  password: string;
  device_token?: string;
  type?: "web";
}

export interface AuthUser {
  id: number | string;
  name: string;
  email: string;
  role?: string;
  avatar?: string | null;
  permissions?: string[];
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
  message?: string;
}
