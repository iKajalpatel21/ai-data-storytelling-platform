export const mockBusinessData = {
  revenue: {
    current: 2450000,
    previous: 2130000,
    growth: 15.0,
  },
  regions: [
    { name: "APAC", revenue: 980000, growth: 22.5 },
    { name: "North America", revenue: 850000, growth: 8.2 },
    { name: "Europe", revenue: 620000, growth: 12.1 },
  ],
  churn: {
    rate: 3.2,
    change: 0.8,
  },
  conversion: {
    rate: 4.7,
    change: -0.3,
  },
  anomalies: ["Ad spend spike in Q2", "Unusual mobile traffic increase", "Enterprise deals delayed"],
}

export const chartData = {
  monthlyRevenue: [
    { month: "Jan", revenue: 1800000, target: 1900000 },
    { month: "Feb", revenue: 1950000, target: 1900000 },
    { month: "Mar", revenue: 2130000, target: 2000000 },
    { month: "Apr", revenue: 2280000, target: 2100000 },
    { month: "May", revenue: 2350000, target: 2200000 },
    { month: "Jun", revenue: 2450000, target: 2300000 },
  ],
  regionBreakdown: [
    { region: "APAC", revenue: 980000, percentage: 40 },
    { region: "North America", revenue: 850000, percentage: 35 },
    { region: "Europe", revenue: 620000, percentage: 25 },
  ],
  customerMetrics: [
    { month: "Jan", churn: 2.8, conversion: 5.2 },
    { month: "Feb", churn: 2.9, conversion: 5.0 },
    { month: "Mar", churn: 3.1, conversion: 4.8 },
    { month: "Apr", churn: 3.0, conversion: 4.9 },
    { month: "May", churn: 3.2, conversion: 4.7 },
    { month: "Jun", churn: 3.2, conversion: 4.7 },
  ],
}
