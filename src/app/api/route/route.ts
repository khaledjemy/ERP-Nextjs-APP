import { NextRequest, NextResponse } from "next/server";
import routeHandler from "@/services/api/route/route"; 

 export async function POST(req: NextRequest) {
 // console.log(`📦 Received request: ${req}`);
 
  return routeHandler(req);
}


