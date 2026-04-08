import { http } from "../../../shared/services/http.client";
import { AuthResponse, LoginPayload, RegisterPayload } from "../types";

export class AuthService {
  login(payload: LoginPayload): Promise<AuthResponse> {
    return http.post<AuthResponse>("/auth/login", payload);
  }

  register(payload: RegisterPayload): Promise<AuthResponse> {
    return http.post<AuthResponse>("/auth/register", payload);
  }
}

export const authService = new AuthService();
