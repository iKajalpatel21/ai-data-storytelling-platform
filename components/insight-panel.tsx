"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Loader2, Sparkles, TrendingUp, AlertCircle, Target } from "lucide-react"

interface InsightResponse {
  insights: string
  timestamp: string
}

export function InsightPanel() {
  const [insights, setInsights] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  const generateInsights = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to generate insights")
      }

      const data: InsightResponse = await response.json()
      setInsights(data.insights)
      setLastUpdated(new Date(data.timestamp).toLocaleString())
    } catch (error) {
      console.error("Error generating insights:", error)
      setInsights("Unable to generate insights. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* AI Insights Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Insights
              </CardTitle>
              <CardDescription>Natural language summary of your business data</CardDescription>
            </div>
            <Button onClick={generateInsights} disabled={isLoading} size="sm">
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {insights ? (
            <div className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <p className="text-foreground leading-relaxed">{insights}</p>
              </div>
              {lastUpdated && <div className="text-xs text-muted-foreground">Last updated: {lastUpdated}</div>}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Click "Generate" to get AI-powered insights from your dashboard data</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Key Metrics Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Key Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Revenue Growth</span>
            <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
              +15.0%
            </Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Top Region</span>
            <Badge variant="secondary">APAC (+22.5%)</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Churn Rate</span>
            <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">
              3.2% (+0.8%)
            </Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Conversion Rate</span>
            <Badge variant="outline">4.7% (-0.3%)</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Anomalies & Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            Anomalies Detected
          </CardTitle>
          <CardDescription>Unusual patterns requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
              <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-orange-800 dark:text-orange-200">Ad Spend Spike</p>
                <p className="text-orange-700 dark:text-orange-300">Q2 advertising costs increased 40% above normal</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
              <Target className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-800 dark:text-blue-200">Mobile Traffic Surge</p>
                <p className="text-blue-700 dark:text-blue-300">Mobile visits up 65% - optimization opportunity</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800">
              <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800 dark:text-yellow-200">Enterprise Delays</p>
                <p className="text-yellow-700 dark:text-yellow-300">3 major deals pushed to next quarter</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <TrendingUp className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Target className="h-4 w-4 mr-2" />
            Set Alerts
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Sparkles className="h-4 w-4 mr-2" />
            Schedule Insights
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
