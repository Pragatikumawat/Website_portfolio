// 1. Import the Header component using the relative path
import Header from './components/Header'; 
import './App.css'; // Keep the original CSS import
import React from 'react';
import Home from './components/Home';
import Skills from './components/Skills';
import Contact from './components/Contact';

const App = () => {
  return (
    // 2. Use the imported component here
    <div className="portfolio-app">
      <Header />
      {/* Other sections (Home, Skills, Contact) will go here soon! */
      <><Home /><Skills /><Contact /></>
      }

{/* A footer is optional but recommended */}
      <footer>
          <p>&copy; {new Date().getFullYear()} My Portfolio</p>
      </footer>

    </div>
  );
};

export default App;