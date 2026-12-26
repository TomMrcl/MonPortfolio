import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { quotePatchSchema } from "@/lib/validation";

type Params = Promise<{ id: string }>;

export async function PATCH(req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = quotePatchSchema.safeParse(body);
  if (!parsed.success || Object.keys(parsed.data).length === 0) {
    return NextResponse.json({ error: "Modification de devis invalide." }, { status: 400 });
  }

  try {
    const quote = await prisma.quote.update({ where: { id }, data: parsed.data });
    return NextResponse.json(quote);
  } catch {
    return NextResponse.json({ error: "Devis introuvable." }, { status: 404 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.quote.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Devis introuvable." }, { status: 404 });
  }
}
