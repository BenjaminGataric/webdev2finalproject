/**
 * File: data/users.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file defines the types for user accounts and access levels.
 * It receives no data, it only describes the shape of a user.
 * Supabase Auth stores the email and password, and the profiles table stores the role.
 * The owner role is the administrator and the manager role is the regular user.
 * It exports the Role type and the Profile interface used by the API routes.
 */

// Access levels
// export type Role = "admin" | "user";

// // Logged in user
// export interface Profile {
//   id: string;
//   email?: string | null;
//   username: string | null;
//   role: Role;
// }

// Old type from the first version of the forms
export interface UserAccount {
  id: number;
  email: string;
  password: string;
  user_id: string | null;
}

export const userAccount: UserAccount[] = [];
