import { NextResponse } from "next/server";

const BIN_ID = "68b20969d0ea881f406a9b0f";
const MASTER_KEY = "$2a$10$YIehNFMwwJOi2GOyJMbi7O31KgxxDaQzV2SQ0Chyn/zBogsspxa8m";
const API_BASE = "https://api.jsonbin.io/v3";

export async function GET() {
  const res = await fetch(`${API_BASE}/b/${BIN_ID}/latest`, {
    headers: { "X-Master-Key": MASTER_KEY },
    cache: "no-store",
  });

  if (!res.ok) return NextResponse.json({ error: "Erro ao buscar" }, { status: 500 });

  const data = await res.json();

  // Retorna apenas arrecadado, meta e pix
  const record = {
    arrecadado: data.record.arrecadado,
    meta: data.record.meta,
    pix: data.record.pix,
  };

  return NextResponse.json(record);
}

export async function PATCH(req: Request) {
  const updates = await req.json();

  const currentRes = await fetch(`${API_BASE}/b/${BIN_ID}/latest`, {
    headers: { "X-Master-Key": MASTER_KEY },
    cache: "no-store",
  });
  const current = await currentRes.json();

  const merged = { ...current.record, ...updates };

  const updateRes = await fetch(`${API_BASE}/b/${BIN_ID}`, {
    method: "PUT",
    headers: {
      "X-Master-Key": MASTER_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(merged),
  });

  if (!updateRes.ok) return NextResponse.json({ error: "Erro ao atualizar" }, { status: 500 });

  const data = await updateRes.json();

  return NextResponse.json({
    arrecadado: data.record.arrecadado,
    meta: data.record.meta,
    pix: data.record.pix,
  });
}
