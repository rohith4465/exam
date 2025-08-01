import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Bookmark, Code, ArrowRight } from "lucide-react";

export default function RecentActivities() {
  const activities = [
    {
      id: 1,
      type: "lesson_completed",
      title: "Completed \"HTML Forms\" lesson",
      description: "Scored 95% on the quiz",
      time: "2 hours ago",
      icon: CheckCircle,
      bgColor: "bg-green-50 dark:bg-green-900/20",
      iconColor: "bg-green-500",
    },
    {
      id: 2,
      type: "bookmark",
      title: "Bookmarked CSS Grid question",
      description: "From 2023 question paper",
      time: "1 day ago",
      icon: Bookmark,
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
      iconColor: "bg-yellow-500",
    },
    {
      id: 3,
      type: "playground",
      title: "Practiced in Code Playground",
      description: "Created a responsive navbar",
      time: "2 days ago",
      icon: Code,
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "bg-blue-500",
    },
  ];

  return (
    <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-gray-900 dark:text-white">Recent Activities</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className={`flex items-start space-x-4 p-4 rounded-lg ${activity.bgColor}`}>
              <div className={`${activity.iconColor} rounded-full p-2 flex-shrink-0`}>
                <activity.icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white">{activity.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>

        <Button variant="ghost" className="w-full mt-4 text-blue-500 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20">
          View All Activities <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
