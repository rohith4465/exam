import { useEffect, useState } from "react";
// import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Orbit, 
  Zap, 
  Code, 
  Play, 
  BookOpen, 
  Award,
  Sparkles,
  Globe,
  Layers,
  Atom,
  Palette,
  Cpu,
  Rocket
} from "lucide-react";
import { Link } from "wouter";

interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  isActive: boolean;
}

const iconMap: Record<string, any> = {
  "🧬": Globe,
  "🎨": Palette, 
  "⚡": Zap,
  "🌐": Layers,
  "🔮": Brain,
  "🚀": Rocket
};

const colorMap: Record<string, string> = {
  "orange": "from-orange-500 to-red-600",
  "blue": "from-blue-500 to-cyan-600", 
  "yellow": "from-yellow-500 to-orange-600",
  "green": "from-green-500 to-emerald-600",
  "purple": "from-purple-500 to-pink-600",
  "cyan": "from-cyan-500 to-blue-600"
};

export default function Modules() {
  const { toast } = useToast();
  // const { isAuthenticated, isLoading } = useAuth();

  const { data: modulesRaw, isLoading: modulesLoading } = useQuery({
    queryKey: ['/api/modules'],
    enabled: true,
  });
  const modules: Module[] = Array.isArray(modulesRaw) ? modulesRaw : [];

  const { data: progressRaw } = useQuery({
    queryKey: ['/api/user/progress'],
    enabled: true,
  });
  const progress = (progressRaw && typeof progressRaw === 'object' && 'completed' in progressRaw && 'total' in progressRaw)
    ? progressRaw as { completed: number; total: number }
    : { completed: 0, total: 1 };

  // useEffect(() => {
  //   if (!isLoading && !isAuthenticated) {
  //     toast({
  //       title: "Unauthorized",
  //       description: "You are logged out. Logging in again...",
  //       variant: "destructive",
  //     });
  //     setTimeout(() => {
  //       // window.location.href = "/api/login";
  //     }, 500);
  //     return;
  //   }
  // }, [isAuthenticated, isLoading, toast]);

  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen bg-black flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="relative">
  //           <div className="w-32 h-32 border-4 border-cyan-500/30 rounded-full animate-spin">
  //             <div className="absolute inset-2 border-4 border-purple-500/30 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}>
  //               <div className="absolute inset-2 border-4 border-pink-500/30 rounded-full animate-spin">
  //                 <div className="absolute inset-4 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
  //                   <Orbit className="text-white text-xl animate-pulse" />
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //         <p className="mt-6 text-cyan-400 text-xl font-mono">Loading Neural Modules...</p>
  //         <p className="text-gray-400 text-sm mt-2">Initializing consciousness pathways...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!isAuthenticated) {
  //   return null;
  // }

  return (
    <>
      <NeuralNavigation />
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Neural Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-cyan-900/10" />
      <div className="fixed inset-0 opacity-5">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="text-white text-2xl animate-pulse" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Neural Learning Modules
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Enter the quantum dimensions of web programming. Each module represents a different reality where your consciousness will expand beyond traditional learning.
          </p>

          {/* Overall Progress */}
          {progress && (
            <div className="mt-8 max-w-md mx-auto">
              <div className="bg-gray-800/50 border border-cyan-400/20 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-cyan-400 font-semibold">Neural Progress</span>
                  <span className="text-white font-mono">
                    {progress.completed}/{progress.total}
                  </span>
                </div>
                <Progress 
                  value={(progress.completed / progress.total) * 100} 
                  className="h-2 bg-gray-700"
                />
                <p className="text-gray-400 text-sm mt-2">
                  {Math.round((progress.completed / progress.total) * 100)}% consciousness expansion achieved
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modules Grid */}
        {modulesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-6 animate-pulse">
                <div className="w-12 h-12 bg-gray-700 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-700 rounded mb-2"></div>
                <div className="h-4 bg-gray-700 rounded mb-4"></div>
                <div className="h-10 bg-gray-700 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.isArray(modules) && modules.map((module: Module) => {
              const IconComponent = iconMap[module.icon] || Code;
              const gradientClass = colorMap[module.color] || "from-gray-500 to-gray-600";
              
              return (
                <Card key={module.id} className="bg-black/40 border border-cyan-400/20 backdrop-blur-sm overflow-hidden group hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-14 h-14 bg-gradient-to-r ${gradientClass} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="text-white text-xl" />
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                        <Cpu className="mr-1 h-3 w-3" />
                        Active
                      </Badge>
                    </div>
                    
                    <CardTitle className="text-white text-xl group-hover:text-cyan-400 transition-colors">
                      {module.title}
                    </CardTitle>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {module.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="space-y-4">
                      {/* Module Stats */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center text-blue-400">
                            <BookOpen className="w-4 h-4 mr-1" />
                            <span>8 lessons</span>
                          </div>
                          <div className="flex items-center text-purple-400">
                            <Award className="w-4 h-4 mr-1" />
                            <span>3 quizzes</span>
                          </div>
                        </div>
                        <div className="flex items-center text-yellow-400">
                          <Sparkles className="w-4 h-4 mr-1" />
                          <span>Level {module.order}</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Neural Sync</span>
                          <span className="text-cyan-400">47%</span>
                        </div>
                        <Progress value={47} className="h-1.5 bg-gray-700" />
                      </div>

                      {/* Action Button */}
                      <Link href={`/modules/${module.id}`}>
                        <Button className={`w-full bg-gradient-to-r ${gradientClass} hover:opacity-90 transition-opacity`}>
                          <Play className="mr-2 h-4 w-4" />
                          Enter Neural Dimension
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Neural Status */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-800/30 border border-cyan-400/20 rounded-full px-6 py-3 backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-sm">Neural Matrix Connected</span>
            </div>
            <div className="w-px h-4 bg-gray-600" />
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 text-sm">Consciousness Level: Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}