import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { invoicePatchSchema } from "@/lib/validation";

type Params = Promise<{ id: string }>;

export async function PATCH(req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = invoicePatchSchema.safeParse(body);
  if (!parsed.success || Object.keys(parsed.data).length === 0) {
    return NextResponse.json({ error: "Modification de facture invalide." }, { status: 400 });
  }

  const data = {
    ...parsed.data,
    dueDate: parsed.data.dueDate === undefined
      ? undefined
      : parsed.data.dueDate ? new Date(parsed.data.dueDate) : null,
  };

  try {
    const invoice = await prisma.invoice.update({ where: { id }, data });
    return NextResponse.json(invoice);
  } catch {
    return NextResponse.json({ error: "Facture introuvable." }, { status: 404 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.invoice.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Facture introuvable." }, { status: 404 });
  }
}
