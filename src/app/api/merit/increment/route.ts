import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST() {
  try {
    // Find or create the merit record
    let merit = await db.merit.findFirst();
    
    if (!merit) {
      // Create a new merit record if none exists
      merit = await db.merit.create({
        data: {
          count: 1,
        },
      });
    } else {
      // Increment the existing merit count
      merit = await db.merit.update({
        where: {
          id: merit.id,
        },
        data: {
          count: merit.count + 1,
        },
      });
    }

    return NextResponse.json({ count: merit.count });
  } catch (error) {
    console.error("Error incrementing merit:", error);
    return NextResponse.json(
      { error: "Failed to increment merit" },
      { status: 500 }
    );
  }
}