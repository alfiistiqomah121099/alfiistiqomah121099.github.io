import { prisma } from "@/lib/prisma";

export function getCurrentUser() {
  return prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
}
