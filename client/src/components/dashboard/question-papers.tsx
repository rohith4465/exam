import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export default function QuestionPapers() {
  const questionPapers = [
    {
      id: 1,
      title: "Jan 2024 Paper",
      examType: "IWP Mid-term Exam",
      questions: 25,
      duration: "2 hours",
      userScore: "18/25",
      percentage: 72,
      status: "solved",
    },
    {
      id: 2,
      title: "Nov 2023 Paper",
      examType: "IWP Final Exam",
      questions: 30,
      duration: "3 hours",
      attempts: 2,
      status: "practice",
    },
    {
      id: 3,
      title: "May 2023 Paper",
      examType: "IWP Supplementary",
      questions: 20,
      duration: "2 hours",
      difficulty: "Medium",
      status: "new",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "solved":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Solved</Badge>;
      case "practice":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Practice</Badge>;
      case "new":
        return <Badge variant="outline">New</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getActionButton = (paper: any) => {
    switch (paper.status) {
      case "solved":
        return (
          <Button variant="outline" className="w-full">
            Review Answers
          </Button>
        );
      case "practice":
        return (
          <Button className="w-full bg-blue-500 hover:bg-blue-600">
            Start Practice
          </Button>
        );
      case "new":
        return (
          <Button variant="outline" className="w-full">
            View Questions
          </Button>
        );
      default:
        return (
          <Button variant="outline" className="w-full">
            View Paper
          </Button>
        );
    }
  };

  return (
    <div className="mt-8">
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-gray-900 dark:text-white">Previous Year Questions</CardTitle>
            <Button variant="ghost" className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {questionPapers.map((paper) => (
              <div key={paper.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{paper.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{paper.examType}</p>
                  </div>
                  {getStatusBadge(paper.status)}
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Questions:</span>
                    <span className="text-gray-900 dark:text-white font-medium">{paper.questions}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                    <span className="text-gray-900 dark:text-white font-medium">{paper.duration}</span>
                  </div>
                  {paper.userScore && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Your Score:</span>
                      <span className="text-green-600 font-semibold">{paper.userScore} ({paper.percentage}%)</span>
                    </div>
                  )}
                  {paper.attempts !== undefined && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Attempts:</span>
                      <span className="text-gray-900 dark:text-white font-medium">{paper.attempts}</span>
                    </div>
                  )}
                  {paper.difficulty && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Difficulty:</span>
                      <span className="text-gray-900 dark:text-white font-medium">{paper.difficulty}</span>
                    </div>
                  )}
                </div>
                
                {getActionButton(paper)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
