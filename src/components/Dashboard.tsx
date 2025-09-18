import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import { 
  MousePointer, 
  Brain, 
  Activity, 
  Eye,
  Clock,
  FileText,
  ArrowRight
} from "lucide-react";

export function Dashboard() {
  const quickStats = [
    {
      title: "Active Sessions",
      value: "1,247",
      change: "+12%",
      icon: <Activity className="h-5 w-5 text-green-600" />
    },
    {
      title: "Heatmaps Generated",
      value: "89",
      change: "+23%", 
      icon: <MousePointer className="h-5 w-5 text-blue-600" />
    },
    {
      title: "Sentiment Reports",
      value: "156",
      change: "+8%",
      icon: <Brain className="h-5 w-5 text-purple-600" />
    },
    {
      title: "Avg. Session Time",
      value: "4.2m",
      change: "+15%",
      icon: <Clock className="h-5 w-5 text-orange-600" />
    }
  ];

  const analyticsCards = [
    {
      title: "Mouse Tracking Heatmaps",
      description: "Visualize user interaction patterns, click distributions, and navigation flows across your interface.",
      icon: <MousePointer className="h-8 w-8 text-blue-600" />,
      stats: { sessions: "1,247", avgTime: "4.2m", completion: 78 },
      actions: ["View Heatmaps", "Download Report", "Share Analysis"]
    },
    {
      title: "Sentiment Analysis",
      description: "Understand user emotions and satisfaction levels through advanced sentiment detection and mood tracking.",
      icon: <Brain className="h-8 w-8 text-purple-600" />,
      stats: { analyzed: "2,341", positive: "68%", completion: 85 },
      actions: ["View Sentiment", "Trend Analysis"]
    }
  ];

  const recentActivity = [
    {
      type: "heatmap",
      title: "New heatmap generated for Homepage",
      time: "2 minutes ago",
      status: "completed"
    },
    {
      type: "sentiment", 
      title: "Sentiment analysis completed for Checkout Flow",
      time: "15 minutes ago",
      status: "completed"
    },
    {
      type: "heatmap",
      title: "Heatmap processing for Product Page",
      time: "1 hour ago", 
      status: "processing"
    },
    {
      type: "sentiment",
      title: "Weekly sentiment report generated",
      time: "3 hours ago",
      status: "completed"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-black text-white py-16 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h1 className="text-white mb-2">RUX Dashboard</h1>
              <p className="text-gray-300">
                Real-time insights and analytics for your UX feedback data
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="bg-white text-black hover:bg-gray-100">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <Card key={index} className="bg-white border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">{stat.title}</p>
                      <p className="text-2xl font-semibold text-black">{stat.value}</p>
                      <p className="text-green-600 text-sm">{stat.change} from last week</p>
                    </div>
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Analytics Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="mb-2">Analytics Overview</h2>
            <p className="text-gray-600">Access your mouse tracking and sentiment analysis data</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {analyticsCards.map((card, index) => (
              <Card key={index} className="bg-white border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        {card.icon}
                      </div>
                      <div>
                        <CardTitle className="text-black">{card.title}</CardTitle>
                        <CardDescription className="text-gray-600">
                          {card.description}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(card.stats).map(([key, value], statIndex) => (
                      <div key={statIndex} className="text-center">
                        <p className="text-2xl font-semibold text-black">{typeof value === 'number' ? `${value}%` : value}</p>
                        <p className="text-gray-600 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                        {typeof value === 'number' && (
                          <Progress value={value} className="mt-2 h-2" />
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <Separator />
                  
                  <div className="flex flex-wrap gap-2">
                    {card.actions.map((action, actionIndex) => (
                      <Button 
                        key={actionIndex} 
                        variant={actionIndex === 0 ? "default" : "outline"}
                        size="sm"
                        className={actionIndex === 0 ? "bg-black text-white hover:bg-gray-800" : ""}
                      >
                        {actionIndex === 0 && <Eye className="h-4 w-4 mr-2" />}
                        {action}
                        {actionIndex === 0 && <ArrowRight className="h-4 w-4 ml-2" />}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest processing results and generated reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        activity.type === 'heatmap' ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        {activity.type === 'heatmap' ? 
                          <MousePointer className="h-5 w-5 text-blue-600" /> : 
                          <Brain className="h-5 w-5 text-purple-600" />
                        }
                      </div>
                      <div>
                        <p className="text-black font-medium">{activity.title}</p>
                        <p className="text-gray-600 text-sm">{activity.time}</p>
                      </div>
                    </div>
                    <Badge variant={activity.status === 'completed' ? 'secondary' : 'outline'}>
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}