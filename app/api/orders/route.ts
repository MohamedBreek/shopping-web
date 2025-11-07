import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ORDERS_FILE = path.join(process.cwd(), "orders.json");

// attempt to use Prisma if available; otherwise fall back to file storage
let prismaAvailable = false;
let prisma: any = null;
try {
  // eslint-disable-next-line import/no-extraneous-dependencies, @typescript-eslint/no-var-requires
  const p = require("../../../lib/prisma");
  prisma = p.prisma;
  prismaAvailable = !!prisma;
} catch (e) {
  // prisma not installed/configured — we'll fall back to file
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total, payment_method, provider_response } = body;

    if (prismaAvailable) {
      // persist to DB
      const created = await prisma.order.create({
        data: {
          externalId: `ord_${Date.now()}`,
          itemsJson: JSON.stringify(items || []),
          total: Number(total || 0),
          paymentMethod: payment_method || "unknown",
          providerResponse: provider_response ? JSON.stringify(provider_response) : null,
          status: payment_method === 'cod' ? 'pending' : 'paid'
        }
      });
      return NextResponse.json({ id: created.externalId || created.id });
    }

    // fallback to file-based persistence
    const id = `ord_${Date.now()}`;
    const order = { id, items, total, payment_method, provider_response: provider_response || null, created_at: new Date().toISOString(), status: payment_method === 'cod' ? 'pending' : 'paid' };

    let existing: any[] = [];
    try {
      if (fs.existsSync(ORDERS_FILE)) {
        const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
        existing = JSON.parse(raw || "[]");
      }
    } catch (e) {
      // ignore
    }

    existing.push(order);
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(existing, null, 2));

    return NextResponse.json({ id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
