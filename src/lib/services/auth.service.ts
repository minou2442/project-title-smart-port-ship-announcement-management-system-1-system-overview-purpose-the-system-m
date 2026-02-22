import bcrypt from "bcryptjs";
import { utilisateurRepository } from "../repositories/utilisateur.repository";
import type { Utilisateur } from "@/db/schema";

export interface AuthUser {
  id: number;
  nom: string;
  email: string;
  role: "admin" | "agent";
}

const SESSION_COOKIE = "port_session";
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const authService = {
  async register(nom: string, email: string, password: string, role: "admin" | "agent" = "agent") {
    // Check if user already exists
    const existingUser = await utilisateurRepository.findByEmail(email);
    if (existingUser) {
      throw new Error("Email already registered");
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const user = await utilisateurRepository.create({
      nom,
      email,
      passwordHash,
      role,
      createdAt: new Date(),
    });

    return this.sanitizeUser(user);
  },

  async login(email: string, password: string): Promise<AuthUser> {
    const user = await utilisateurRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new Error("Invalid credentials");
    }

    return this.sanitizeUser(user);
  },

  sanitizeUser(user: Utilisateur): AuthUser {
    return {
      id: user.id,
      nom: user.nom,
      email: user.email,
      role: user.role,
    };
  },

  createSession(user: AuthUser): string {
    const sessionData = {
      userId: user.id,
      email: user.email,
      role: user.role,
      nom: user.nom,
      exp: Date.now() + SESSION_DURATION,
    };
    return Buffer.from(JSON.stringify(sessionData)).toString("base64");
  },

  verifySession(token: string): AuthUser | null {
    try {
      const decoded = JSON.parse(Buffer.from(token, "base64").toString());
      if (decoded.exp < Date.now()) {
        return null;
      }
      return {
        id: decoded.userId,
        email: decoded.email,
        role: decoded.role,
        nom: decoded.nom,
      };
    } catch {
      return null;
    }
  },

  isAdmin(user: AuthUser | null): boolean {
    return user?.role === "admin";
  },

  isAgent(user: AuthUser | null): boolean {
    return user?.role === "agent" || user?.role === "admin";
  },
};
