import React from 'react';
import CodeBlock from './CodeBlock';
import { Paintbrush, Type, Layout, Palette } from 'lucide-react';

const CSSSection = () => {
  return (
    <section id="css" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Paintbrush size={28} className="text-blue-500" />
          <h2 className="text-3xl font-bold text-gray-800">CSS Styling</h2>
        </div>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl">
          CSS (Cascading Style Sheets) is used to style and layout web pages. It controls how HTML elements 
          are displayed on screen, adding colors, fonts, spacing, and more.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Type size={20} className="text-blue-500" />
              Styling Text
            </h3>
            <p className="text-gray-600 mb-4">
              CSS allows you to control text appearance including font family, size, weight, and color.
            </p>
            <CodeBlock 
              language="css" 
              code={`/* Styling text */
body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: #333;
}

h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1a365d;
  margin-bottom: 1rem;
}

p {
  font-size: 1rem;
  margin-bottom: 1.5rem;
}`}
            />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Layout size={20} className="text-blue-500" />
              Box Model & Layout
            </h3>
            <p className="text-gray-600 mb-4">
              The CSS box model describes how elements are sized and spaced with margins, borders, and padding.
            </p>
            <CodeBlock 
              language="css" 
              code={`/* Box model example */
.card {
  width: 300px;
  padding: 20px;
  margin: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Flexbox layout */
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}`}
            />
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg shadow-sm border border-blue-100 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Palette size={20} className="text-blue-500" />
            CSS Selectors
          </h3>
          <p className="text-gray-600 mb-4">
            Selectors determine which elements the styles will be applied to.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <CodeBlock 
                language="css" 
                code={`/* Element selector */
h1 {
  color: navy;
}

/* Class selector */
.highlight {
  background-color: yellow;
}

/* ID selector */
#header {
  position: sticky;
  top: 0;
}`}
              />
            </div>
            <div>
              <CodeBlock 
                language="css" 
                code={`/* Descendant selector */
nav a {
  text-decoration: none;
}

/* Pseudo-class */
button:hover {
  background-color: #0056b3;
}

/* Combining selectors */
div.container p.intro {
  font-size: 1.2rem;
}`}
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">CSS Best Practices</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Use a consistent naming convention for classes (e.g., BEM methodology)</li>
            <li>Create reusable utility classes for common styles</li>
            <li>Organize CSS with a logical structure (layout, components, utilities)</li>
            <li>Use CSS variables for colors, spacing, and other repeated values</li>
            <li>Avoid overly specific selectors and !important</li>
            <li>Consider using a preprocessor like SASS for larger projects</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CSSSection;