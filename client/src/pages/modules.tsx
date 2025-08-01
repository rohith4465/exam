import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, PlayCircle, Circle } from "lucide-react";

export default function Modules() {
  const { user } = useAuth();
  
  const { data: modules, isLoading } = useQuery({
    queryKey: ["/api/modules"],
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="flex pt-16">
          <Sidebar />
          <main className="flex-1 ml-64 p-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading modules...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 ml-64 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learning Modules</h1>
            <p className="text-gray-600 dark:text-gray-400">Master Internet and Web Programming with our structured modules</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules?.map((module: any, index: number) => {
              const progress = Math.random() * 100; // This would come from actual progress data
              const isCompleted = progress === 100;
              const isInProgress = progress > 0 && progress < 100;
              const isNotStarted = progress === 0;

              return (
                <Card key={module.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <i className={`${getModuleIcon(module.title)} text-2xl`} style={{ color: module.color }}></i>
                        <div>
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription>{module.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center">
                        {isCompleted && <CheckCircle className="w-6 h-6 text-green-500" />}
                        {isInProgress && <PlayCircle className="w-6 h-6 text-yellow-500" />}
                        {isNotStarted && <Circle className="w-6 h-6 text-gray-400" />}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Progress value={progress} className="w-full" />
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-gray-600 dark:text-gray-400">{Math.round(progress)}% Complete</span>
                          <span className="text-gray-600 dark:text-gray-400">12 lessons</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Badge variant="secondary">
                            {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Not Started'}
                          </Badge>
                          <Badge variant="outline">Essential</Badge>
                        </div>
                        <Button size="sm" variant={isCompleted ? "outline" : "default"}>
                          {isCompleted ? 'Review' : isInProgress ? 'Continue' : 'Start'}
                        </Button>
                      </div>

                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <p>Next: {getNextLesson(module.title)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Module Roadmap */}
          <div className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle>Your Learning Roadmap</CardTitle>
                <CardDescription>Follow this path to master IWP step by step</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {modules?.map((module: any, index: number) => (
                    <div key={module.id} className="flex items-center space-x-4 p-4 rounded-lg border">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{module.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{module.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <Badge variant="outline">{Math.round(Math.random() * 100)}%</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

function getModuleIcon(title: string): string {
  const iconMap: { [key: string]: string } = {
    'HTML Basics': 'fab fa-html5 text-orange-500',
    'CSS Styling': 'fab fa-css3-alt text-blue-500',
    'JavaScript': 'fab fa-js text-yellow-500',
    'DOM Manipulation': 'fas fa-sitemap text-purple-500',
    'PHP Backend': 'fab fa-php text-purple-600',
    'Node.js': 'fab fa-node-js text-green-600',
  };
  return iconMap[title] || 'fas fa-code';
}

function getNextLesson(moduleTitle: string): string {
  const nextLessons: { [key: string]: string } = {
    'HTML Basics': 'HTML Forms and Input Types',
    'CSS Styling': 'CSS Flexbox Layout',
    'JavaScript': 'Functions and Scope',
    'DOM Manipulation': 'Event Handling',
    'PHP Backend': 'PHP Variables and Data Types',
    'Node.js': 'Setting up Node.js Environment',
  };
  return nextLessons[moduleTitle] || 'Getting Started';
}
