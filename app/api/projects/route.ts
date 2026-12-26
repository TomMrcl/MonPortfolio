import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { projectCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = projectCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données de projet invalides." }, { status: 400 });

  const { name, client, description, quoteId, invoiceId, quoteStatus, paid, maintenance, startDate, endDate, notes } = parsed.data;

  const project = await prisma.project.create({
    data: {
      name,
      client,
      description,
      quoteId,
      invoiceId,
      quoteStatus,
      paid: paid ?? false,
      maintenance: maintenance ?? false,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      notes,
    },
  });

  return NextResponse.json(project, { status: 201 });
}
