import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export const proxy = NextAuth(authConfig).auth;

export const config = {
  // Intercept all routes except API endpoints, static assets, media etc.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|assets).*)"],
};
