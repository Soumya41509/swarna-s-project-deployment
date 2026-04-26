import React, { useContext, useState } from 'react'
import {assets} from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiEye, FiEyeOff } from "react-icons/fi";
import { DoctorContext } from '../../context/DoctorContext'

const LoginSection = () => {

    const [state, setState] = useState('Admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const {setAToken,backendUrl} = useContext(AdminContext)
    const {setDToken} = useContext(DoctorContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {
            if (state === 'Admin') {
                const {data} = await axios.post(backendUrl + '/api/admin/login',{email,password})
                if (data.success) {
                    localStorage.setItem('aToken',data.token)
                    setAToken(data.token)
                } else {
                    toast.error(data.message)
                }
            } else {
                const {data} = await axios.post(backendUrl+'/api/doctor/login',{email,password})
                if (data.success) {
                    localStorage.setItem('dToken',data.token)
                    setDToken(data.token)
                    console.log(data.token);
                } else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            
        }
    }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-85 text-sm sm:min-w-96 border rounded-xl text-[#5e5e5e] shadow-lg'>
            <p className='text-2xl font-semibold m-auto'><span className='text-[#5f6fff]'>{state} </span>Login</p>
            <div className='w-full'>
                <p>Email</p>
                <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} required placeholder='Enter your email' className='border border-[#dadada] rounded w-full p-2 mt-1'/>
            </div>
            <div className='w-full relative'>
                <p>Password</p>
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder='Enter your password' className='border border-[#dadada] rounded w-full p-2 mt-1'/>
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-8.5 right-2 text-[#bcbcbc] hover:text-[#adadad]"> {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />} </button>
            </div>
            <button className='bg-[#5f6fff] text-white w-full py-2 rounded-md text-base'>Login</button>
            {
                state === 'Admin'
                ? <p>Doctor Login? <span onClick={()=>setState('Doctor')}className='text-[#5f6fff] underline cursor-pointer'>Click Here</span></p>
                : <p>Admin Login? <span onClick={()=>setState('Admin')}className='text-[#5f6fff] underline cursor-pointer'>Click Here</span></p>
            }
        </div>
    </form>
  )
}

export default LoginSection