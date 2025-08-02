import React, { useState } from 'react';
import CodeBlock from './CodeBlock';
import { Code, AlertTriangle, MousePointer, RefreshCw } from 'lucide-react';

const JavaScriptSection = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const [colors, setColors] = useState(['red', 'blue', 'green', 'purple', 'orange']);
  const [boxColor, setBoxColor] = useState('#3B82F6');

  const handleButtonClick = () => {
    alert('Button clicked! This is a JavaScript alert.');
  };

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const nameInput = e.target.elements.name;
    if (nameInput.value.trim()) {
      setMessage(`Hello, ${nameInput.value}!`);
      nameInput.value = '';
    }
  };

  const handleColorChange = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBoxColor(randomColor);
  };

  return (
    <section id="javascript" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Code size={28} className="text-yellow-500" />
          <h2 className="text-3xl font-bold text-gray-800">JavaScript Interactivity</h2>
        </div>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl">
          JavaScript adds interactivity to web pages, allowing you to create dynamic content,
          control multimedia, animate images, and much more.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle size={20} className="text-yellow-500" />
              Alert Example
            </h3>
            <p className="text-gray-600 mb-4">
              One of the simplest JavaScript interactions is showing an alert dialog.
            </p>
            <CodeBlock 
              language="js" 
              code={`// JavaScript alert example
function showAlert() {
  alert('Hello! This is an alert message.');
}

// Add an event listener to a button
document.getElementById('alertButton')
  .addEventListener('click', showAlert);`}
            />
            <div className="mt-6">
              <button 
                onClick={handleButtonClick}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded transition-colors"
              >
                Click for Alert
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <MousePointer size={20} className="text-yellow-500" />
              DOM Manipulation
            </h3>
            <p className="text-gray-600 mb-4">
              JavaScript can modify the content, structure, and style of a webpage.
            </p>
            <CodeBlock 
              language="js" 
              code={`// Counter example
let count = 0;

function increment() {
  count++;
  document.getElementById('counter').textContent = count;
}

// Change style
function changeColor() {
  const element = document.getElementById('colorBox');
  const randomColor = getRandomColor();
  element.style.backgroundColor = randomColor;
}`}
            />
            <div className="mt-6 flex flex-col gap-4">
              <div className="p-4 bg-gray-100 rounded-lg flex items-center justify-between">
                <span className="font-semibold">Counter: <span className="text-blue-600">{count}</span></span>
                <button 
                  onClick={handleIncrement}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
                >
                  Increment
                </button>
              </div>
              
              <div 
                className="p-4 rounded-lg flex items-center justify-between transition-colors duration-300"
                style={{ backgroundColor: boxColor }}
              >
                <span className="font-semibold text-white">Color Box</span>
                <button 
                  onClick={handleColorChange}
                  className="bg-white text-gray-800 font-semibold py-2 px-4 rounded transition-colors"
                >
                  Change Color
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <RefreshCw size={20} className="text-yellow-500" />
            Form Handling
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                JavaScript can process form inputs and provide feedback without page reloads.
              </p>
              <CodeBlock 
                language="js" 
                code={`// Handle form submission
document.getElementById('nameForm')
  .addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload
    
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    
    if (name) {
      document.getElementById('greeting').textContent = 
        'Hello, ' + name + '!';
      nameInput.value = ''; // Clear the input
    }
  });`}
              />
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <form id="nameForm" onSubmit={handleNameSubmit} className="mb-4">
                <div className="mb-4">
                  <label htmlFor="nameInput" className="block text-gray-700 mb-2">Enter your name:</label>
                  <input 
                    type="text" 
                    id="nameInput" 
                    name="name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your name"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-colors"
                >
                  Submit
                </button>
              </form>
              {message && (
                <div className="p-4 bg-green-100 text-green-800 rounded-md">
                  <p id="greeting">{message}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-100 to-amber-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">JavaScript Best Practices</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Use modern JavaScript features (ES6+) for cleaner code</li>
            <li>Avoid global variables to prevent naming conflicts</li>
            <li>Add comments to explain complex code sections</li>
            <li>Use event delegation for better performance</li>
            <li>Handle errors with try/catch blocks</li>
            <li>Keep functions small and focused on a single task</li>
            <li>Use meaningful variable and function names</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default JavaScriptSection;