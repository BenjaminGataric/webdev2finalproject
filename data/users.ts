/**
 * File: data/users.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file defines the types for user accounts and access levels.
 * It receives no data, it only describes the shape of a user.
 * Supabase Auth stores the email and password, and the profiles table stores the role.
 * The owner role is the administrator and the manager role is the regular user.
 * This defines the types for a user account.
 */

export interface UserAccount {
  user_id: number | null;
  email: string;
  password: string;
}

export const userAccount: UserAccount[] = [];
