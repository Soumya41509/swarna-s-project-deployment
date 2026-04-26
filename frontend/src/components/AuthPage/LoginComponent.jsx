import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiEye, FiEyeOff } from "react-icons/fi";
  
const LoginComponent = () => {

  const {backendUrl,token,setToken} = useContext(AppContext)
  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (state === 'Sign Up') {
        const {data} = await axios.post(backendUrl + '/api/user/register',{name,password,email})
        if (data.success) {
          localStorage.setItem('token',data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const {data} = await axios.post(backendUrl + '/api/user/login',{password,email})
        if (data.success) {
          localStorage.setItem('token',data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])

  return (
    <>
      <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center' >
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-85 sm:min-w-96  rounded-xl text-zinc-600 text-sm border border-gray-200 shadow-2xl'>
          <p className='font-semibold text-2xl'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
          <p>Please {state === 'Sign Up' ? "signin" : "login"} to book an appointment</p>
          {
            state === "Sign Up" && <div className='w-full'>
              <p>Full Name</p>
              <input type="text" onChange={(e)=>setName(e.target.value)} value={name} required className='border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-[#5f6fff]'/>
            </div>
          }
          
          <div className='w-full'>
            <p>Email</p>
            <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} required className='border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-[#5f6fff]'/>
          </div>
          <div className='w-full relative'>
            <p>Password</p>
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required className='border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-[#5f6fff]'/>
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-8.5 right-2 text-[#bcbcbc] hover:text-[#adadad]"> {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />} </button>
          </div>
          <button type='submit' className='bg-[#5f6fff] text-white w-full py-2 rounded-md text-base'>{state === 'Sign Up' ? "Create Account" : "Login"}</button>
          {
            state === "Sign Up"
            ? <p>Already have an account? <span onClick={()=>setState('Login')} className='text-[#5f6fff] underline cursor-pointer font-semibold'>Login Here</span></p>
            : <p>Do not have an account? <span onClick={()=>setState('Sign Up')} className='text-[#5f6fff] underline cursor-pointer font-semibold'>Create One</span></p>
          }
        </div>
      </form> 
    </>
  )
}

export default LoginComponent