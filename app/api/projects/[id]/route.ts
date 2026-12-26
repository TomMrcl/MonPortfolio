import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { projectPatchSchema } from "@/lib/validation";

type Params = Promise<{ id: string }>;

export async function PATCH(req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = projectPatchSchema.safeParse(body);
  if (!parsed.success || Object.keys(parsed.data).length === 0) {
    return NextResponse.json({ error: "Modification de projet invalide." }, { status: 400 });
  }

  const data = {
    ...parsed.data,
    startDate: parsed.data.startDate === undefined
      ? undefined
      : parsed.data.startDate ? new Date(parsed.data.startDate) : null,
    endDate: parsed.data.endDate === undefined
      ? undefined
      : parsed.data.endDate ? new Date(parsed.data.endDate) : null,
  };

  try {
    const project = await prisma.project.update({ where: { id }, data });
    return NextResponse.json(project);
  } catch {
    return NextResponse.json({ error: "Projet introuvable." }, { status: 404 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.project.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Projet introuvable." }, { status: 404 });
  }
}
