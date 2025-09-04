import { createGroq } from "@ai-sdk/groq"
import { generateText } from "ai"

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY || "dummy-key",
})

export interface BusinessMetrics {
  revenue: {
    current: number
    previous: number
    growth: number
  }
  regions: {
    name: string
    revenue: number
    growth: number
  }[]
  churn: {
    rate: number
    change: number
  }
  conversion: {
    rate: number
    change: number
  }
  anomalies: string[]
}

export async function generateInsights(metrics: BusinessMetrics): Promise<string> {
  if (!process.env.GROQ_API_KEY) {
    return `Based on the current metrics, revenue has ${metrics.revenue.growth > 0 ? "increased" : "decreased"} by ${Math.abs(metrics.revenue.growth)}% to $${metrics.revenue.current.toLocaleString()}. ${metrics.regions[0]?.name} is the top performing region with $${metrics.regions[0]?.revenue.toLocaleString()} in revenue. Customer churn is at ${metrics.churn.rate}% with conversion rates at ${metrics.conversion.rate}%. Consider focusing on ${metrics.revenue.growth < 0 ? "revenue recovery strategies" : "sustaining growth momentum"} and ${metrics.churn.rate > 5 ? "reducing churn through improved retention programs" : "maintaining current customer satisfaction levels"}.`
  }

  const prompt = `
You are a senior business analyst. Analyze the following business metrics and provide a clear, executive-level summary in natural language. Focus on key insights, trends, and actionable recommendations.

Business Metrics:
- Revenue: $${metrics.revenue.current.toLocaleString()} (${metrics.revenue.growth > 0 ? "+" : ""}${metrics.revenue.growth}% vs previous period)
- Top performing regions: ${metrics.regions
    .slice(0, 2)
    .map((r) => `${r.name} ($${r.revenue.toLocaleString()}, ${r.growth > 0 ? "+" : ""}${r.growth}%)`)
    .join(", ")}
- Customer churn rate: ${metrics.churn.rate}% (${metrics.churn.change > 0 ? "+" : ""}${metrics.churn.change}% change)
- Conversion rate: ${metrics.conversion.rate}% (${metrics.conversion.change > 0 ? "+" : ""}${metrics.conversion.change}% change)
- Notable anomalies: ${metrics.anomalies.join(", ")}

Provide a 3-4 sentence executive summary that highlights the most important insights and recommendations.
`

  try {
    const { text } = await generateText({
      model: groq("llama-3.1-70b-versatile"),
      prompt,
      maxTokens: 300,
    })

    return text
  } catch (error) {
    console.error("Error generating insights:", error)
    return `Based on the current metrics, revenue has ${metrics.revenue.growth > 0 ? "increased" : "decreased"} by ${Math.abs(metrics.revenue.growth)}% to $${metrics.revenue.current.toLocaleString()}. ${metrics.regions[0]?.name} is the top performing region with $${metrics.regions[0]?.revenue.toLocaleString()} in revenue. Customer churn is at ${metrics.churn.rate}% with conversion rates at ${metrics.conversion.rate}%. Consider focusing on ${metrics.revenue.growth < 0 ? "revenue recovery strategies" : "sustaining growth momentum"} and ${metrics.churn.rate > 5 ? "reducing churn through improved retention programs" : "maintaining current customer satisfaction levels"}.`
  }
}
