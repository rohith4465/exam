import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Calendar, TrendingUp } from "lucide-react";

export default function ProgressPage() {
  const { user } = useAuth();

  const { data: progressData, isLoading } = useQuery({
    queryKey: ["/api/user/progress"],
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
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading your progress...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Your Progress</h1>
            <p className="text-gray-600 dark:text-gray-400">Track your learning journey and achievements</p>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <Trophy className="w-8 h-8 text-yellow-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">1,247</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">XP Points</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <Target className="w-8 h-8 text-green-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">68%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 text-blue-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-purple-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">85%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Quiz Average</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Module Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Module Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fab fa-html5 text-orange-500"></i>
                        <span className="font-medium">HTML Basics</span>
                      </div>
                      <Badge variant="default" className="bg-green-100 text-green-800">Completed</Badge>
                    </div>
                    <Progress value={100} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>12/12 lessons</span>
                      <span>100%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fab fa-css3-alt text-blue-500"></i>
                        <span className="font-medium">CSS Styling</span>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">In Progress</Badge>
                    </div>
                    <Progress value={85} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>10/12 lessons</span>
                      <span>85%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fab fa-js text-yellow-500"></i>
                        <span className="font-medium">JavaScript</span>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">In Progress</Badge>
                    </div>
                    <Progress value={45} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>6/14 lessons</span>
                      <span>45%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fas fa-sitemap text-purple-500"></i>
                        <span className="font-medium">DOM Manipulation</span>
                      </div>
                      <Badge variant="outline">Not Started</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>0/10 lessons</span>
                      <span>0%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fab fa-php text-purple-600"></i>
                        <span className="font-medium">PHP Backend</span>
                      </div>
                      <Badge variant="outline">Not Started</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>0/12 lessons</span>
                      <span>0%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <i className="fab fa-node-js text-green-600"></i>
                        <span className="font-medium">Node.js</span>
                      </div>
                      <Badge variant="outline">Not Started</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span>0/16 lessons</span>
                      <span>0%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievement Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <div className="font-medium text-gray-900 dark:text-white">First Module</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Completed HTML Basics</div>
                  </div>

                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="font-medium text-gray-900 dark:text-white">Quiz Master</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Scored 90% on quiz</div>
                  </div>

                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="font-medium text-gray-900 dark:text-white">Week Warrior</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">7 day learning streak</div>
                  </div>

                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="font-medium text-gray-900 dark:text-white">Code Ninja</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Practiced in playground</div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Upcoming Achievements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                        <span className="text-sm">JavaScript Explorer</span>
                      </div>
                      <span className="text-xs text-gray-500">Complete 10 JS lessons</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                        <span className="text-sm">Perfect Score</span>
                      </div>
                      <span className="text-xs text-gray-500">Score 100% on any quiz</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Learning Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="bg-green-500 rounded-full p-2">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Completed "HTML Forms" lesson</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Scored 95% on the quiz</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="bg-blue-500 rounded-full p-2">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Practiced CSS Flexbox in playground</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Built a responsive navigation bar</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">1 day ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="bg-yellow-500 rounded-full p-2">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Started 7-day learning streak</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Keep it up! You're doing great</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">7 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
