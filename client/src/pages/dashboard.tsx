import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { NeuralNavigation } from "@/components/neural-navigation";
import { 
  Brain, 
  Orbit, 
  Zap, 
  Code, 
  Trophy, 
  Target, 
  Activity, 
  Cpu, 
  Sparkles,
  Globe,
  Users,
  BookOpen,
  MessageCircle,
  TrendingUp,
  Layers,
  Atom
} from "lucide-react";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [neuralActivity, setNeuralActivity] = useState(0);
  const [quantumSync, setQuantumSync] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        // window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  useEffect(() => {
    // Simulate neural activity
    const interval = setInterval(() => {
      setNeuralActivity(prev => (prev + Math.random() * 10) % 100);
    }, 2000);

    // Quantum sync animation
    const syncInterval = setInterval(() => {
      setQuantumSync(prev => !prev);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(syncInterval);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-32 h-32 border-4 border-cyan-500/30 rounded-full animate-spin">
              <div className="absolute inset-2 border-4 border-purple-500/30 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}>
                <div className="absolute inset-2 border-4 border-pink-500/30 rounded-full animate-spin">
                  <div className="absolute inset-4 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Brain className="text-white text-xl animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-cyan-400 text-xl font-mono">Initializing Neural Matrix...</p>
          <p className="text-gray-400 text-sm mt-2">Quantum consciousness loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <>
      <NeuralNavigation />
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
      <div className="fixed inset-0 opacity-10">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Neural Header */}
      <header className="relative z-10 border-b border-cyan-400/20 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`relative transition-all duration-1000 ${quantumSync ? 'scale-110' : 'scale-100'}`}>
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Orbit className="text-white text-xl animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Neural Command Center
                </h1>
                <p className="text-sm text-cyan-300 font-mono">
                  Welcome back, {(user as any)?.firstName || 'Neural Programmer'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Cpu className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Neural Activity: {Math.floor(neuralActivity)}%</span>
              </div>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="border-red-400/50 text-red-400 hover:bg-red-400/10"
              >
                Exit Matrix
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        {/* Quantum Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: "Neural Networks Mastered",
              value: "7",
              change: "+2",
              icon: <Brain className="w-8 h-8 text-cyan-400" />,
              gradient: "from-cyan-500/20 to-blue-500/20",
              border: "border-cyan-400/30"
            },
            {
              title: "Quantum Code Commits",
              value: "142",
              change: "+23",
              icon: <Code className="w-8 h-8 text-green-400" />,
              gradient: "from-green-500/20 to-emerald-500/20",
              border: "border-green-400/30"
            },
            {
              title: "Reality Levels Unlocked",
              value: "4",
              change: "+1",
              icon: <Layers className="w-8 h-8 text-purple-400" />,
              gradient: "from-purple-500/20 to-pink-500/20",
              border: "border-purple-400/30"
            },
            {
              title: "Mind-Meld Sessions",
              value: "28",
              change: "+7",
              icon: <Atom className="w-8 h-8 text-yellow-400" />,
              gradient: "from-yellow-500/20 to-orange-500/20",
              border: "border-yellow-400/30"
            }
          ].map((stat, index) => (
            <Card key={index} className={`bg-black/50 backdrop-blur-sm border-2 ${stat.border} hover:border-opacity-60 transition-all duration-500`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  {stat.icon}
                  <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Neural Learning Pathways */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card className="bg-black/50 backdrop-blur-sm border-2 border-cyan-400/30">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl text-white">
                  <Orbit className="mr-3 h-6 w-6 text-cyan-400" />
                  Active Neural Pathways
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { name: "JavaScript Quantum Mechanics", progress: 78, color: "cyan" },
                    { name: "CSS Reality Manipulation", progress: 92, color: "purple" },
                    { name: "HTML Neural Architecture", progress: 65, color: "green" },
                    { name: "Node.js Consciousness", progress: 34, color: "yellow" }
                  ].map((pathway, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{pathway.name}</span>
                        <span className={`text-${pathway.color}-400 font-mono`}>{pathway.progress}%</span>
                      </div>
                      <div className="relative">
                        <Progress 
                          value={pathway.progress} 
                          className="h-3 bg-gray-800"
                        />
                        <div 
                          className={`absolute top-0 left-0 h-3 bg-gradient-to-r from-${pathway.color}-500 to-${pathway.color}-400 rounded-full transition-all duration-1000`}
                          style={{ width: `${pathway.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="bg-black/50 backdrop-blur-sm border-2 border-purple-400/30 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center text-xl text-white">
                  <Brain className="mr-3 h-5 w-5 text-purple-400" />
                  Neural Assistant
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-400/20">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-purple-300 text-sm font-medium">Bava AI</p>
                        <p className="text-gray-300 text-sm mt-1">
                          Ready to enhance your neural programming abilities. What reality would you like to explore today?
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Start Mind-Meld Session
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/50 backdrop-blur-sm border-2 border-green-400/30">
              <CardHeader>
                <CardTitle className="flex items-center text-xl text-white">
                  <Target className="mr-3 h-5 w-5 text-green-400" />
                  Quantum Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Master React Hooks Dimension",
                    "Unlock CSS Grid Universe", 
                    "Decode JavaScript Mysteries",
                    "Transcend Node.js Reality"
                  ].map((objective, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-500/5 transition-colors">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-gray-300 text-sm">{objective}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quantum Playground */}
        <Card className="bg-black/50 backdrop-blur-sm border-2 border-cyan-400/30 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl text-white">
              <Code className="mr-3 h-6 w-6 text-cyan-400" />
              Neural Code Laboratory
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Recent Quantum Experiments</h3>
                {[
                  { name: "Neural Network Visualizer", lang: "JS", date: "2 hours ago" },
                  { name: "Quantum CSS Animation", lang: "CSS", date: "1 day ago" },
                  { name: "Reality Distortion Script", lang: "HTML", date: "3 days ago" }
                ].map((experiment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                    <div>
                      <p className="text-white font-medium">{experiment.name}</p>
                      <p className="text-gray-400 text-sm">{experiment.date}</p>
                    </div>
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-400/50">
                      {experiment.lang}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-lg py-6">
                  <Zap className="mr-2 h-5 w-5" />
                  Enter Neural Playground
                </Button>
                <Button variant="outline" className="w-full border-purple-400/50 text-purple-400 hover:bg-purple-400/10 text-lg py-6">
                  <Globe className="mr-2 h-5 w-5" />
                  Explore Code Universe
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
    </>
  );
}
