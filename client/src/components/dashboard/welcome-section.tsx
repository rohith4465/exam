import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";

export default function WelcomeSection() {
  const { user } = useAuth();

  return (
    <div className="mb-8">
      <Card className="gradient-bg text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-2">
            Welcome back, {user?.firstName || "Student"}! 🚀
          </h2>
          <p className="text-blue-100 mb-4">Ready to continue your IWP journey? You're doing great!</p>
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <div className="text-sm opacity-90">Current Module</div>
              <div className="font-semibold">CSS Styling</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <div className="text-sm opacity-90">Streak</div>
              <div className="font-semibold">7 days 🔥</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <div className="text-sm opacity-90">XP Points</div>
              <div className="font-semibold">1,247 ⭐</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
