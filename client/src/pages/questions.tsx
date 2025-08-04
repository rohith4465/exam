import { useEffect, useState } from "react";
// import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  FileText, 
  Calendar, 
  Clock, 
  Target, 
  BookOpen, 
  Award,
  Sparkles,
  Download,
  Eye,
  CheckCircle2,
  Archive,
  Timer
} from "lucide-react";
import { Link } from "wouter";

interface QuestionPaper {
  id: string;
  title: string;
  examType: string;
  year: number;
  month: string;
  duration: number;
  totalMarks: number;
  questionsCount: number;
  isSolved: boolean;
}

const examTypeColors: Record<string, string> = {
  "midterm": "bg-blue-500/20 text-blue-400 border-blue-400/50",
  "final": "bg-purple-500/20 text-purple-400 border-purple-400/50",
  "supplementary": "bg-orange-500/20 text-orange-400 border-orange-400/50"
};

export default function Questions() {
  const { toast } = useToast();
  // const { isAuthenticated, isLoading } = useAuth();

  const { data: questionPapers, isLoading: papersLoading } = useQuery({
    queryKey: ['/api/question-papers'],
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
  //         <p className="mt-6 text-cyan-400 text-xl font-mono">Loading Neural Archives...</p>
  //         <p className="text-gray-400 text-sm mt-2">Accessing quantum examination database...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!isAuthenticated) {
  //   return null;
  // }

  const groupedPapers = (questionPapers as QuestionPaper[] || []).reduce((acc: Record<string, QuestionPaper[]>, paper: QuestionPaper) => {
    if (!acc[paper.examType]) {
      acc[paper.examType] = [];
    }
    acc[paper.examType].push(paper);
    return acc;
  }, {});

  return (
    <>
      <NeuralNavigation />
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Neural Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-cyan-900/10" />
      <div className="fixed inset-0 opacity-5">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${1 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <FileText className="text-white text-2xl animate-pulse" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-xl blur opacity-30 animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Neural Question Archives
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Access the quantum repository of past examination papers. Each question contains neural patterns of consciousness testing across multiple dimensional realities.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-black/40 border border-blue-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Archive className="text-blue-400 text-lg" />
                </div>
                <div>
                  <p className="text-blue-400 text-sm font-medium">Total Papers</p>
                  <p className="text-white text-xl font-bold">{(questionPapers as QuestionPaper[] || []).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-green-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="text-green-400 text-lg" />
                </div>
                <div>
                  <p className="text-green-400 text-sm font-medium">Solved</p>
                  <p className="text-white text-xl font-bold">
                    {(questionPapers as QuestionPaper[] || []).filter((p: QuestionPaper) => p.isSolved).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-purple-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Target className="text-purple-400 text-lg" />
                </div>
                <div>
                  <p className="text-purple-400 text-sm font-medium">Total Questions</p>
                  <p className="text-white text-xl font-bold">
                    {(questionPapers as QuestionPaper[] || []).reduce((sum: number, p: QuestionPaper) => sum + p.questionsCount, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border border-yellow-400/20 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Award className="text-yellow-400 text-lg" />
                </div>
                <div>
                  <p className="text-yellow-400 text-sm font-medium">Total Marks</p>
                  <p className="text-white text-xl font-bold">
                    {(questionPapers as QuestionPaper[] || []).reduce((sum: number, p: QuestionPaper) => sum + p.totalMarks, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Question Papers */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50 border border-gray-700/50">
            <TabsTrigger value="all" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400">
              All Papers
            </TabsTrigger>
            <TabsTrigger value="midterm" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400">
              Midterm
            </TabsTrigger>
            <TabsTrigger value="final" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400">
              Final
            </TabsTrigger>
            <TabsTrigger value="supplementary" className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400">
              Supplementary
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {papersLoading ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-6 animate-pulse">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 bg-gray-700 rounded w-1/3"></div>
                      <div className="h-6 bg-gray-700 rounded w-20"></div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="h-4 bg-gray-700 rounded"></div>
                      <div className="h-4 bg-gray-700 rounded w-2/3"></div>
                    </div>
                    <div className="h-10 bg-gray-700 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(questionPapers as QuestionPaper[] || []).map((paper: QuestionPaper) => (
                  <Card key={paper.id} className="bg-black/40 border border-gray-600/30 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className={examTypeColors[paper.examType] || "bg-gray-500/20 text-gray-400"}>
                          {paper.examType}
                        </Badge>
                        {paper.isSolved && (
                          <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Solved
                          </Badge>
                        )}
                      </div>
                      
                      <CardTitle className="text-white text-lg group-hover:text-cyan-400 transition-colors">
                        {paper.title}
                      </CardTitle>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mt-3">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{paper.month} {paper.year}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Timer className="w-4 h-4" />
                          <span>{paper.duration} min</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4" />
                          <span>{paper.questionsCount} questions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4" />
                          <span>{paper.totalMarks} marks</span>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <div className="flex space-x-2">
                        <Link href={`/questions/${paper.id}`} className="flex-1">
                          <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition-opacity">
                            <Eye className="mr-2 h-4 w-4" />
                            View Questions
                          </Button>
                        </Link>
                        
                        <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {Object.entries(groupedPapers).map(([examType, papers]) => (
            <TabsContent key={examType} value={examType} className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(papers as QuestionPaper[]).map((paper: QuestionPaper) => (
                  <Card key={paper.id} className="bg-black/40 border border-gray-600/30 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className={examTypeColors[paper.examType] || "bg-gray-500/20 text-gray-400"}>
                          {paper.examType}
                        </Badge>
                        {paper.isSolved && (
                          <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Solved
                          </Badge>
                        )}
                      </div>
                      
                      <CardTitle className="text-white text-lg group-hover:text-cyan-400 transition-colors">
                        {paper.title}
                      </CardTitle>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mt-3">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{paper.month} {paper.year}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Timer className="w-4 h-4" />
                          <span>{paper.duration} min</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4" />
                          <span>{paper.questionsCount} questions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4" />
                          <span>{paper.totalMarks} marks</span>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <div className="flex space-x-2">
                        <Link href={`/questions/${paper.id}`} className="flex-1">
                          <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition-opacity">
                            <Eye className="mr-2 h-4 w-4" />
                            View Questions
                          </Button>
                        </Link>
                        
                        <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Neural Status */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-800/30 border border-purple-400/20 rounded-full px-6 py-3 backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
              <span className="text-purple-400 text-sm">Neural Archives Connected</span>
            </div>
            <div className="w-px h-4 bg-gray-600" />
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm">Quantum Database: Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}