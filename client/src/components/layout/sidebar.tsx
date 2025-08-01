import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, PlayCircle, Circle, Code, HelpCircle, FileText } from "lucide-react";
import { Link } from "wouter";

export default function Sidebar() {
  const { user } = useAuth();

  const { data: modules } = useQuery({
    queryKey: ["/api/modules"],
    enabled: !!user,
  });

  const { data: progressData } = useQuery({
    queryKey: ["/api/user/progress"],
    enabled: !!user,
  });

  // Calculate overall progress
  const overallProgress = progressData ? Math.round((progressData.completed / progressData.total) * 100) : 68;

  const moduleProgressData = [
    { id: "html", title: "HTML Basics", icon: "fab fa-html5", color: "text-orange-500", progress: 100, status: "completed" },
    { id: "css", title: "CSS Styling", icon: "fab fa-css3-alt", color: "text-blue-500", progress: 85, status: "in-progress" },
    { id: "js", title: "JavaScript", icon: "fab fa-js", color: "text-yellow-500", progress: 45, status: "in-progress" },
    { id: "dom", title: "DOM Manipulation", icon: "fas fa-sitemap", color: "text-purple-500", progress: 0, status: "not-started" },
    { id: "php", title: "PHP Backend", icon: "fab fa-php", color: "text-purple-600", progress: 0, status: "not-started" },
    { id: "node", title: "Node.js", icon: "fab fa-node-js", color: "text-green-600", progress: 0, status: "not-started" },
  ];

  const getStatusIcon = (status: string, progress: number) => {
    if (status === "completed" || progress === 100) {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    } else if (status === "in-progress" && progress > 0) {
      return <PlayCircle className="w-5 h-5 text-yellow-500" />;
    } else {
      return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string, progress: number) => {
    if (status === "completed" || progress === 100) {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">100%</Badge>;
    } else if (status === "in-progress" && progress > 0) {
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">{progress}%</Badge>;
    } else {
      return <Badge variant="outline">0%</Badge>;
    }
  };

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 fixed left-0 top-16 bottom-0 overflow-y-auto sidebar-scroll">
      <div className="p-6">
        {/* Progress Overview */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Overall Progress</h3>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
            <div 
              className="h-2 rounded-full gradient-bg transition-all duration-300" 
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">{overallProgress}% Complete</p>
        </div>

        {/* Modules */}
        <div className="space-y-2 mb-8">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Learning Modules</h3>
          
          <div className="space-y-1">
            {moduleProgressData.map((module) => (
              <Link key={module.id} href={`/modules/${module.id}`}>
                <button 
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-all ${
                    module.status === "in-progress" && module.progress > 80 
                      ? "bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500" 
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${module.icon} ${module.color} text-lg`}></i>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">{module.title}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(module.status, module.progress)}
                    {getStatusIcon(module.status, module.progress)}
                  </div>
                </button>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Quick Actions</h3>
          
          <Link href="/playground">
            <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-all">
              <Code className="w-4 h-4 text-blue-500" />
              <span className="text-gray-700 dark:text-gray-300 text-sm">Code Playground</span>
            </button>
          </Link>
          
          <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-all">
            <HelpCircle className="w-4 h-4 text-yellow-500" />
            <span className="text-gray-700 dark:text-gray-300 text-sm">Ask Bava AI</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-all">
            <FileText className="w-4 h-4 text-red-500" />
            <span className="text-gray-700 dark:text-gray-300 text-sm">Export Notes</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
