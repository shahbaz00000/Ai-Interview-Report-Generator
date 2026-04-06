import React, { useRef } from 'react'
import useAuth from "../../hooks/useAuth";


const Register = () => {

  const { registerUser } = useAuth();

    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();

    const handleRegisterForm = (e) => {
        e.preventDefault();
        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        registerUser(name, email, password);
    };

 return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-black to-gray-900">
      
      <form
        onSubmit={handleRegisterForm}
        className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          🚀 AI Interview Prep
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-1">Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            ref={nameRef}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            ref={emailRef}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm text-gray-300 mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            ref={passwordRef}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300 shadow-lg"
        >
          Register
        </button>

        <p className="text-gray-400 text-sm text-center mt-4">
          Already have an account?{" "}
          <span className="text-indigo-400 cursor-pointer hover:underline">
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default Register