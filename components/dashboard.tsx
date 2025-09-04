"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"
import { chartData } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, DollarSign, Users, Target, AlertTriangle, Filter, Calendar } from "lucide-react"

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "Target",
    color: "hsl(var(--chart-2))",
  },
  churn: {
    label: "Churn Rate",
    color: "hsl(var(--chart-3))",
  },
  conversion: {
    label: "Conversion Rate",
    color: "hsl(var(--chart-4))",
  },
}

const regionColors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"]

export function Dashboard() {
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("6months")
  const [selectedMetric, setSelectedMetric] = useState<string>("revenue")
  const [drillDownData, setDrillDownData] = useState<any>(null)

  const handleRegionClick = (data: any) => {
    setDrillDownData(data)
    setSelectedRegion(data.region)
  }

  const handleResetFilters = () => {
    setSelectedRegion("all")
    setSelectedTimeframe("6months")
    setSelectedMetric("revenue")
    setDrillDownData(null)
  }

  const getFilteredData = () => {
    if (selectedRegion === "all") return chartData.monthlyRevenue

    // Simulate filtered data based on region selection
    return chartData.monthlyRevenue.map((item) => ({
      ...item,
      revenue: item.revenue * (selectedRegion === "APAC" ? 0.4 : selectedRegion === "North America" ? 0.35 : 0.25),
    }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Data Exploration
              </CardTitle>
              <CardDescription>Interactive filters and drill-down analysis</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={handleResetFilters}>
              Reset Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="12months">12 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="APAC">APAC</SelectItem>
                  <SelectItem value="North America">North America</SelectItem>
                  <SelectItem value="Europe">Europe</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="growth">Growth</SelectItem>
                  <SelectItem value="customers">Customers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedRegion !== "all" && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Region: {selectedRegion}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$2.45M</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +15% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
              +0.8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
              -0.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Anomalies</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Detected this period</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend {selectedRegion !== "all" && `- ${selectedRegion}`}</CardTitle>
          <CardDescription>
            Monthly revenue vs target performance
            {selectedTimeframe !== "6months" && ` (${selectedTimeframe})`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={getFilteredData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, ""]}
                />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={3} name="Revenue" />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="var(--color-target)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Region</CardTitle>
            <CardDescription>Click on regions for detailed analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData.regionBreakdown}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="revenue"
                    nameKey="region"
                    onClick={handleRegionClick}
                    className="cursor-pointer"
                  >
                    {chartData.regionBreakdown.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={regionColors[index % regionColors.length]}
                        stroke={selectedRegion === entry.region ? "#000" : "none"}
                        strokeWidth={selectedRegion === entry.region ? 2 : 0}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2">
              {chartData.regionBreakdown.map((region, index) => (
                <div
                  key={region.region}
                  className={`flex items-center justify-between text-sm p-2 rounded cursor-pointer transition-colors ${
                    selectedRegion === region.region ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                  onClick={() => handleRegionClick(region)}
                >
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: regionColors[index] }} />
                    {region.region}
                  </div>
                  <span className="font-medium">${(region.revenue / 1000000).toFixed(2)}M</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Metrics</CardTitle>
            <CardDescription>Churn and conversion trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.customerMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} formatter={(value: number) => [`${value}%`, ""]} />
                  <Bar dataKey="churn" fill="var(--color-churn)" name="Churn Rate" />
                  <Bar dataKey="conversion" fill="var(--color-conversion)" name="Conversion Rate" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {drillDownData && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Detailed Analysis: {drillDownData.region}
            </CardTitle>
            <CardDescription>Deep dive into regional performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-primary/10 border">
                <div className="text-2xl font-bold text-primary">${(drillDownData.revenue / 1000000).toFixed(2)}M</div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                <div className="text-2xl font-bold text-green-600">{drillDownData.percentage}%</div>
                <div className="text-sm text-muted-foreground">Market Share</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                <div className="text-2xl font-bold text-blue-600">{Math.round(drillDownData.revenue / 50000)}</div>
                <div className="text-sm text-muted-foreground">Est. Customers</div>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2">Regional Insights</h4>
              <p className="text-sm text-muted-foreground">
                {drillDownData.region === "APAC" &&
                  "Strong growth driven by digital transformation initiatives and expanding market presence in Southeast Asia."}
                {drillDownData.region === "North America" &&
                  "Steady performance with opportunities for enterprise segment expansion and customer retention improvements."}
                {drillDownData.region === "Europe" &&
                  "Moderate growth with potential for increased market penetration in emerging European markets."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
