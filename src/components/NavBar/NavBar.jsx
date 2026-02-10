import { Link } from "react-router-dom";
import { FiUser, FiShoppingBag } from "react-icons/fi";

const NavBar = () => {
  return (
    <>
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <div className="text-xl font-bold">
        <Link to="/" className="text-amber-500 font-bold">
          Caraf <span className="text-amber-300">Perfume</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center mr-20">
        <Link to="/" className="hover:text-yellow-300 transition-colors duration-300">Home</Link>
        <Link to="/shop" className="hover:text-yellow-300 transition-colors duration-300">Shop</Link>
        <Link to="/about" className="hover:text-yellow-300 transition-colors duration-300">About</Link>
        <Link to="/contact" className="hover:text-yellow-300 transition-colors duration-300">Contact</Link>

        {/* User Icon instead of Login button */}
        <Link 
          to="/login" 
          className="hover:text-yellow-300 transition-colors duration-300 text-2xl"
        >
          <FiUser />
        </Link>

        {/* Cart Icon */}
        <Link 
          to="/cart" 
          className="hover:text-yellow-300 transition-colors duration-300 text-2xl"
        >
          <FiShoppingBag />
        </Link>
      </div>
    </nav>



    </>
  );
};

export default NavBar;
