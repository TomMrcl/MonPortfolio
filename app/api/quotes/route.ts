import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { quoteCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(quotes);
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = quoteCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données de devis invalides." }, { status: 400 });

  const { client, email, phone, project, services, prices, discountType, discountValue, amount, notes } = parsed.data;

  const quote = await prisma.quote.create({
    data: {
      client,
      email,
      phone,
      project,
      services,
      prices,
      discountType,
      discountValue,
      amount,
      notes,
    },
  });

  return NextResponse.json(quote, { status: 201 });
}
