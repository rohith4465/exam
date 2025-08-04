import { useEffect } from "react";
// import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  TrendingUp, 
  Award, 
  Target, 
  Zap,
  BookOpen,
  Clock,
  CheckCircle2,
  Star,
  Flame,
  Trophy,
  BarChart3,
  Activity
} from "lucide-react";

export default function ProgressPage() {
  const { toast } = useToast();
  // const { isAuthenticated, isLoading, user } = useAuth();

  const { data: progress } = useQuery({
    queryKey: ['/api/user/progress'],
    enabled: true,
  });

  const { data: modules } = useQuery({
    queryKey: ['/api/modules'],
    enabled: true,
  });

  // useEffect(() => {
  //   if (!isLoading && !isAuthenticated) {
  //     toast({
  //       title: "Unauthorized",
  //       description: "You are logged out. Logging in again...",
  //       variant: "destructive",
  //     });
  //     setTimeout(() => {
  //       window.location.href = "/api/login";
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
  //                   <Brain className="text-white text-xl animate-pulse" />
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //         <p className="mt-6 text-cyan-400 text-xl font-mono">Analyzing Neural Progress...</p>
  //         <p className="text-gray-400 text-sm mt-2">Reading consciousness patterns...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!isAuthenticated) {
  //   return null;
  // }

  const completionPercentage = (progress as any)?.completed && (progress as any)?.total ? Math.round(((progress as any).completed / (progress as any).total) * 100) : 0;
  const streakDays = 7; // Mock data - would come from backend
  const totalStudyTime = 2840; // Mock data in minutes
  const currentLevel = Math.floor(completionPercentage / 20) + 1;
  const nextLevelProgress = completionPercentage % 20;

  return (
    <>
      <NeuralNavigation />
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Neural Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-cyan-900/10" />
      <div className="fixed inset-0 opacity-5">
        {[...Array(40)].map((_, i) => (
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
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-white text-2xl animate-pulse" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-xl blur opacity-30 animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Neural Progress Matrix
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Monitor your consciousness expansion through the quantum learning dimensions. Track neural pathway development and reality transcendence levels.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-black/40 border border-cyan-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Target className="text-cyan-400 text-lg" />
                </div>
                <div>
                  <p className="text-cyan-400 text-sm font-medium">Completion</p>
                  <p className="text-white text-xl font-bold">{completionPercentage}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-orange-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Flame className="text-orange-400 text-lg" />
                </div>
                <div>
                  <p className="text-orange-400 text-sm font-medium">Streak</p>
                  <p className="text-white text-xl font-bold">{streakDays} days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-purple-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="text-purple-400 text-lg" />
                </div>
                <div>
                  <p className="text-purple-400 text-sm font-medium">Study Time</p>
                  <p className="text-white text-xl font-bold">{Math.floor(totalStudyTime / 60)}h {totalStudyTime % 60}m</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-yellow-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Trophy className="text-yellow-400 text-lg" />
                </div>
                <div>
                  <p className="text-yellow-400 text-sm font-medium">Neural Level</p>
                  <p className="text-white text-xl font-bold">{currentLevel}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Progress */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Progress */}
            <Card className="bg-black/40 border border-cyan-400/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-cyan-400">
                  <Brain className="w-6 h-6" />
                  <span>Neural Consciousness Expansion</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgb(55 65 81)"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        strokeDasharray={`${completionPercentage}, 100`}
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">{completionPercentage}%</div>
                        <div className="text-xs text-gray-400">Complete</div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4">
                    {(progress as any)?.completed || 0} of {(progress as any)?.total || 0} neural pathways activated
                  </p>
                  
                  <div className="flex justify-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2 text-green-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{(progress as any)?.completed || 0} Completed</span>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-400">
                      <BookOpen className="w-4 h-4" />
                      <span>{((progress as any)?.total || 0) - ((progress as any)?.completed || 0)} Remaining</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Module Progress */}
            <Card className="bg-black/40 border border-purple-400/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-purple-400">
                  <BarChart3 className="w-6 h-6" />
                  <span>Module Neural Synchronization</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(modules as any[] || []).map((module: any, index: number) => {
                  const moduleProgress = 30 + (index * 15); // Mock progress
                  return (
                    <div key={module.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 bg-gradient-to-r ${
                            module.color === 'orange' ? 'from-orange-500 to-red-600' :
                            module.color === 'blue' ? 'from-blue-500 to-cyan-600' :
                            module.color === 'yellow' ? 'from-yellow-500 to-orange-600' :
                            module.color === 'green' ? 'from-green-500 to-emerald-600' :
                            module.color === 'purple' ? 'from-purple-500 to-pink-600' :
                            'from-cyan-500 to-blue-600'
                          } rounded-lg flex items-center justify-center text-xs`}>
                            {module.icon}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{module.title}</p>
                            <p className="text-gray-400 text-xs">Level {module.order}</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-400/50 text-xs">
                          {moduleProgress}%
                        </Badge>
                      </div>
                      <Progress value={moduleProgress} className="h-2 bg-gray-700" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Level Progress */}
            <Card className="bg-black/40 border border-yellow-400/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-yellow-400">
                  <Star className="w-6 h-6" />
                  <span>Neural Level</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">Level {currentLevel}</div>
                  <p className="text-gray-400 text-sm">Consciousness Rank</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Progress to Level {currentLevel + 1}</span>
                    <span className="text-yellow-400">{nextLevelProgress * 5}%</span>
                  </div>
                  <Progress value={nextLevelProgress * 5} className="h-2 bg-gray-700" />
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">XP to next level</span>
                    <span className="text-yellow-400">{(20 - nextLevelProgress) * 50} XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-black/40 border border-green-400/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-green-400">
                  <Award className="w-6 h-6" />
                  <span>Neural Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="text-green-400 text-sm" />
                  </div>
                  <div>
                    <p className="text-green-400 text-sm font-medium">First Connection</p>
                    <p className="text-gray-400 text-xs">Established neural link</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Flame className="text-blue-400 text-sm" />
                  </div>
                  <div>
                    <p className="text-blue-400 text-sm font-medium">Week Streak</p>
                    <p className="text-gray-400 text-xs">7 days continuous learning</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20 opacity-50">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Trophy className="text-purple-400 text-sm" />
                  </div>
                  <div>
                    <p className="text-purple-400 text-sm font-medium">Neural Master</p>
                    <p className="text-gray-400 text-xs">Complete all modules</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity */}
            <Card className="bg-black/40 border border-cyan-400/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-cyan-400">
                  <Activity className="w-6 h-6" />
                  <span>Neural Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Today</span>
                  <span className="text-cyan-400">2h 30m</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">This Week</span>
                  <span className="text-cyan-400">12h 45m</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Average/Day</span>
                  <span className="text-cyan-400">1h 50m</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}