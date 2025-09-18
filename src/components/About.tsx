import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  MousePointer,
  Brain,
  Activity,
  Smile,
  FileText,
  BarChart3,
  Clock,
  Target,
  Zap,
  Shield,
} from "lucide-react";

export function About() {
  const howItWorks = [
    {
      step: "01",
      title: "Mouse Tracking",
      description:
        "Advanced cursor movement analysis captures user interaction patterns, click behaviors, and navigation preferences in real-time.",
      icon: <MousePointer className="h-8 w-8 text-blue-600" />,
    },
    {
      step: "02",
      title: "Sentiment Analysis",
      description:
        "Natural language processing analyzes user feedback, comments, and interactions to understand emotional responses to your design.",
      icon: <Brain className="h-8 w-8 text-purple-600" />,
    },
    {
      step: "03",
      title: "Real-time Data Capture",
      description:
        "Continuous monitoring of user behavior, session duration, scroll patterns, and engagement metrics as they interact with your interface.",
      icon: <Activity className="h-8 w-8 text-green-600" />,
    },
    {
      step: "04",
      title: "Mood Detection",
      description:
        "AI algorithms analyze all captured data to determine user mood and frustration levels, providing context for feedback generation.",
      icon: <Smile className="h-8 w-8 text-orange-600" />,
    },
  ];

  const capabilities = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Precision Tracking",
      description:
        "Sub-pixel mouse movement tracking with 60fps data capture",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Instant Analysis",
      description:
        "Real-time sentiment processing with sub-second response times",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Privacy First",
      description:
        "GDPR compliant with anonymized data collection and processing",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Rich Analytics",
      description:
        "Comprehensive dashboard with detailed behavioral insights",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-black py-20 pt-32 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center ">
          <h2 className="mb-6 text-white">
            Revolutionizing UX Feedback with AI-Powered
            Behavioral Analysis
          </h2>
          <p className="text-white max-w-3xl mx-auto mb-8">
            RUX combines advanced mouse tracking, sentiment
            analysis, and real-time data capture to understand
            user emotions and generate intelligent feedback that
            helps you create better digital experiences.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">How RUX Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our sophisticated AI engine processes multiple
              data streams to provide comprehensive UX insights
              based on actual user behavior and emotional state.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {howItWorks.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline">
                        {item.step}
                      </Badge>
                      <h3>{item.title}</h3>
                    </div>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:pl-8">
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Intelligent Feedback Generation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">
                    Once data is captured and analyzed, RUX
                    generates contextual feedback based on:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      User interaction patterns and hesitation
                      points
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                      Emotional state and frustration indicators
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      Usability best practices and accessibility
                      guidelines
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                      Industry-specific design patterns and
                      standards
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Advanced Capabilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built with cutting-edge technology to provide the
              most accurate and actionable UX insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((capability, index) => (
              <Card
                key={index}
                className="bg-white border-gray-200 hover:shadow-md transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                    {capability.icon}
                  </div>
                  <CardTitle className="text-sm">
                    {capability.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-gray-600">
                    {capability.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Access */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-black to-gray-800 rounded-2xl p-8 text-white">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <BarChart3 className="h-8 w-8" />
              </div>
            </div>
            <h2 className="text-white mb-4">
              Comprehensive Dashboard Access
            </h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              All feedback and insights are automatically
              documented and organized in your personal
              dashboard. Access detailed reports, track
              improvements over time, and export data for team
              collaboration.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-300">
                  Real-time Updates
                </p>
              </div>
              <div className="text-center">
                <FileText className="h-6 w-6 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-300">
                  Detailed Reports
                </p>
              </div>
              <div className="text-center">
                <Target className="h-6 w-6 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-300">Action Items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What RUX Accomplishes */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">What RUX Accomplishes</h2>
            <p className="text-gray-600">
              Transform your design process with data-driven
              insights that lead to measurable improvements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>For Designers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Validate design decisions with real user
                    behavior data
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Identify usability issues before they impact
                    users
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Optimize user flows and reduce friction
                    points
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader>
                <CardTitle>For Businesses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Increase conversion rates through better UX
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Reduce development costs with early feedback
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-600">
                    Improve customer satisfaction and retention
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}