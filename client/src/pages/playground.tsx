import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Save, Play, Share, Download } from "lucide-react";

export default function Playground() {
  const { user } = useAuth();
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first paragraph.</p>
</body>
</html>`);

  const [cssCode, setCssCode] = useState(`/* Add your CSS styles here */
body {
    font-family: Arial, sans-serif;
    margin: 40px;
    background-color: #f5f5f5;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    color: #666;
    line-height: 1.6;
}`);

  const [jsCode, setJsCode] = useState(`// Add your JavaScript code here
console.log("Hello from JavaScript!");

// Example: Add interactivity
document.addEventListener('DOMContentLoaded', function() {
    const h1 = document.querySelector('h1');
    if (h1) {
        h1.addEventListener('click', function() {
            this.style.color = this.style.color === 'blue' ? '#333' : 'blue';
        });
    }
});`);

  const [activeTab, setActiveTab] = useState("html");
  const [saveTitle, setSaveTitle] = useState("");

  const runCode = () => {
    const iframe = document.getElementById('preview') as HTMLIFrameElement;
    if (iframe) {
      const fullCode = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>${cssCode}</style>
        </head>
        <body>
          ${htmlCode.replace(/<head>[\s\S]*?<\/head>/i, '').replace(/<html[^>]*>|<\/html>|<!DOCTYPE[^>]*>/gi, '').replace(/<body[^>]*>|<\/body>/gi, '')}
          <script>${jsCode}</script>
        </body>
        </html>
      `;
      iframe.srcdoc = fullCode;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 ml-64 p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Code Playground</h1>
                <p className="text-gray-600 dark:text-gray-400">Write, test, and debug your code in real-time</p>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Enter save title..."
                  value={saveTitle}
                  onChange={(e) => setSaveTitle(e.target.value)}
                  className="w-48"
                />
                <Button variant="outline" size="sm">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button onClick={runCode} size="sm">
                  <Play className="w-4 h-4 mr-2" />
                  Run Code
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
            {/* Code Editor */}
            <Card className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Code Editor</CardTitle>
                  <Badge variant="outline">Live Preview</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="html" className="flex items-center">
                      <i className="fab fa-html5 text-orange-500 mr-2"></i>
                      HTML
                    </TabsTrigger>
                    <TabsTrigger value="css" className="flex items-center">
                      <i className="fab fa-css3-alt text-blue-500 mr-2"></i>
                      CSS
                    </TabsTrigger>
                    <TabsTrigger value="js" className="flex items-center">
                      <i className="fab fa-js text-yellow-500 mr-2"></i>
                      JS
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="html" className="flex-1 mt-4">
                    <Textarea
                      value={htmlCode}
                      onChange={(e) => {
                        setHtmlCode(e.target.value);
                        runCode();
                      }}
                      className="h-full font-mono text-sm resize-none"
                      placeholder="Write your HTML code here..."
                    />
                  </TabsContent>
                  
                  <TabsContent value="css" className="flex-1 mt-4">
                    <Textarea
                      value={cssCode}
                      onChange={(e) => {
                        setCssCode(e.target.value);
                        runCode();
                      }}
                      className="h-full font-mono text-sm resize-none"
                      placeholder="Write your CSS code here..."
                    />
                  </TabsContent>
                  
                  <TabsContent value="js" className="flex-1 mt-4">
                    <Textarea
                      value={jsCode}
                      onChange={(e) => {
                        setJsCode(e.target.value);
                        runCode();
                      }}
                      className="h-full font-mono text-sm resize-none"
                      placeholder="Write your JavaScript code here..."
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Live Preview</CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <iframe
                  id="preview"
                  className="w-full h-full border-0 bg-white dark:bg-gray-800"
                  title="Code Preview"
                  sandbox="allow-scripts"
                />
              </CardContent>
            </Card>
          </div>

          {/* Saved Projects */}
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Your Saved Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Mock saved projects */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Responsive Navbar</h4>
                      <Badge variant="outline">Public</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      A responsive navigation bar with hamburger menu
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">2 days ago</span>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Play className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">CSS Grid Layout</h4>
                      <Badge variant="outline">Private</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Practice project for CSS Grid properties
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">1 week ago</span>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Play className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Form Validation</h4>
                      <Badge variant="outline">Public</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      JavaScript form validation with custom messages
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">2 weeks ago</span>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Play className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
