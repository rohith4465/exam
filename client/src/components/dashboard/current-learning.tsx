import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, ArrowRight, Trophy } from "lucide-react";

export default function CurrentLearning() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Current Lesson */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-gray-900 dark:text-white">Continue Learning</CardTitle>
            <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
              In Progress
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Video thumbnail placeholder */}
          <div className="relative mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
            <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
              <div className="text-center text-white">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Play className="w-8 h-8" />
                </div>
                <p className="text-sm font-medium">CSS Flexbox Tutorial</p>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-sm">
              3:45 / 8:30
            </div>
          </div>
          
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">CSS Flexbox Layout</h4>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
            Learn how to create flexible and responsive layouts using CSS Flexbox properties.
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">8 min remaining</span>
            </div>
            <Button className="bg-blue-500 hover:bg-blue-600">
              Continue <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Practice Quiz */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-gray-900 dark:text-white">Quick Practice</CardTitle>
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              Ready
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white mb-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold">CSS Properties Quiz</h4>
              <Trophy className="w-6 h-6 text-yellow-300" />
            </div>
            <p className="text-green-100 text-sm mb-4">
              Test your knowledge of CSS properties and selectors
            </p>
            <div className="flex items-center justify-between text-sm">
              <span>10 Questions</span>
              <span>5 min</span>
              <span>High Score: 85%</span>
            </div>
          </div>
          
          <Button className="w-full bg-green-500 hover:bg-green-600">
            Start Quiz <Play className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
