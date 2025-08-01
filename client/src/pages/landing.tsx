import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, BookOpen, Brain, Trophy, Users, Zap } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
              <Code className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">WebWhiz</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">IWP Zero to Hero</p>
            </div>
          </div>
          <Button onClick={handleLogin} size="lg">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-4" variant="secondary">
            Zero to Hero Learning Platform
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Master Internet & Web Programming
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Interactive, exam-focused learning platform designed for college students. 
            Learn HTML, CSS, JavaScript, PHP, Node.js with live coding and AI support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleLogin} size="lg" className="text-lg px-8 py-3">
              Start Learning Free
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need to Excel
          </h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From basic HTML to advanced Node.js, we've got you covered with interactive lessons,
            practice quizzes, and real exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <BookOpen className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <CardTitle>6 Core Modules</CardTitle>
              <CardDescription>
                HTML, CSS, JavaScript, DOM, PHP, and Node.js - all structured for college curriculum
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Code className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <CardTitle>Live Code Playground</CardTitle>
              <CardDescription>
                Write, test, and debug code in real-time with our interactive editor and preview
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Brain className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <CardTitle>AI Doubt Assistant</CardTitle>
              <CardDescription>
                Get instant help from "Ask Bava" - your 24/7 programming doubt solving companion
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <CardTitle>Previous Year Papers</CardTitle>
              <CardDescription>
                Practice with solved exam papers from past years to ace your college exams
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <CardTitle>Telugu + English</CardTitle>
              <CardDescription>
                Learn in your comfort language with Tenglish support for better understanding
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>Progress Tracking</CardTitle>
              <CardDescription>
                Track your learning journey with detailed analytics and achievement badges
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
          <CardContent className="text-center py-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Become a Web Development Hero?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of students already mastering IWP with WebWhiz
            </p>
            <Button onClick={handleLogin} size="lg" variant="secondary" className="text-lg px-8 py-3">
              Start Your Journey Now
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
        <p>&copy; 2024 WebWhiz. Built for college students, by developers who care about education.</p>
      </footer>
    </div>
  );
}
