const Header = () => {
  return (
    <header className="fixed inset-x-0 z-50 px-4 sm:px-8">
      <nav className="py-6 space-x-8 text-center font-inter md:text-end bg-blend-lighten/70 backdrop-blur-md border-b border-opacity-10 border-gray-400">
        <a
          href="#home"
          className="text-gray-500 hover:underline decoration-violet-900 underline-offset-8 hover:text-gray-600"
        >
          Home
        </a>
        <a
          href="#about"
          className="text-gray-500 hover:underline decoration-violet-900 underline-offset-8 hover:text-gray-600"
        >
          About
        </a>
        <a
          href="#projects"
          className="text-gray-500 hover:underline decoration-violet-900 underline-offset-8 hover:text-gray-600"
        >
          Projects
        </a>
        <a
          href="#contact"
          className="text-gray-500 hover:underline decoration-violet-900 underline-offset-8 hover:text-gray-600"
        >
          Contact
        </a>
      </nav>
      
    </header>
  );
};

export default Header;
