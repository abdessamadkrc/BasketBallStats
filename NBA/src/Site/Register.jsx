import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8082/register', values)
      .then(result => {
        if (result.data.Status === "Success") {
          navigate('/loginn');
        } else {
          setError(result.data.Error || "Registration failed");
        }
      })
      .catch(err => {
        setError("An error occurred during registration");
        console.error(err);
      });
  };

  return (
    <div>
      <section className="bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-white">
            <img className="w-1/2 h-8 mr-2" src="/Images/ts.webp" alt="logo" />
            MBS
          </a>
          <div className="w-full rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-gray-800 border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              {error && <div className='text-red-400'>{error}</div>}
              <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-white">
                Create your account
              </h1>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm font-medium text-white">Your name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    className="sm:text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your name"
                    required
                  />
                </div>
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
                <button type="submit" className="w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center bg-primary-600 hover:bg-primary-700 focus:ring-primary-800">Sign up</button>
                <Link to="/loginn" className="block mb-2 w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-6 py-2.5 text-center bg-primary-600 hover:bg-primary-700 focus:ring-primary-800">
                  Login
                </Link>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register;
