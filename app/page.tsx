import { Dashboard } from "@/components/dashboard"
import { InsightPanel } from "@/components/insight-panel"
import { ExecutiveSummary } from "@/components/executive-summary"
import { InteractiveInsights } from "@/components/interactive-insights"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="glass border-b sticky top-0 z-50 backdrop-blur-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="animate-fade-in">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                AI Data Storytelling Platform
              </h1>
              <p className="text-muted-foreground mt-2 text-lg">
                Automated insights and natural language summaries for your business data
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-sm font-medium text-primary">Live Data</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="glass p-1 h-12 bg-card/50 backdrop-blur-sm border border-border/50">
              <TabsTrigger
                value="dashboard"
                className="px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Dashboard
              </TabsTrigger>
              <TabsTrigger
                value="summary"
                className="px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Executive Summary
              </TabsTrigger>
              <TabsTrigger
                value="chat"
                className="px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Interactive Chat
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="dashboard" className="animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Dashboard />
              </div>
              <div className="lg:col-span-1">
                <InsightPanel />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="summary" className="animate-slide-up">
            <ExecutiveSummary />
          </TabsContent>

          <TabsContent value="chat" className="animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <InteractiveInsights />
              <InsightPanel />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
