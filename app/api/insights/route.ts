import { NextResponse } from "next/server"
import { generateInsights } from "@/lib/ai-service"
import { mockBusinessData } from "@/lib/mock-data"

export async function POST() {
  try {
    const insights = await generateInsights(mockBusinessData)

    return NextResponse.json({
      insights,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error in insights API:", error)
    return NextResponse.json({ error: "Failed to generate insights" }, { status: 500 })
  }
}
