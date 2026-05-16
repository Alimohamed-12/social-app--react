import { Input } from '@heroui/react'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';
import { FaCommentAlt } from "react-icons/fa";
import { FaImage } from "react-icons/fa";
import { FaSpinner } from "react-icons/fa6";


export default function Commentcreation({ postid ,queryKey}) {
  
  const query=useQueryClient()

  const { register, handleSubmit , reset } = useForm({
    defaultValues: {
      content: '',
      image: '',
    }
  })


  const formData = new FormData()

  function createComment() {
    return axios.request({
      url: `https://route-posts.routemisr.com/posts/${postid}/comments`,
      method: 'post',
      data: formData,
      headers: {
        Token: localStorage.getItem('token')
      }

    })
  }


  function submitComment(values) {

    if (!values.content && !values.image[0]) return

    if (values.content) {
      formData.append('content', values.content)
    }

    if (values.image) {
      formData.append('image', values.image[0])
    }
    mutate()
  }

 const {data ,isPending ,mutate} =useMutation({
  mutationFn:createComment,
  onSuccess:()=>{
    console.log('done');
    reset()
    query.invalidateQueries({
      queryKey
    })
    
  },
  onError:()=>{
    console.log('in error in mutaition');
    
  },
  onSettled:()=>{
    
  }
 })

  return (
    <div className='my-2'>
      <form onSubmit={handleSubmit(submitComment)} >
        <Input
          {...register('content')}
          labelPlacement="outside"
          placeholder="Comment as Mohamed"
          endContent={
            <button
            disabled={isPending}
             className=' bg-blue-300 disabled:bg-black disabled:cursor-not-allowed cursor-pointer p-2 rounded-lg text-white'>
              {isPending ? <FaSpinner className=' animate-spin' /> :<FaCommentAlt />}
            </button>
          }
          type="text"
        />
        <label className=' cursor-pointer bg-amber-300 ' htmlFor="file">
          <div className='bg-blue-200  p-2 m-2'>
            <FaImage />
          </div>
        </label>
        <input
          id='file'
          {...register('image')}
          type="file" hidden />
      </form>
    </div>
  )
}

