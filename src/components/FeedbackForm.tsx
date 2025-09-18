import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function FeedbackForm() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-black mb-4">Get Started with RUX</h2>
          <p className="text-gray-600">
            Share your design with us and receive instant AI-powered UX feedback
          </p>
        </div>
        
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Submit Your Design for Feedback</CardTitle>
            <CardDescription>
              Upload your design files or share a link to get comprehensive UX analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="project">Project Name</Label>
              <Input id="project" placeholder="Your project name" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="design-url">Design URL (Figma, Sketch, etc.)</Label>
              <Input id="design-url" placeholder="https://figma.com/..." />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Project Description</Label>
              <Textarea 
                id="description" 
                placeholder="Tell us about your project, target audience, and specific areas you'd like feedback on..."
                className="min-h-[120px]"
              />
            </div>
            
            <Button className="w-full bg-black text-white hover:bg-gray-800">
              Get AI Feedback
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}