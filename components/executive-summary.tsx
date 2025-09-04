"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { FileText, Download, Share2, Calendar, TrendingUp, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface ExecutiveSummaryProps {
  insights?: string
}

export function ExecutiveSummary({ insights }: ExecutiveSummaryProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const handleExport = () => {
    // Placeholder for export functionality
    console.log("Exporting executive summary...")
  }

  const handleShare = () => {
    // Placeholder for share functionality
    console.log("Sharing executive summary...")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className="border-l-4 border-l-primary">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl font-bold">Executive Summary</CardTitle>
              </div>
              <CardDescription className="text-base">AI-Generated Business Intelligence Report</CardDescription>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {currentDate}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  Generated at {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Key Performance Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance Overview</CardTitle>
          <CardDescription>Critical metrics at a glance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-700 dark:text-green-300">$2.45M</div>
              <div className="text-sm text-green-600 dark:text-green-400">Revenue (+15%)</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
              <CheckCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">22.5%</div>
              <div className="text-sm text-blue-600 dark:text-blue-400">APAC Growth</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-700 dark:text-orange-300">3.2%</div>
              <div className="text-sm text-orange-600 dark:text-orange-400">Churn Rate (+0.8%)</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI-Generated Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Strategic Insights</CardTitle>
          <CardDescription>AI-powered analysis of your business performance</CardDescription>
        </CardHeader>
        <CardContent>
          {insights ? (
            <div className="prose prose-sm max-w-none">
              <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-l-primary">
                <p className="text-foreground leading-relaxed text-balance">{insights}</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No insights generated yet</p>
              <p>Generate AI insights from the dashboard to see strategic recommendations here.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recommended Actions</CardTitle>
          <CardDescription>Priority items based on current performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium">Address Churn Rate Increase</h4>
                  <Badge variant="destructive">High Priority</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Investigate the 0.8% increase in churn rate, particularly in North America region.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium">Optimize Ad Spend Efficiency</h4>
                  <Badge variant="secondary">Medium Priority</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Review Q2 ad spend spike and optimize budget allocation for better ROI.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium">Capitalize on APAC Growth</h4>
                  <Badge variant="default">Opportunity</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Scale successful APAC strategies to other regions for continued growth.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Metadata */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Report Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-medium mb-2">Data Sources</div>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Revenue Management System</li>
                <li>• Customer Analytics Platform</li>
                <li>• Regional Sales Database</li>
              </ul>
            </div>
            <div>
              <div className="font-medium mb-2">Analysis Period</div>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Current Period: June 2024</li>
                <li>• Comparison: May 2024</li>
                <li>• Trend Analysis: Jan-Jun 2024</li>
              </ul>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">AI</AvatarFallback>
              </Avatar>
              Generated by AI Data Storytelling Platform
            </div>
            <div>Confidence Level: 94%</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
