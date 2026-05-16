import React, { useEffect, useState } from 'react'
import Listui from '../Listui/Listui'

import AllPosts from '../AllPosts/AllPosts'
import CreatePost from '../CreatePost/CreatePost'
import {Helmet} from "react-helmet";
export default function Home() {



  return (


   <>
   <Helmet>
    <title> Home-page </title>
   </Helmet>

     <div className=' grid md:grid-cols-12 gap-5 p-3'>

      <div className=' shadow-sm rounded-2xl p-3 h-fit bg-[#FEFEFE] md:col-span-3 '>
        <Listui />
      </div>
      <div className='  rounded-2xl md:col-span-6 '>
        <CreatePost/>
        <AllPosts/>
      </div>
      <div className='rounded-2xl bg-[#FEFEFE] md:col-span-3'>3</div>

    </div>
   </>
  )
}
