import React, { useState } from 'react';

const Login = () => {
  const [state, setState] = useState('sign up');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Password:", password);
    // Add your form submission logic here
  };
  
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 border border-blue-400 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {state === 'sign up' ? "Create Account" : "Login"}
        </h2>
        <p className="text-gray-600 mb-6">
          Please {state === 'sign up' ? "sign up" : "log in"} to book an appointment
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {state === 'sign up' && (
            <div>
              <label className="block text-gray-700" htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          )}
          
          <div>
            <label className="block text-gray-700" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
          >
            {state === 'sign up' ? "Create Account" : "Login"}
          </button>
        </form>
        
        <p className="text-gray-600 mt-4 text-center">
          {state === 'sign up' ? (
            <>Already have an account? <span onClick={() => setState('login')} className="text-blue-500 hover:underline cursor-pointer">Login Here</span></>
          ) : (
            <>Create New Account? <span onClick={() => setState('sign up')} className="text-blue-500 hover:underline cursor-pointer">Click Here</span></>
          )}
        </p>
      </div>
    </div>
  );
}

export default Login;

