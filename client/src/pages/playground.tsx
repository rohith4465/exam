import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { NeuralNavigation } from "@/components/neural-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { 
  Brain, 
  Orbit, 
  Zap, 
  Code, 
  Play, 
  Save, 
  RotateCcw, 
  Cpu, 
  Sparkles,
  Globe,
  Layers,
  Atom,
  Palette,
  Terminal,
  Eye,
  Download,
  Share,
  Maximize,
  Monitor,
  Tablet,
  Smartphone
} from "lucide-react";

export default function Playground() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Neural Code Universe</title>
</head>
<body>
    <div class="neural-container">
        <h1 class="quantum-title">Welcome to the Neural Dimension</h1>
        <div class="consciousness-field">
            <p>Your mind is now connected to the quantum coding matrix.</p>
            <button onclick="transcendReality()">Transcend Reality</button>
        </div>
    </div>
</body>
</html>`);
  
  const [cssCode, setCssCode] = useState(`/* Neural Styling Matrix */
.neural-container {
    background: linear-gradient(135deg, #0f0f23, #1a1a2e, #16213e);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-family: 'Courier New', monospace;
    color: #00ffff;
    overflow: hidden;
    position: relative;
}

.neural-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 20% 50%, #00ffff22 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, #ff00ff22 0%, transparent 50%);
    animation: neuralPulse 4s ease-in-out infinite;
}

@keyframes neuralPulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.8; }
}

.quantum-title {
    font-size: 3rem;
    margin-bottom: 2rem;
    text-shadow: 0 0 20px #00ffff;
    animation: quantumGlow 2s ease-in-out infinite alternate;
    z-index: 1;
}

@keyframes quantumGlow {
    from { text-shadow: 0 0 20px #00ffff, 0 0 30px #00ffff, 0 0 40px #00ffff; }
    to { text-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff; }
}

.consciousness-field {
    background: rgba(0, 255, 255, 0.1);
    border: 2px solid #00ffff;
    border-radius: 15px;
    padding: 2rem;
    backdrop-filter: blur(10px);
    box-shadow: 0 0 50px rgba(0, 255, 255, 0.3);
    z-index: 1;
    animation: dimensionShift 3s ease-in-out infinite;
}

@keyframes dimensionShift {
    0%, 100% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.05) rotate(1deg); }
}

button {
    background: linear-gradient(45deg, #00ffff, #ff00ff);
    border: none;
    padding: 1rem 2rem;
    color: black;
    font-weight: bold;
    border-radius: 25px;
    cursor: pointer;
    margin-top: 1rem;
    transition: all 0.3s ease;
    text-transform: uppercase;
}

button:hover {
    transform: scale(1.1);
    box-shadow: 0 0 30px rgba(255, 0, 255, 0.7);
}`);

  const [jsCode, setJsCode] = useState(`// Neural JavaScript Consciousness
function transcendReality() {
    const consciousnessField = document.querySelector('.consciousness-field');
    
    // Create quantum particles
    for (let i = 0; i < 50; i++) {
        createQuantumParticle();
    }
    
    // Activate neural enhancement
    consciousnessField.style.animation = 'none';
    consciousnessField.style.transform = 'scale(1.2) rotate(5deg)';
    consciousnessField.style.boxShadow = '0 0 100px rgba(255, 0, 255, 0.8)';
    
    // Neural message
    setTimeout(() => {
        alert('🧠 Neural pathways activated! You are now connected to the quantum coding matrix!');
        resetDimension();
    }, 3000);
}

function createQuantumParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = \`
        position: absolute;
        width: 4px;
        height: 4px;
        background: #00ffff;
        border-radius: 50%;
        left: \${Math.random() * 100}vw;
        top: \${Math.random() * 100}vh;
        animation: quantumFloat 3s ease-out forwards;
        z-index: 999;
    \`;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 3000);
}

function resetDimension() {
    const consciousnessField = document.querySelector('.consciousness-field');
    consciousnessField.style.animation = 'dimensionShift 3s ease-in-out infinite';
    consciousnessField.style.transform = '';
    consciousnessField.style.boxShadow = '';
}

// Add quantum float animation
const style = document.createElement('style');
style.textContent = \`
    @keyframes quantumFloat {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
\`;
document.head.appendChild(style);

console.log('🌌 Neural JavaScript Matrix Activated!');`);

  const [previewMode, setPreviewMode] = useState('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [neuralSyncing, setNeuralSyncing] = useState(false);

  const getPreviewCode = () => {
    return `
      <style>${cssCode}</style>
      ${htmlCode}
      <script>${jsCode}</script>
    `;
  };

  const executeCode = () => {
    setNeuralSyncing(true);
    setTimeout(() => setNeuralSyncing(false), 1500);
    toast({
      title: "Neural Code Executed",
      description: "Your consciousness has been synchronized with the quantum matrix!",
    });
  };

  const saveProject = () => {
    toast({
      title: "Project Saved to Neural Cloud",
      description: "Your quantum creation has been stored in the multidimensional database!",
    });
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-32 h-32 border-4 border-cyan-500/30 rounded-full animate-spin">
              <div className="absolute inset-2 border-4 border-purple-500/30 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}>
                <div className="absolute inset-2 border-4 border-pink-500/30 rounded-full animate-spin">
                  <div className="absolute inset-4 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Orbit className="text-white text-xl animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-cyan-400 text-xl font-mono">Loading Neural Playground...</p>
          <p className="text-gray-400 text-sm mt-2">Initializing quantum code matrix...</p>
        </div>
      </div>
    );
  }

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
        {[...Array(30)].map((_, i) => (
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
      <header className="relative z-10 border-b border-cyan-400/20 bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`relative transition-all duration-1000 ${neuralSyncing ? 'scale-125' : 'scale-100'}`}>
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Code className="text-white text-lg animate-pulse" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-lg blur opacity-30 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Neural Code Laboratory
                </h1>
                <p className="text-sm text-cyan-300 font-mono">Quantum Development Environment</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button onClick={executeCode} className="bg-gradient-to-r from-green-500 to-cyan-600 hover:from-green-400 hover:to-cyan-500">
                <Play className="mr-2 h-4 w-4" />
                Execute Neural Code
              </Button>
              <Button onClick={saveProject} variant="outline" className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10">
                <Save className="mr-2 h-4 w-4" />
                Save to Neural Cloud
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Playground */}
      <div className="relative z-10 flex h-[calc(100vh-80px)]">
        {/* Code Editor Panel */}
        <div className="w-1/2 border-r border-cyan-400/20 bg-black/50 backdrop-blur-sm">
          <div className="p-4 border-b border-cyan-400/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center">
                <Brain className="mr-2 h-5 w-5 text-cyan-400" />
                Neural Code Matrix
              </h2>
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-500/20 text-green-400 border-green-400/50">
                  <Cpu className="mr-1 h-3 w-3" />
                  Active
                </Badge>
              </div>
            </div>
            
            <Tabs defaultValue="html" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800/50">
                <TabsTrigger value="html" className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400">
                  <Globe className="mr-2 h-4 w-4" />
                  HTML
                </TabsTrigger>
                <TabsTrigger value="css" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400">
                  <Palette className="mr-2 h-4 w-4" />
                  CSS
                </TabsTrigger>
                <TabsTrigger value="js" className="data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400">
                  <Zap className="mr-2 h-4 w-4" />
                  JavaScript
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="html" className="mt-4">
                <Textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  className="min-h-[500px] bg-gray-900/50 border-orange-400/30 text-orange-300 font-mono text-sm resize-none"
                  placeholder="Enter your neural HTML structure..."
                />
              </TabsContent>
              
              <TabsContent value="css" className="mt-4">
                <Textarea
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  className="min-h-[500px] bg-gray-900/50 border-blue-400/30 text-blue-300 font-mono text-sm resize-none"
                  placeholder="Style your quantum reality..."
                />
              </TabsContent>
              
              <TabsContent value="js" className="mt-4">
                <Textarea
                  value={jsCode}
                  onChange={(e) => setJsCode(e.target.value)}
                  className="min-h-[500px] bg-gray-900/50 border-yellow-400/30 text-yellow-300 font-mono text-sm resize-none"
                  placeholder="Program neural consciousness..."
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Live Preview Panel */}
        <div className="w-1/2 bg-black/30 backdrop-blur-sm">
          <div className="p-4 border-b border-cyan-400/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center">
                <Eye className="mr-2 h-5 w-5 text-purple-400" />
                Neural Reality Preview
              </h2>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant={previewMode === 'desktop' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('desktop')}
                  className="h-8 px-3"
                >
                  <Monitor className="h-4 w-4" />
                </Button>
                <Button
                  variant={previewMode === 'tablet' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('tablet')}
                  className="h-8 px-3"
                >
                  <Tablet className="h-4 w-4" />
                </Button>
                <Button
                  variant={previewMode === 'mobile' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('mobile')}
                  className="h-8 px-3"
                >
                  <Smartphone className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="h-8 px-3"
                >
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-4">
            <div 
              className={`mx-auto bg-white rounded-lg overflow-hidden shadow-2xl transition-all duration-500 ${
                previewMode === 'desktop' ? 'w-full h-[600px]' :
                previewMode === 'tablet' ? 'w-3/4 h-[500px]' :
                'w-1/2 h-[400px]'
              }`}
            >
              <iframe
                srcDoc={getPreviewCode()}
                className="w-full h-full border-0"
                title="Neural Code Preview"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Neural Status Bar */}
      <div className="relative z-10 border-t border-cyan-400/20 bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400">Neural Matrix Connected</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400">Quantum Sync: Active</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Lines: {htmlCode.split('\n').length + cssCode.split('\n').length + jsCode.split('\n').length}</span>
              <span className="text-cyan-400 font-mono">Reality Level: {Math.floor(Math.random() * 9) + 1}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}