// App.jsx
import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Component/Home/Home';
import About from './Component/About/About';
import Login from './Component/Login/Login';
import Register from './Component/Register/Register';
import Profile from './Component/profile.jsx/profile';
import Layout from './Component/Layout/Layout';
import { Toaster } from 'react-hot-toast';
import {HeroUIProvider} from "@heroui/react";
import AuthContextProvider from './Component/AuthContext/AuthContext';
import {QueryClient ,QueryClientProvider} from '@tanstack/react-query'
import PostDetails from './Component/getPostDetails/getPostDetails';
import { ToastContainer } from 'react-toastify'
import { useNetworkState } from 'react-use';
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      {path:'profile',element:<Profile/>},
      { path:'postdetails/:id', element: <PostDetails /> },
      { path: 'about', element: <About /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> }
    ]
  }
]);

const query= new QueryClient();
export default function App() {

   const {online}=useNetworkState()
  return (
   <>
  {!online &&  <div className=' fixed inset-0 bg-slate-900/50 z-50 flex justify-center items-center '>
    <h1 className=' text-3xl font-bold text-danger-700 '> You Are Offline Now...!</h1>
   </div>
}
    <QueryClientProvider client={query}>
     <HeroUIProvider>
    <AuthContextProvider>
      <Toaster/>
      <ToastContainer/>
      <RouterProvider router={router} /> 
    </AuthContextProvider>
    </HeroUIProvider>
   </QueryClientProvider>
   </>
   
  );
}
