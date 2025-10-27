import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [show, setShow] = useState(true); // للتحكم في ظهور Navbar
  const [lastScrollY, setLastScrollY] = useState(0);

  const links = [
    { name: "Home", url: "#home" },
    { name: "About", url: "#about" },
    { name: "Services", url: "#services" },
    { name: "Pricing", url: "#pricing" },
    { name: "Experiences", url: "#experiences" },
    { name: "Contact", url: "#contact" },
  ];

  // تابع لمراقبة الـ scroll
  const controlNavbar = () => {
    if (window.scrollY > lastScrollY) {
      // اذا كان بيتم النزول => اخفي
      setShow(false);
    } else {
      // اذا كان بيتم الصعود => أظهر
      setShow(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <nav
      className={`bg-background w-screen fixed top-0 z-50 transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="h-[62px] flex items-center px-6 justify-between container mx-auto">
        {/* اللوجو */}
        <span className="text-[24px] font-bold text-white select-none">
          About<span className="text-primary">Me.</span>
        </span>

        {/* القائمة على الديسكتوب */}
        <ul className="hidden md:flex space-x-8 items-center">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                className="text-textSecondary hover:text-primary w-14 h-[20px] text-[20px] font-normal transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* الهامبرغر على الموبايل */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-between w-6 h-5 focus:outline-none"
        >
          <span className="block h-0.5 w-full bg-white rounded"></span>
          <span className="block h-0.5 w-full bg-white rounded"></span>
          <span className="block h-0.5 w-full bg-white rounded"></span>
        </button>
      </div>

      {/* قائمة الموبايل */}
      {isOpen && (
        <div className="md:hidden bg-background w-full">
          <ul className="flex flex-col items-center justify-center space-y-2 py-4">
            {links.map((link) => (
              <li key={link.name} className="w-full">
                <a
                  href={link.url}
                  className="block py-2 text-center text-textSecondary hover:text-primary w-full transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
