import { NextRequest, NextResponse } from "next/server";
import { Encryption } from "@/lib/encryption";

export async function POST(req: NextRequest) {
  try {
    const { data } = await req.json();
    const decrypted = Encryption.decrypt(data);
    return NextResponse.json({ decrypted });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "فشل فك التشفير" }, { status: 500 });
  }
}
