// web_portfolio/src/components/Header.jsx (Start of file)

const navLinks = [
  { name: 'Home', targetId: 'home' },
  { name: 'Skills', targetId: 'skills' },
  { name: 'Contact', targetId: 'contact' },
];







// 1. Define the Component
const Header = () => {

// web_portfolio/src/components/Header.jsx (Inside the Header component)

  const handleScrollTo = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    // 2. Return the JSX structure
    <header class="portfolio-header">
  <div class="logo">
    Portfolio
  </div>
  <nav>
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

  );
};

// 3. Export the component for use in other files
export default Header;