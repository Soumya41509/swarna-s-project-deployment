
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
import RelatedDoctor from './RelatedDoctor'

const Appointment = () => {

  const { docId } = useParams()

  const navigate = useNavigate()

  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext)

  const [docInfo, setDocInfo] = useState(null)
  const [docSlot, setDocSlot] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
  }

  const getAvailableSlots = async () => {
    if (!docInfo) return;
        setDocSlot([])

        let today = new Date()

        for(let i=0; i< 7 ; i++){
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate()+i)

            let endTime = new Date()
            endTime.setDate(today.getDate()+i)
            endTime.setHours(21,0,0,0)

            if(today.getDate() === currentDate.getDate()){
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() +1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = []
            while(currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour : '2-digit', minute: '2-digit'})
                
                let day = currentDate.getDate()
                let month = currentDate.getMonth()+1
                let year = currentDate.getFullYear()

                const slotDate = day +"_"+ month +"_"+ year 
                const slotTime = formattedTime

                const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true

                if (isSlotAvailable) {
                    // add slots to array
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })
                }

                currentDate.setMinutes(currentDate.getMinutes()+30)
            }
            setDocSlot(prev => ([...prev, timeSlots]))
        }
    }


  const bookAppointment = async () => {
    if (!token) {
      toast.warn('Login to book appointment')
      return navigate('/login')
    }

    try {
            const date = docSlot[slotIndex][0].datetime
            let day = date.getDate()
            let month = date.getMonth()+1
            let year = date.getFullYear()

            const slotDate = day +"_"+ month +"_"+ year
            const {data} = await axios.post(backendUrl + '/api/user/book-appointment', {docId, slotDate, slotTime}, {headers:{token}})
            if (data.success) {
                toast.success(data.message)
                getDoctorsData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
   }

  useEffect(()=>{
        fetchDocInfo()
   },[doctors,docId])
   
    useEffect(() => {
    getAvailableSlots()
  }, [docInfo])

    useEffect(()=>{
        console.log(docSlot);
    },[docSlot])


  return docInfo && (
      <div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img src={docInfo.image} alt="" className="bg-[#5f6fff] w-full sm:max-w-72 rounded-lg"/>
          </div>

          <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 -mt-20 sm:mt-0">
            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {docInfo.name}
              <img src={assets.verified_icon} alt="" className="w-5" />
            </p>

            <div className="flex items-center gap-2 text-md mt-1 text-gray-600">
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <button className="py-0.5 px-2 border text-xs rounded-full">
                {docInfo.experience}
              </button>
            </div>
            <div>
              <p className="flex items-center gap-1 text-md font-medium text-gray-900 mt-3">About <img src={assets.info_icon} alt="" /></p>
              <p className="text-md text-gray-500 max-w-175 mt-1">{docInfo.about}</p>
            </div>

            <p className="text-gray-500 mt-4 font-medium">
              Appointment fee:<span className="text-gray-600">{currencySymbol}{docInfo.fees}</span>
            </p>
          </div>
        </div>

        <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gra-700'>
             <p>Booking Slots</p>
             <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
                {
                    docSlot.length && docSlot.map((item,index) => (
                        <div onClick={()=>setSlotIndex(index)} key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-[#5f6fff] text-white' : 'border border-gray-200'}`}>
                            <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                            <p>{item[0] && item[0].datetime.getDate()}</p>
                        </div>
                    ))
                }
            </div>
            <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
                {docSlot.length && docSlot[slotIndex].map((item,index)=>(
                    <p onClick={()=>setSlotTime(item.time)} key={index} className={`text-sm font-light shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-[#5f6fff] text-white' : 'text-gray-400 border border-gray-300'}`}>
                        {item.time.toLowerCase()}
                    </p>
                ))}
            </div>
            <button onClick={bookAppointment} className='bg-[#5f6fff] text-white text-md font-medium px-14 py-3 rounded-full my-6'>Book an Appointment</button>
        </div>
        <RelatedDoctor docId={docId} speciality={docInfo.speciality} />
      </div>
    )
}

export default Appointment