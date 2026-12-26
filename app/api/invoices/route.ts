import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { invoiceCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const invoices = await prisma.invoice.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(invoices);
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = invoiceCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données de facture invalides." }, { status: 400 });

  const { client, email, phone, project, services, prices, amount, notes, dueDate, quoteId } = parsed.data;

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  // The unique constraint plus a short retry prevents duplicate numbers when two
  // invoices are created at the same time.
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const count = await prisma.invoice.count({
      where: { createdAt: { gte: new Date(y, now.getMonth(), 1) } },
    });
    const number = `FAC-${y}${m}-${String(count + 1).padStart(3, "0")}`;

    try {
      const invoice = await prisma.invoice.create({
        data: {
          number,
          client,
          email,
          phone,
          project,
          services,
          prices,
          amount,
          notes,
          dueDate: dueDate ? new Date(dueDate) : null,
          quoteId,
        },
      });
      return NextResponse.json(invoice, { status: 201 });
    } catch (error) {
      if ((error as { code?: string }).code !== "P2002") throw error;
    }
  }

  return NextResponse.json({ error: "Impossible de générer un numéro de facture unique." }, { status: 409 });
}
