import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Edit3, 
  Save, 
  Trophy, 
  Brain, 
  Zap, 
  Target,
  Activity,
  Calendar,
  Mail,
  Shield,
  Cpu,
  Sparkles,
  Award,
  Star,
  Atom,
  Clock
} from "lucide-react";

interface UserProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  bio?: string;
  learningGoals?: string;
  skillLevel?: string;
  favoriteLanguages?: string[];
  createdAt: string;
}

interface UserStats {
  totalLessonsCompleted: number;
  totalTimeSpent: number;
  currentStreak: number;
  longestStreak: number;
  skillPoints: number;
  rank: string;
  achievements: string[];
  progressByModule: Record<string, number>;
}

export default function Profile() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [neuralActivity, setNeuralActivity] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    bio: '',
    learningGoals: '',
    skillLevel: 'beginner',
    favoriteLanguages: [] as string[]
  });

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
    const interval = setInterval(() => {
      setNeuralActivity(prev => (prev + Math.random() * 3) % 100);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['/api/profile'],
    enabled: isAuthenticated,
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/user/stats'],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        firstName: profile.firstName || '',
        lastName: profile.lastName || '',
        bio: profile.bio || '',
        learningGoals: profile.learningGoals || '',
        skillLevel: profile.skillLevel || 'beginner',
        favoriteLanguages: profile.favoriteLanguages || []
      });
    }
  }, [profile]);

  const updateProfileMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest('/api/profile', {
        method: 'PUT',
        body: data
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/profile'] });
      setIsEditing(false);
      toast({
        title: "Neural Profile Updated",
        description: "Your consciousness matrix has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update neural profile. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSave = () => {
    updateProfileMutation.mutate(formData);
  };

  const achievements = [
    { name: "First Neural Connection", description: "Completed first lesson", icon: Brain, color: "text-cyan-400" },
    { name: "Code Warrior", description: "Solved 10 programming challenges", icon: Zap, color: "text-yellow-400" },
    { name: "Quantum Learner", description: "Maintained 7-day streak", icon: Target, color: "text-purple-400" },
    { name: "Neural Master", description: "Completed 5 modules", icon: Award, color: "text-green-400" },
    { name: "Matrix Explorer", description: "Used all platform features", icon: Star, color: "text-blue-400" }
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <NeuralNavigation />
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        {/* Neural Background */}
        <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-cyan-900/10" />
        <div className="fixed inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        </div>

        {/* Floating Neural Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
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

        {/* Neural Header */}
        <header className="relative z-10 border-b border-cyan-400/20 bg-black/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <User className="text-white text-xl" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl blur opacity-30 animate-pulse" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                    Neural Profile Matrix
                  </h1>
                  <p className="text-sm text-cyan-300 font-mono">
                    Consciousness configuration & achievements
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">Neural Activity: {Math.floor(neuralActivity)}%</span>
                </div>
                <Button 
                  onClick={() => setIsEditing(!isEditing)}
                  variant="outline" 
                  className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
                >
                  {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
                  {isEditing ? 'Save Profile' : 'Edit Profile'}
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Profile Content */}
        <main className="relative z-10 container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-900/50 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <div className="relative mx-auto mb-4">
                    <Avatar className="w-24 h-24 mx-auto">
                      <AvatarImage src={profile?.profileImageUrl} />
                      <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-2xl">
                        {profile?.firstName?.[0] || profile?.email?.[0] || 'N'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full blur opacity-30 animate-pulse" />
                  </div>
                  
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="firstName" className="text-cyan-400">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                          className="bg-gray-800/50 border-cyan-400/50 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-cyan-400">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                          className="bg-gray-800/50 border-cyan-400/50 text-white"
                        />
                      </div>
                      <Button 
                        onClick={handleSave}
                        className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500"
                        disabled={updateProfileMutation.isPending}
                      >
                        Save Changes
                      </Button>
                    </div>
                  ) : (
                    <>
                      <CardTitle className="text-xl text-white">
                        {profile?.firstName || profile?.lastName 
                          ? `${profile?.firstName || ''} ${profile?.lastName || ''}`.trim()
                          : 'Neural Programmer'
                        }
                      </CardTitle>
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
                        <Mail className="w-4 h-4" />
                        <span>{profile?.email}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {new Date(profile?.createdAt).toLocaleDateString()}</span>
                      </div>
                    </>
                  )}
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-400/50">
                        <Shield className="w-3 h-3 mr-1" />
                        Skill Level: {formData.skillLevel}
                      </Badge>
                    </div>
                    
                    {stats && (
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg p-3 border border-cyan-400/30">
                          <div className="text-2xl font-bold text-cyan-400">{stats.skillPoints}</div>
                          <div className="text-xs text-gray-400">Neural Points</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-3 border border-purple-400/30">
                          <div className="text-2xl font-bold text-purple-400">{stats.currentStreak}</div>
                          <div className="text-xs text-gray-400">Day Streak</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg p-3 border border-green-400/30">
                          <div className="text-2xl font-bold text-green-400">{stats.totalLessonsCompleted}</div>
                          <div className="text-xs text-gray-400">Lessons</div>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg p-3 border border-yellow-400/30">
                          <div className="text-2xl font-bold text-yellow-400">{Math.floor(stats.totalTimeSpent / 60)}h</div>
                          <div className="text-xs text-gray-400">Study Time</div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stats and Achievements */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Neural Progress */}
              <Card className="bg-gray-900/50 border-purple-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-purple-400">
                    <Brain className="w-5 h-5" />
                    <span>Neural Network Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {stats?.progressByModule && Object.entries(stats.progressByModule).map(([module, progress]) => (
                      <div key={module} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-300">{module}</span>
                          <span className="text-cyan-400">{progress}%</span>
                        </div>
                        <Progress 
                          value={progress} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="bg-gray-900/50 border-yellow-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-yellow-400">
                    <Trophy className="w-5 h-5" />
                    <span>Neural Achievements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => {
                      const IconComponent = achievement.icon;
                      const isUnlocked = stats?.achievements?.includes(achievement.name) || index < 3;
                      
                      return (
                        <div 
                          key={achievement.name}
                          className={`flex items-center space-x-3 p-3 rounded-lg border transition-all ${
                            isUnlocked 
                              ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400/50' 
                              : 'bg-gray-800/30 border-gray-600/30 opacity-50'
                          }`}
                        >
                          <IconComponent className={`w-8 h-8 ${isUnlocked ? achievement.color : 'text-gray-500'}`} />
                          <div>
                            <div className={`font-semibold ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                              {achievement.name}
                            </div>
                            <div className={`text-xs ${isUnlocked ? 'text-gray-300' : 'text-gray-600'}`}>
                              {achievement.description}
                            </div>
                          </div>
                          {isUnlocked && (
                            <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/30">
                  <CardContent className="p-4 text-center">
                    <Cpu className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-cyan-400">{stats?.rank || 'Initiate'}</div>
                    <div className="text-sm text-gray-300">Neural Rank</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400/30">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-400">{stats?.longestStreak || 0}</div>
                    <div className="text-sm text-gray-300">Longest Streak</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30">
                  <CardContent className="p-4 text-center">
                    <Atom className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-400">42</div>
                    <div className="text-sm text-gray-300">Neural IQ</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}