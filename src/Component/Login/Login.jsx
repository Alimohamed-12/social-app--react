import React, { useContext, useState } from 'react'
import { FaMessage } from "react-icons/fa6";
import { FaImage } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaLock } from "react-icons/fa6";
import { FaCalendar } from "react-icons/fa";
import { FaVenusMars } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { ImSpinner7 } from "react-icons/im";
import axios from 'axios'
import toast from 'react-hot-toast';
import imgAlex from '../../assets/alex.png'
import { useForm} from "react-hook-form"
import {useNavigate} from 'react-router-dom'
import {authcontext} from '../AuthContext/AuthContext';

export default function Login() {
  const [isloadin, setisloading] = useState(false)
  const navigate=useNavigate()
  const {settoken}=useContext(authcontext)

  const { handleSubmit, register , watch ,formState:{errors ,touchedFields} } = useForm(
    
    {
      defaultValues: {
       
        "email": '',
        "password": "",
      

      }
    }

  )

  async function signup(values) {
    // console.log(values);

  setisloading(true)
    try {

      const {data} = await axios.post('https://route-posts.routemisr.com/users/signin', values)
      setisloading(false)
      toast.success(data.message)
      // localStorage.setItem('Token',data.data.token)   
      settoken(data.data.token)  
       localStorage.setItem('token',data.data.token) 
      navigate('/')
    }
    catch (e) {
      toast.error(e.response.data.errors)
      setisloading(false)
    }
  }


  return (
    <div className='register grid lg:grid-cols-2 '>
      {/* socialHub */}


      <div className=' signup-hero text-white bg-cover bg-center min-h-screen flex flex-col p-10'>
        <div className='top-data'>
          <span className='bg-[#7da0f0]'>s</span>
          <span>SocialHub</span>
          <h1 className='text-5xl font-bold leading-[56px] '>Conncet width <br /> amazing people</h1>
          <p className='text-[16px] leading-[24px] my-3'>Join millions of users sharing moments, ideas, and building meaningful connections every day</p>
        </div>

        <div className='center-data grid lg:grid-cols-2 gap-4'>
          <div className='bg-[#5679E1] rounded-2xl hover:scale-105 duration-1000 flex items-center py-2 border border-white/30 px-4' >
            <span className='bg-[#4389d9] inline-block me-3  rounded-xl p-3  '><FaMessage className='text-[#7bf1a7]' /></span>
            <div>
              <h2>Real-time Chat</h2>
              <p>Instant messaging</p>
            </div>
          </div>
          <div className='bg-[#5679E1] rounded-2xl flex items-center py-2 border border-white/30 px-4' >
            <span className='bg-[#5480E8] inline-block me-3  rounded-xl p-3 '> <FaImage className='text-whie' /> </span>
            <div>
              <h2>Share Media</h2>
              <p>Photos & videos</p>
            </div>
          </div>
          <div className='bg-[#5679E1] rounded-2xl flex items-center py-2 border border-white/30 px-4' >
            <span className='bg-[#7A77D7] inline-block me-3  rounded-xl p-3  '><FaBell className='text-white' /></span>
            <div>
              <h2>Real-time Chat</h2>
              <p>Instant messaging</p>
            </div>
          </div>
          <div className='bg-[#5679E1] rounded-2xl flex items-center py-2 border border-white/30 px-4' >
            <span className='bg-[#438cdc] inline-block me-3  rounded-xl p-3  '><FaUsers className='text-[#7BF1A7] text-[20px]' /></span>
            <div>
              <h2>Communities</h2>
              <p>Find your tribe</p>
            </div>
          </div>
        </div>
        {/* <FaMessage className='text-[#7bf1a7]' /> */}
        <div className=' flex mt-5'>
          <div className=''>
            <div className='flex items-center '>
              <span className='me-2 '><FaUsers className='text-[20px]' /></span>
              <h3 className='text-2xl font-bold'>2M+</h3>
            </div>
            <p className='text-[16px]'>Active Users</p>
          </div>
          <div className='mx-5'>
            <div className='flex items-center '>
              <span className='me-2 '><FaHeart /></span>
              <h3 className='text-2xl font-bold '>10M+</h3>
            </div>
            <p>Posts Shared</p>
          </div>
          <div className=''>
            <div className='flex items-center '>
              <span className='me-2 '><FaMessage /></span>
              <h3 className='text-2xl font-bold'>50M+</h3>
            </div>
            <p>Active Users</p>
          </div>
        </div>
        {/* box */}
        <div className='p-5 bg-white/25 rounded-2xl border border-white/30 flex flex-col gap-4'>
          <div className='flex '>
            <FaStar color='yellow' />
            <FaStar color='yellow' />
            <FaStar color='yellow' />
            <FaStar color='yellow' />
            <FaStar color='yellow' />

          </div>
          <p className='w-[90%]'>"SocialHub has completely changed how I connect with friends and discover new communities. The experience is seamless!"</p>
          <div className='flex items-center '>
            <img className=' rounded-full w-10.5 h-10.5 me-3 ' src={imgAlex} alt="" />
            <div>
              <h2 className=' italic'>Alex Johnson</h2>
              <p>Product Designer</p>
            </div>
          </div>
        </div>

      </div>

      {/* form */}
      <div className=' signup-form bg-gray-100 min-h-screen pt-5 '>
        <div className="data-form  w-[80%] mx-auto my-[60px] shadow p-5 bg-white rounded-2xl">

          <div className="title flex items-center flex-col gap-3 ">
            <h3 className=' text-[#364153] text-3xl font-bold'>Create account</h3>
            <p>Already have an account?Sign in</p>
            <div className='grid grid-cols-2 gap-2'>
              <button className='border border-1 px-[70px]  py-2 rounded-2xl hover:scale-105 border-[#E6DDE1]'><FaGoogle className=' inline-block text-red-500 me-1' />  Google</button>
              <button className='px-[70px] border border-1 rounded-2xl py-2 hover:scale-105 bg-[#2B7FFF] border-none text-white '><FaFacebookF className=' inline-block ' /> Facebook</button>
            </div>
            <p>or continue with email</p>
          </div>

          <form onSubmit={handleSubmit(signup)} className='flex flex-col gap-3' >
            <div className='relative'>
              <label className='text-[#8390a3]  ' htmlFor="fullname">Email Address</label>
              <input
                type="email"
                {...register('email', {
                  required: {
                    value: true,
                    message: 'email is required'
                  },
                  pattern: {
                    value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                    message: 'invalid email'
                  }
                })}
                className='w-full border border-1 border-[#CFD3D9] py-3 ps-[40px] bg-[#F3F4F6] 
            placeholder:text-gray-500  rounded-[10px]  focus:outline-0 focus:border-[#2B7FFF]'
                placeholder='name@example.com' />
              <FaEnvelope className=' text-[#99A1AF] absolute top-10  left-4' />

            </div>
             {errors?.email &&  touchedFields?.email  && (<p className='text-red-500 mb-4'> {errors?.email?.message}</p>)}
            
            <div className='relative'>
              <label className='text-[#8390a3]  ' htmlFor="fullname">Password</label>
              <input
                {...register('password', {
                  required: {
                    value: true,
                    message: 'password is required'
                  },
                  pattern: {
                    value: /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
                    message: 'pass must start upper and numbers and specil chars'
                  },
                  minLength: {
                    value: 7,
                    message: 'password less than 7'
                  },
                  maxLength: {
                    value: 20,
                    message: 'password max than 20 '
                  }
                })}
                type='password' className=' w-full border border-1 border-[#CFD3D9] py-3 ps-[40px] bg-[#F3F4F6] 
           placeholder:text-gray-500  rounded-[10px]  focus:outline-0 focus:border-[#2B7FFF]'
                placeholder='Create a strong password' />
              <FaLock className=' text-[#99A1AF] absolute top-10  left-4' />

            </div>
             {errors?.password &&  touchedFields?.password  && (<p className='text-red-500 mb-4'> {errors?.password?.message}</p>)}

        
            <div className='relative'>
              <button className='text-white font-bold bg-[#727A8A] py-4 w-full rounded-2xl'> {isloadin ? <ImSpinner7 className='ms-[200px]' /> : 'Login'}</button>
              <FaArrowRight className='absolute top-5 left-80 text-white' />
            </div>
          </form>

        </div>

      </div>

    </div>
  )
}
