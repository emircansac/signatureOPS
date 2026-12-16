import { prisma } from "@signatureops/db";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ ok: true, db: "up" });
  } catch (error) {
    console.error("health db down", error);
    return Response.json({ ok: false, db: "down" }, { status: 503 });
  }
}
