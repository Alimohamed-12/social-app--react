import { Spinner } from '@heroui/react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router'
import Post from '../post/post';

export default function PostDetails() {

     const {id}=useParams()
     
    async function getSinglePost(){
        return await axios.request({
            url:`https://route-posts.routemisr.com/posts/${id}`,
            method:'GET',
            // params:{},
            headers:{
               Token:localStorage.getItem('token')
            }

        })
      }
   
      
      const {data , isError ,isLoading , error} =useQuery({
        queryKey:['getCommentsPost',id],
        queryFn:getSinglePost,
      })

      // console.log(data?.data.data.post , 'data');
      // console.log(isError ,'error');
      // console.log(isLoading ,'loading');


    if (isError){
        return <h3>{error.message}</h3>
    }


    if (isLoading){
        return  (<div className=' w-full flex justify-center items-center min-h-screen'>
            <Spinner className=' text-blue-500 ' />
        </div>)
    }


   
  return (
    <div className='w-[40%] mx-auto p-5 min-h-screen'>
       <Post isPostDetails={true} post={data?.data.data.post}/>
    </div>
  )
}

