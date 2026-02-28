import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    uid: string;
    role: "USER" | "ADMIN";
    plan: "FREE" | "PREMIUM";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    uid?: string;
    role?: "USER" | "ADMIN";
    plan?: "FREE" | "PREMIUM";
  }
}
