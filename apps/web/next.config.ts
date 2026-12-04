import type { NextConfig } from "next";

const retiredRoutes: Record<string, string> = {
  "/axe-throwing": "/#axe-throwing",
  "/pricing": "/#axe-throwing",
  "/parties": "/#groups",
  "/parties/:path*": "/#groups",
  "/events": "/#groups",
  "/food-drink": "/#faqs",
  "/policies": "/#faqs",
  "/safety": "/#faqs",
  "/terms": "/#faqs",
  "/privacy": "/",
  "/contact": "/#book",
  "/attractions": "/",
  "/attractions/:path*": "/",
  "/laser-tag": "/",
  "/escape-rooms": "/",
  "/membership": "/",
  "/story": "/",
  "/careers": "/",
  "/news": "/",
  "/news/:path*": "/",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(retiredRoutes).map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
