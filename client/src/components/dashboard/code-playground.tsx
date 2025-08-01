import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Code, Play, Save } from "lucide-react";

export default function CodePlayground() {
  const [activeTab, setActiveTab] = useState("html");
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html>
<head>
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

document.addEventListener('DOMContentLoaded', function() {
  const h1 = document.querySelector('h1');
  if (h1) {
    h1.addEventListener('click', function() {
      this.style.color = this.style.color === 'blue' ? '#333' : 'blue';
    });
  }
});`);

  const runCode = () => {
    const iframe = document.getElementById('preview-iframe') as HTMLIFrameElement;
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
    <Card className="mb-8 border border-gray-200 dark:border-gray-700 shadow-sm">
      <CardHeader className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Code className="w-5 h-5 text-blue-500" />
            <CardTitle className="text-lg text-gray-900 dark:text-white">Live Code Playground</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button onClick={runCode} size="sm" className="bg-blue-500 hover:bg-blue-600">
              <Play className="w-4 h-4 mr-2" />
              Run Code
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-96">
          {/* Code Editor */}
          <div className="border-r border-gray-200 dark:border-gray-700">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <TabsList className="grid w-full grid-cols-3 rounded-none bg-transparent h-12">
                  <TabsTrigger 
                    value="html" 
                    className="data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600 data-[state=active]:border-b-2 data-[state=active]:border-orange-500 rounded-none"
                  >
                    <i className="fab fa-html5 text-orange-500 mr-2"></i>
                    HTML
                  </TabsTrigger>
                  <TabsTrigger 
                    value="css"
                    className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
                  >
                    <i className="fab fa-css3-alt text-blue-500 mr-2"></i>
                    CSS
                  </TabsTrigger>
                  <TabsTrigger 
                    value="js"
                    className="data-[state=active]:bg-yellow-50 data-[state=active]:text-yellow-600 data-[state=active]:border-b-2 data-[state=active]:border-yellow-500 rounded-none"
                  >
                    <i className="fab fa-js text-yellow-500 mr-2"></i>
                    JS
                  </TabsTrigger>
                </TabsList>
              </div>
              
              <div className="flex-1 bg-gray-50 dark:bg-gray-900">
                <TabsContent value="html" className="h-full m-0 p-4">
                  <Textarea
                    value={htmlCode}
                    onChange={(e) => {
                      setHtmlCode(e.target.value);
                      runCode();
                    }}
                    className="h-full font-mono text-sm resize-none border-0 bg-transparent focus:ring-0 code-editor"
                    placeholder="Write your HTML code here..."
                  />
                </TabsContent>
                
                <TabsContent value="css" className="h-full m-0 p-4">
                  <Textarea
                    value={cssCode}
                    onChange={(e) => {
                      setCssCode(e.target.value);
                      runCode();
                    }}
                    className="h-full font-mono text-sm resize-none border-0 bg-transparent focus:ring-0 code-editor"
                    placeholder="Write your CSS code here..."
                  />
                </TabsContent>
                
                <TabsContent value="js" className="h-full m-0 p-4">
                  <Textarea
                    value={jsCode}
                    onChange={(e) => {
                      setJsCode(e.target.value);
                      runCode();
                    }}
                    className="h-full font-mono text-sm resize-none border-0 bg-transparent focus:ring-0 code-editor"
                    placeholder="Write your JavaScript code here..."
                  />
                </TabsContent>
              </div>
            </Tabs>
          </div>
          
          {/* Preview */}
          <div className="bg-white dark:bg-gray-800 flex flex-col">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Preview</span>
              <div className="flex space-x-1">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
            </div>
            <div className="flex-1 p-0">
              <iframe
                id="preview-iframe"
                className="w-full h-full border-0 bg-white dark:bg-gray-800"
                title="Code Preview"
                sandbox="allow-scripts"
                srcDoc={`
                  <!DOCTYPE html>
                  <html>
                  <head>
                    <style>${cssCode}</style>
                  </head>
                  <body>
                    <h1>Hello, World!</h1>
                    <p>This is my first paragraph.</p>
                    <script>${jsCode}</script>
                  </body>
                  </html>
                `}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
