import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // Find the merit record
    const merit = await db.merit.findFirst();
    
    if (!merit) {
      // Return 0 if no merit record exists yet
      return NextResponse.json({ count: 0 });
    }

    return NextResponse.json({ count: merit.count });
  } catch (error) {
    console.error("Error fetching merit count:", error);
    return NextResponse.json(
      { error: "Failed to fetch merit count" },
      { status: 500 }
    );
  }
}