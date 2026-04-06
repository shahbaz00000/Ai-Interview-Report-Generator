import React from 'react'
import { Link } from 'react-router-dom'
import useAuth from "../../hooks/useAuth";


const Navbar = () => {

  const { isLoggedIn,token } = useAuth();
  console.log(isLoggedIn,token);
  const { logoutUser } = useAuth();

  // logout function will be added here later
  const hanldeLogoutbtn = () => {
    // call the logout function from useAuth hook
    logoutUser();
  }
  

  
    return (
    <nav className="w-full px-6 py-4 flex justify-between items-center 
    bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg">

      {/* Logo */}
      <h1 className="text-xl font-bold text-white tracking-wide">
        🤖 AI Prep
      </h1>

      {/* Links */}
      <div className="flex gap-6">
        {isLoggedIn &&
        <Link
          to="/home"
          className="text-gray-600 hover:text-gray-800 transition duration-300"
        >
          Home
        </Link>
}
      {!isLoggedIn &&
        <Link
          to="/register"
          className="px-4 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 
          text-white font-medium transition duration-300 shadow-md"
        >
          Register
        </Link>
}
      {!isLoggedIn &&

        <Link
          to="/login"
          className="px-4 py-1 rounded-lg border border-white/30 
          text-gray-600 hover:text-gray-800 hover:border-gray-600 transition duration-300"
        >
          Login
        </Link>
}
      {isLoggedIn &&

        <button onClick={()=>hanldeLogoutbtn()} className="px-4 py-1 rounded-lg bg-red-500 hover:bg-700-700 
          text-white font-medium transition duration-300 shadow-md">Logout</button>
      }
      </div>
    </nav>
  );
  
}

export default Navbar