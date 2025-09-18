import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Brain, Zap, Target } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <Brain className="h-12 w-12 text-blue-600" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms analyze your UX designs to provide comprehensive feedback on usability, accessibility, and user flow optimization."
    },
    {
      icon: <Zap className="h-12 w-12 text-green-600" />,
      title: "Instant Feedback",
      description: "Get real-time insights and suggestions as you design. No more waiting for user testing cycles or lengthy review processes."
    },
    {
      icon: <Target className="h-12 w-12 text-purple-600" />,
      title: "Actionable Insights",
      description: "Receive specific, actionable recommendations that help you improve conversion rates, reduce bounce rates, and enhance user satisfaction."
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-black mb-4">Why Choose RUX?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Transform your design process with intelligent feedback that helps you create better user experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-black">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}