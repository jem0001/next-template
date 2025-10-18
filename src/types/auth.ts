import { User } from "./user";

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface RegisterResponse {
  message: string;
}

// export interface ProfileResponse {}

export interface ApiError {
  message: string;
  status?: number;
}
