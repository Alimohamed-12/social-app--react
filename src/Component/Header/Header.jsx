import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { CiHome, CiUser } from "react-icons/ci";
import { FaRegComment } from "react-icons/fa";
import { authcontext } from '../AuthContext/AuthContext'; 

export default function Header() {
  const { logout } = useContext(authcontext); 
  const navigate = useNavigate();

  function clearOut() {
    logout(); 
    navigate('/login');
  }

  return (
    <div className="navbar flex justify-between bg-base-100 shadow-sm px-5">
      <div>
        <NavLink className="btn btn-ghost text-xl">Route posts</NavLink>
      </div>
      <div>
        <ul className='list-none flex w-[300px] justify-center rounded-[10px] p-2 border text-slate-600 border-slate-200 bg-slate-50/90'>
          <li>
            <NavLink className="flex justify-center items-center">
              <CiHome className='me-2' /> Feed
            </NavLink>
          </li>
          <li className='mx-5'>
            <NavLink className="flex justify-center items-center">
              <CiUser className='me-2' /> Profile
            </NavLink>
          </li>
          <li>
            <NavLink className="flex justify-center items-center">
              <FaRegComment className='me-2' /> Notifications
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="flex gap-2">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 px-4 shadow"
          >
            <NavLink to={`/profile`} ><button  >Profile</button></NavLink  >
            <li><button>Setting</button></li>
            <hr className='text-red-600' />
            <li><button className='cursor-pointer' onClick={clearOut}>LogOut</button></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
