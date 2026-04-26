import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { FiEye, FiEyeOff } from "react-icons/fi";
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddDoctor = () => {

    const [docImg, setDocImg] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [experience, setExperience] = useState('1 Year')
    const [fees, setFees] = useState('')
    const [about, setAbout] = useState('')
    const [speciality, setSpeciality] = useState('General physician')
    const [degree, setDegree] = useState('')
    const [address1, setAddress1] = useState('')
    const [address2, setAddress2] = useState('')

    const {backendUrl, aToken} = useContext(AdminContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()
        try {
            if (!docImg) {
                return toast.error('Image not selected')
            }
            const formData = new FormData()
            formData.append('image',docImg)
            formData.append('name',name)
            formData.append('email',email)
            formData.append('password',password)
            formData.append('experience',experience)
            formData.append('fees',Number(fees))
            formData.append('about',about)
            formData.append('speciality',speciality)
            formData.append('degree',degree)
            formData.append('address',JSON.stringify({line1:address1,line2:address2}))
            formData.forEach((value,key)=>{
                console.log(`${key} : ${value}`);
            })
            const {data} = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {headers:{aToken}})
            if (data.success) {
                toast.success(data.message)
                setDocImg(false)
                setName('')
                setPassword('')
                setEmail('')
                setAddress1('')
                setAddress2('')
                setDegree('')
                setAbout('')
                setFees('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            console.log(error);
        }
    }

  return (
    
        <form onSubmit={onSubmitHandler} className='m-5 w-full'>
            <p className='mb-3 text-lg font-medium'>Add Doctor</p>
            <div className='bg-white px-8 py-8 shadow-2xl border border-gray-300 rounded w-full max-w-4xl max-h-[79vh] overflow-y-scroll'>
                <div className='flex items-center gap-4 mb-8 text-gray-500'>
                    <label htmlFor="doc-img">
                        <img src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" className='w-16 bg-gray-100 rounded-full cursor-pointer'/>
                    </label>
                    <input type="file" id='doc-img' hidden onChange={(e)=>setDocImg(e.target.files[0])}/>
                    <p>Upload doctor picture</p>
                </div>
                <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                    <div className='w-full lg:flex-1 flex flex-col gap-4'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Doctor Name</p>
                            <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='Name' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Doctor Email</p>
                            <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" placeholder='Email' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1 relative'>
                            <p>Doctor Password</p>
                            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder='Password' className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-10 right-2 text-[#bcbcbc] hover:text-[#adadad]"> {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />} </button>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Experience</p>
                            <select onChange={(e)=>setExperience(e.target.value)} value={experience} name="" className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'>
                                <option value="1 Year">1 Year</option>
                                <option value="2 Year">2 Year</option>
                                <option value="3 Year">3 Year</option>
                                <option value="4 Year">4 Year</option>
                                <option value="5 Year">5 Year</option>
                                <option value="6 Year">6 Year</option>
                                <option value="7 Year">7 Year</option>
                                <option value="8 Year">8 Year</option>
                                <option value="9 Year">9 Year</option>
                                <option value="10 Year">10 Year</option>
                            </select>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Fees</p>
                            <input onChange={(e)=>setFees(e.target.value)} value={fees}  type="number" placeholder='fees' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                        </div>
                    </div>
                    <div className='w-full lg:flex-1 flex flex-col gap-4'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Speciality</p>
                            <select onChange={(e)=>setSpeciality(e.target.value)} value={speciality}  name="" className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'>
                                <option value="General Physician">General Physician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Pediatricians">Pediatricians</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                            </select>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Education</p>
                            <input onChange={(e)=>setDegree(e.target.value)} value={degree} type="text" placeholder='Education' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Address</p>
                            <input onChange={(e)=>setAddress1(e.target.value)} value={address1} type="text" placeholder='address 1' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                            <input onChange={(e)=>setAddress2(e.target.value)} value={address2} type="text" placeholder='address 2' required className='border border-gray-300 rounded px-3 py-2 focus:outline-[#5f6fff]'/>
                        </div>
                    </div>
                </div>
                <div>
                    <p className='mt-4 mb-2'>About the Doctor</p>
                    <textarea  onChange={(e)=>setAbout(e.target.value)} value={about}  placeholder='Write about the dctor..' rows={5} required className='w-full px-4 pt-2 border border-gray-300 rounded focus:outline-[#5f6fff]'></textarea>
                </div>
                <button type='submit' className='bg-[#5f6fff] px-10 py-3 mt-4 text-white rounded-full cursor-pointer'>Add Doctor</button>
            </div>
        </form>
    
  )
}

export default AddDoctor