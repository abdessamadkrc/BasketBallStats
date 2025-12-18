import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const Login = () => {
const [values,setValues] = useState({
    email:'',
    password:'',
})
const [error, setError] = useState(null)
const navigate = useNavigate()
axios.defaults.withCredentials = true;

const handleSubmit = (event) => {
    event.preventDefault()
    axios.post('http://localhost:8082/auth/adminlogin', values)
    .then(result => {
        if(result.data.loginStatus) {
            navigate('/dashboard/players')
        } else {
            setError(result.data.Error)
        }
        
    })
    .catch(err => console.log(err))
}


  return (
    <div>
    
    <section className="bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a href="#" className="flex items-center mb-6 text-2xl font-semibold  text-white">
          <img className="w-1/2 h-8 mr-2" src="/Images/ts.webp" alt="logo" />
          MBS
        </a>
        <div className="w-full  rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-gray-800 border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <div className='text-red-400'>
                {error && error}
            </div>
            <h1 className="text-xl font-bold leading-tight tracking-tight  md:text-2xl text-white">
              Sign in to your account
            </h1>
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6" >
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium  text-white">Your email</label>
                <input type="email" name="email" id="email" onChange={(e) => setValues({...values,email: e.target.value})}  className=" sm:text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500" placeholder="name@company.com" required />
              </div>
              <div>
                <label htmlFor="password" className="block mb-2 text-sm font-medium  text-white">Password</label>
                <input type="password" name="password" id="password" onChange={(e) => setValues({...values,password: e.target.value})} placeholder="••••••••" className=" sm:text-sm rounded-lg block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500" required />
              </div>
              <div className="flex items-center justify-between">
                
                <a href="#" className="text-sm font-medium  hover:underline text-primary-500">Forgot password?</a>
              </div>
              <button type="submit" className="w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center bg-primary-600 hover:bg-primary-700 focus:ring-primary-800">Sign in</button>
              <p className="text-sm font-light  text-gray-400">
                Don’t have an account yet? <a  className="font-medium hover:underline text-primary-500">Sign up</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>


    </div>




  )
}

export default Login

