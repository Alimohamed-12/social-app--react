import React from 'react'
import { NavLink } from 'react-router'
import { FaNewspaper } from "react-icons/fa6";
import { CiBookmark } from "react-icons/ci";
import { IoSparklesSharp } from "react-icons/io5";
import { LuEarth } from "react-icons/lu";
export default function Listui() {
    return (
        <div>
            <ul className=''>
                <li className='rounded-xl text-[14px] hover:bg-[#F0F2F5] font-bold text-[#314158] active:text-[#3387F4] active:bg-[#E7F3FF] px-3 py-2'> <NavLink to='#'><FaNewspaper className=' inline-block text-sm me-2' /> Feed</NavLink> </li>
                <li className='rounded-xl text-[14px] hover:bg-[#F0F2F5] font-bold text-[#314158] active:text-[#3387F4] active:bg-[#E7F3FF] px-3 py-2'> <NavLink to='#'> <IoSparklesSharp className=' inline-block text-sm me-2' />My Posts</NavLink> </li>
                <li className='rounded-xl text-[14px] hover:bg-[#F0F2F5] font-bold text-[#314158] active:text-[#3387F4] active:bg-[#E7F3FF] px-3 py-2'> <NavLink to='#'><LuEarth className=' inline-block text-sm me-2' /> Community</NavLink> </li>
                <li className='rounded-xl text-[14px] hover:bg-[#F0F2F5] font-bold text-[#314158] active:text-[#3387F4] active:bg-[#E7F3FF] px-3 py-2'> <NavLink to={'#'}><CiBookmark className='me-2 inline-block text-sm ' /> Saved</NavLink> </li>
            </ul>

        </div>
    )
}
