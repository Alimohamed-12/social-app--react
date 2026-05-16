import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Post from '../post/post';
import { Spinner } from "@heroui/react";
import { useQuery } from '@tanstack/react-query';

export default function AllPosts() {


    async function getAllPosts() {


        return await axios.get('https://route-posts.routemisr.com/posts', {
            headers: {
                //  AUTHORIZATION: `Bearer ${localStorage.getItem('token')}`,
                Token: localStorage.getItem('token')

            },
            
        });

    }


    

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['getAllPosts'],
        queryFn: getAllPosts,
        // refetchOnMount: true, // default is true
        // refetchInterval: 1000 * 60 * 60, //work refetch after 1 hours --> request and combare data from catch anf request
        // retry: 5, // in development 5 and production --> 2 // default 3 in development and 0 in server
        // retryDelay: 1000,

    })


    if (isError) {
        return <h3>{error.message}</h3>
    }


    if (isLoading) {
        return (<div className=' w-full flex justify-center items-center min-h-screen'>
            <Spinner className=' text-blue-500 ' />
        </div>)
    }


    return (
        <div>

            {data?.data.data.posts.map((post) => <Post key={post.id} post={post} isPostDetails={false} />)}
        </div>
    )
}

