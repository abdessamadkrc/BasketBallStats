import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Loginn = () => {
  const [values, setValues] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8082/loginn', values)
      .then(result => {
        if (result.data.Status === "Success") {
          navigate('/dashboard'); // Adjust the navigation path as needed
        } else {
          setError(result.data.Error || "Login failed");
        }
      })
      .catch(err => {
        setError("An error occurred during login");
        console.error(err);
      });
  };

  return (
    <div>
      <section className="bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md px-6 py-8 mx-auto bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-white mb-4">
            Sign in to your account
          </h1>
          {error && <div className='text-red-400'>{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-white">Your email</label>
              <input
                type="email"
                name="email"
                id="email"
                onChange={(e) => setValues({ ...values, email: e.target.value })}
                className="sm:text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500"
                placeholder="name@company.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-white">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                onChange={(e) => setValues({ ...values, password: e.target.value })}
                placeholder="••••••••"
                className="sm:text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <a href="#" className="text-sm font-medium hover:underline text-primary-500">Forgot password?</a>
            </div> <br />
            <Link to="/"
              type="submit"
              className="w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center bg-primary-600 hover:bg-primary-700 focus:ring-primary-800"
            >
              Sign in
            </Link>
            <p className="text-sm font-light text-gray-400">
              Don’t have an account yet? <Link to="/register" className="font-medium hover:underline text-primary-500">Create account</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Loginn;
