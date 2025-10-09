import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";
import github from "../../assets/github.png";
import { Menu, X } from "lucide-react"; 
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-[#632EE3] font-semibold border-b-2 border-[#632EE3] transition-all duration-300"
      : "text-gray-600 hover:text-[#9F62F2] transition-all duration-300";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center  justify-center space-x-2">
          <Link to={"/"} className="flex items-center space-x-2" >
          
          <img src={logo} height={45} width={45} alt="logo" className="object-contain" />
          <h1 className="text-black text-2xl font-bold">AppHub</h1>
          </Link>
        </div>

        <div className="hidden md:flex space-x-8">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/apps" className={linkClass}>
            Apps
          </NavLink>
          <NavLink to="/installed-apps" className={linkClass}>
            Installation
          </NavLink>
        </div>

        <div className="hidden md:flex">
          <Link to={"https://github.com/Adeeb-06"}>
          <button
          
            className="flex cursor-pointer items-center gap-2 bg-radial-[at_25%_25%] from-[#632EE3] to-[#9F62F2]   text-white px-4 py-2 rounded-lg transition-all"
          >
            <img height={20} width={20} src={github} alt="github" />
            Contribute
          </button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-gray-700 hover:text-[#632EE3] transition-all"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>


      {isOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 pb-4 bg-white border-t border-gray-100">
          <NavLink
            to="/"
            className={linkClass}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/apps"
            className={linkClass}
            onClick={() => setIsOpen(false)}
          >
            Apps
          </NavLink>
          <NavLink
            to="/installed-apps"
            className={linkClass}
            onClick={() => setIsOpen(false)}
          >
            Installation
          </NavLink>

          <Link to={"https://github.com/Adeeb-06"}>
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 bg-radial-[at_25%_25%] from-[#632EE3] to-[#9F62F2]   text-white px-4 py-2 rounded-lg transition-all"
          >
            <img height={20} width={20} src={github} alt="github" />
            Contribute
          </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
