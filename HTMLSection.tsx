import React from 'react';
import CodeBlock from './CodeBlock';
import { FileCode, Link2, Image, Heading1 } from 'lucide-react';

const HTMLSection = () => {
  return (
    <section id="html" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <FileCode size={28} className="text-orange-500" />
          <h2 className="text-3xl font-bold text-gray-800">HTML Basics</h2>
        </div>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl">
          HTML (HyperText Markup Language) is the standard markup language for creating web pages. 
          It describes the structure of a web page using elements that tell the browser how to display content.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Heading1 size={20} className="text-orange-500" />
              Document Structure
            </h3>
            <p className="text-gray-600 mb-4">
              Every HTML document has a basic structure that includes the DOCTYPE declaration, 
              html, head, and body elements.
            </p>
            <CodeBlock 
              language="html" 
              code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Web Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is my first web page.</p>
</body>
</html>`}
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Image size={20} className="text-orange-500" />
              Images and Links
            </h3>
            <p className="text-gray-600 mb-4">
              HTML allows you to add images and create hyperlinks to connect to other pages.
            </p>
            <CodeBlock 
              language="html" 
              code={`<!-- Adding an image -->
<img src="https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg" 
     alt="Mountain landscape" 
     width="300">

<!-- Creating a link -->
<a href="https://www.example.com">
  Visit Example Website
</a>`}
            />
          </div>
        </div>

        <div className="bg-orange-50 p-6 rounded-lg shadow-sm border border-orange-100 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Common HTML Elements</h3>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;h1&gt; - &lt;h6&gt;</span>: Headings
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;p&gt;</span>: Paragraph
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;div&gt;</span>: Division/container
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;span&gt;</span>: Inline container
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;</span>: Lists
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;img&gt;</span>: Image
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;a&gt;</span>: Link
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500 font-mono">&lt;form&gt;, &lt;input&gt;</span>: Forms
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">HTML Best Practices</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Use semantic HTML elements (<code className="bg-white px-1 rounded">&lt;header&gt;</code>, <code className="bg-white px-1 rounded">&lt;footer&gt;</code>, <code className="bg-white px-1 rounded">&lt;nav&gt;</code>, etc.)</li>
            <li>Always include alt text for images for accessibility</li>
            <li>Maintain proper indentation for readability</li>
            <li>Use lowercase for HTML element names and attributes</li>
            <li>Close all tags properly</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HTMLSection;