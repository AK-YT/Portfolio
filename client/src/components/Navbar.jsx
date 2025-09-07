

// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Menu, X, Home, User, Briefcase, Mail, FileText } from "lucide-react";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const location = useLocation();

//   const menuItems = [
//     { id: "home", label: "Home", icon: Home, path: "/" },
//     { id: "about", label: "About", icon: User, path: "/about" },
//     { id: "portfolio", label: "Portfolio", icon: Briefcase, path: "/portfolio" },
//     { id: "blogs", label: "Blogs", icon: FileText, path: "/blogs" },
//     { id: "contact", label: "Contact", icon: Mail, path: "/contact" },
//   ];

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   return (
//     <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
//       <div className="container mx-auto px-6">
//         <div className="flex items-center justify-between h-20"> {/* Increased height */}
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-4"> {/* Increased spacing */}
//             <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center"> {/* Bigger logo */}
//               <span className="text-white font-bold text-xl">A</span>
//             </div>
//             <div className="hidden sm:block">
//               <h1 className="text-2xl font-bold text-gray-900">Anish Kandel</h1> {/* Slightly bigger font */}
//               <p className="text-sm text-gray-500 -mt-1">Full Stack Developer</p>
//             </div>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8"> {/* More space between items */}
//             {menuItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;
//               return (
//                 <Link
//                   key={item.id}
//                   to={item.path}
//                   className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
//                     isActive
//                       ? "bg-purple-100 text-purple-600"
//                       : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
//                   }`}
//                 >
//                   <Icon className="w-5 h-5" /> {/* Slightly bigger icons */}
//                   <span>{item.label}</span>
//                 </Link>
//               );
//             })}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={toggleMenu}
//             className="md:hidden p-2 rounded-lg text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition"
//           >
//             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden mt-2 bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
//             {menuItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;
//               return (
//                 <Link
//                   key={item.id}
//                   to={item.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={`flex items-center space-x-4 px-6 py-4 text-base font-medium transition-all duration-300 ${
//                     isActive
//                       ? "bg-purple-100 text-purple-600"
//                       : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
//                   }`}
//                 >
//                   <Icon className="w-6 h-6" /> {/* Bigger icons */}
//                   <span>{item.label}</span>
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// added pseudo lines that is slidmg underlines

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, User, Briefcase, Mail, FileText } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { id: "home", label: "Home", icon: Home, path: "/" },
    { id: "about", label: "About", icon: User, path: "/about" },
    { id: "portfolio", label: "Portfolio", icon: Briefcase, path: "/portfolio" },
    { id: "blogs", label: "Blogs", icon: FileText, path: "/blogs" },
    { id: "contact", label: "Contact", icon: Mail, path: "/contact" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold text-gray-900">Anish Kandel</h1>
              <p className="text-sm text-gray-500 -mt-1">Full Stack Developer</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`relative flex items-center space-x-2 px-4 py-3 text-base font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-purple-600"
                      : "text-gray-700 hover:text-purple-600"
                  } after:content-[''] after:block after:h-[2px] after:bg-purple-600 after:rounded-full after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:transition-all after:duration-300`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-4 px-6 py-4 text-base font-medium transition-all duration-300 ${
                    isActive
                      ? "text-purple-600"
                      : "text-gray-700 hover:text-purple-600"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
