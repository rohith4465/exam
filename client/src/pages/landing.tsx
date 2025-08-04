import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Orbit, Zap, Brain, Globe, Rocket, Shield, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function Landing() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLogin = () => {
    // window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Neural Network Background */}
      <div 
        className="fixed inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255, 127, 0.1) 0%, transparent 50%)`
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
      
      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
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

      {/* Header */}
      <header className="relative z-10 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-4 transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center animate-pulse">
                <Orbit className="text-white text-xl animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                WebWhiz
              </h1>
              <p className="text-sm text-cyan-300 font-mono">Neural Learning Engine</p>
            </div>
          </div>
          <Button 
            onClick={handleLogin} 
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 border-0 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
          >
            <Rocket className="mr-2 h-4 w-4" />
            Enter the Matrix
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className={`max-w-6xl mx-auto transition-all duration-1500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <Badge className="mb-6 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/50 text-cyan-300 px-4 py-2" variant="outline">
            <Sparkles className="mr-2 h-4 w-4" />
            World's First Neural Programming Universe
          </Badge>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
              WEBWHIZ
            </span>
            <br />
            <span className="text-3xl md:text-5xl text-gray-300 font-light">
              Neural Learning Engine
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Experience programming like never before. Our AI-powered 3D universe adapts to your brain patterns, 
            creates personalized learning paths, and makes you a coding genius through immersive neural training.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={handleLogin} 
              size="lg" 
              className="text-xl px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 border-0 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 transform hover:scale-105 transition-all duration-300"
            >
              <Brain className="mr-3 h-6 w-6" />
              Start Neural Training
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-xl px-12 py-6 border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-300 transition-all duration-300"
            >
              <Globe className="mr-3 h-6 w-6" />
              Explore Universe
            </Button>
          </div>
        </div>
      </section>

      {/* Revolutionary Features */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className={`text-center mb-16 transition-all duration-1500 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Revolutionary Features
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience programming education like never before with features that don't exist anywhere else in the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Brain className="w-16 h-16 text-cyan-400" />,
              title: "Neural Code Analysis",
              description: "AI analyzes your coding patterns and adapts teaching methods to match your brain's learning style in real-time",
              gradient: "from-cyan-500/20 to-blue-500/20",
              border: "border-cyan-400/30"
            },
            {
              icon: <Orbit className="w-16 h-16 text-purple-400" />,
              title: "3D Code Universe",
              description: "Navigate through immersive 3D environments where each concept is a interactive world you can explore and manipulate",
              gradient: "from-purple-500/20 to-pink-500/20",
              border: "border-purple-400/30"
            },
            {
              icon: <Zap className="w-16 h-16 text-yellow-400" />,
              title: "Quantum Debugging",
              description: "Revolutionary debugging system that shows code execution in multiple dimensions simultaneously",
              gradient: "from-yellow-500/20 to-orange-500/20",
              border: "border-yellow-400/30"
            },
            {
              icon: <Shield className="w-16 h-16 text-green-400" />,
              title: "Mind-Meld Mentorship",
              description: "AI mentor that understands your emotional state and adjusts difficulty to prevent frustration and maximize learning",
              gradient: "from-green-500/20 to-emerald-500/20",
              border: "border-green-400/30"
            },
            {
              icon: <Cpu className="w-16 h-16 text-red-400" />,
              title: "Neural Network Playground",
              description: "Build and visualize algorithms as living neural networks that you can touch, modify, and watch evolve",
              gradient: "from-red-500/20 to-rose-500/20",
              border: "border-red-400/30"
            },
            {
              icon: <Sparkles className="w-16 h-16 text-indigo-400" />,
              title: "Dream Code Generator",
              description: "Describe your project in natural language and watch as the AI generates working code while explaining every step",
              gradient: "from-indigo-500/20 to-violet-500/20",
              border: "border-indigo-400/30"
            }
          ].map((feature, index) => (
            <Card 
              key={index}
              className={`relative bg-black/50 backdrop-blur-sm border-2 ${feature.border} hover:border-opacity-60 transition-all duration-500 hover:transform hover:scale-105 group`}
              style={{
                background: `linear-gradient(135deg, ${feature.gradient.split(' ')[1]} 0%, transparent 100%)`
              }}
            >
              <CardHeader className="text-center p-8">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-lg leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
            </Card>
          ))}
        </div>
      </section>

      {/* Mind-Blowing CTA */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="relative">
          <Card className="relative bg-gradient-to-r from-cyan-900/50 via-purple-900/50 to-pink-900/50 backdrop-blur-sm border-2 border-cyan-400/30 overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-ping"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${2 + Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
            
            <CardContent className="relative z-10 text-center py-16 px-8">
              <h3 className="text-5xl font-black mb-6">
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Ready to Transcend Reality?
                </span>
              </h3>
              <p className="text-2xl mb-8 text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Join the elite programmers who are already living in the future. 
                Your neural pathways will never be the same.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  onClick={handleLogin} 
                  size="lg" 
                  className="text-xl px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 border-0 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 transform hover:scale-110 transition-all duration-500"
                >
                  <Brain className="mr-3 h-6 w-6" />
                  Enter Neural Matrix
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-xl px-12 py-6 border-2 border-purple-400/50 text-purple-400 hover:bg-purple-400/10 hover:border-purple-300 transition-all duration-300"
                >
                  <Orbit className="mr-3 h-6 w-6" />
                  Explore Demo Universe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Future Footer */}
      <footer className="relative z-10 container mx-auto px-4 py-12 text-center">
        <div className="border-t border-cyan-400/20 pt-8">
          <p className="text-gray-400 text-lg">
            &copy; 2025 WebWhiz Neural Learning Engine. 
            <span className="text-cyan-400"> Redefining the future of programming education.</span>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with quantum algorithms and powered by artificial consciousness.
          </p>
        </div>
      </footer>
    </div>
  );
}
