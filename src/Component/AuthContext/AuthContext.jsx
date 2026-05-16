import React, { createContext, use, useEffect, useState } from 'react';
import {jwtDecode} from 'jwt-decode'
export const authcontext = createContext(); // Context نفسه

export default function AuthContextProvider({ children }) { // Provider
  const [Token, setToken] = useState(null);
  const [userloged,setuserloged] =useState(null)
  useEffect(() => {
    const t = localStorage.getItem('token');
    if (t) setToken(t);
  }, []);

  useEffect(()=>{
    if (localStorage.getItem('token'))
   {
      const {user}=jwtDecode(localStorage.getItem('token'))
      console.log(user);  
      setuserloged(user)  
   }
  },[Token])
  function settoken(token) {
    setToken(token);
    localStorage.setItem('token', token);
  }

  function logout() {
    setToken(null);
    localStorage.removeItem('token');
  }



  return (
    <authcontext.Provider value={{ Token, settoken, logout ,userloged }}>
      {children}
    </authcontext.Provider>
  );
}
