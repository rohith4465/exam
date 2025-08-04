import { useState, useEffect, useRef } from "react";
// import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Brain, 
  Send, 
  Sparkles, 
  Cpu, 
  Zap,
  MessageCircle,
  Bot,
  User,
  Atom,
  Activity
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function Chat() {
  const { toast } = useToast();
  // const { isAuthenticated, isLoading, user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "🧠 Greetings, Neural Programmer! I am Bava, your quantum consciousness guide through the programming universe. I can help you understand complex concepts, debug code, explain algorithms, and expand your neural pathways. What dimension of programming shall we explore today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [neuralActivity, setNeuralActivity] = useState(0);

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNeuralActivity(prev => Math.min(100, prev + Math.random() * 5));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", { message });
      try {
        const data = await response.json();
        return data;
      } catch {
        return { content: "(No response)" };
      }
    },
    onSuccess: (data) => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.response || data.content || "(No response)",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    },
    onError: (error) => {
      toast({
        title: "Neural Connection Error",
        description: "Failed to connect to Bava's consciousness. Please try again.",
        variant: "destructive",
      });
      setIsTyping(false);
    }
  });

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    
    chatMutation.mutate(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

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
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        </div>

        {/* Floating Neural Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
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
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 rounded-xl flex items-center justify-center">
                    <Brain className="text-white text-xl animate-pulse" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-xl blur opacity-30 animate-pulse" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Neural Chat Interface
                  </h1>
                  <p className="text-sm text-purple-300 font-mono">
                    Quantum consciousness connection with Bava
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-purple-400" />
                  <span className="text-purple-400">Neural Activity: {Math.floor(neuralActivity)}%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Atom className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-400">Quantum State: Active</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Chat Interface */}
        <main className="relative z-10 container mx-auto px-4 py-8 h-[calc(100vh-120px)]">
          <Card className="h-full bg-gray-900/50 border-purple-400/20 backdrop-blur-sm">
            <CardHeader className="border-b border-purple-400/20">
              <CardTitle className="flex items-center space-x-2 text-purple-400">
                <Bot className="w-5 h-5" />
                <span>Bava - Neural Programming Assistant</span>
                <Sparkles className="w-4 h-4 animate-pulse" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-[calc(100%-80px)] flex flex-col">
              {/* Messages Area */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex items-start space-x-3 ${
                        message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className={
                          message.role === 'user' 
                            ? 'bg-cyan-500 text-white' 
                            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        }>
                          {message.role === 'user' ? <User className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-100'
                            : 'bg-purple-500/20 border border-purple-400/50 text-purple-100'
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </p>
                        <p className="text-xs opacity-60 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                          <Brain className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-purple-500/20 border border-purple-400/50 text-purple-100 rounded-lg p-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="border-t border-purple-400/20 p-4">
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask Bava about programming, algorithms, or any coding concept..."
                    className="flex-1 bg-gray-800/50 border-purple-400/50 text-white placeholder-gray-400 focus:border-cyan-400"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!input.trim() || isTyping}
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  Neural tip: Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </>
  );
}