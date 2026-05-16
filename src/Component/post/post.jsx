import { Card, CardHeader, CardBody, CardFooter, Divider, Image, Spinner ,Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button} from "@heroui/react";
import { SlLike } from "react-icons/sl";
import { FaRegComment } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { BsThreeDots } from "react-icons/bs";
import { CiShare1 } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery ,useQueryClient } from "@tanstack/react-query";
import Commentcreation from "../commentcreation/commentcreation";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useContext } from "react";
import {  toast } from 'react-toastify';
import { authcontext } from "../AuthContext/AuthContext";
import { useRef } from "react";

export default function Post({ post, isPostDetails }) {
   const query=useQueryClient()
   const navigate=useNavigate()
  
  const { id } = post
  const userId=post.user._id

 
   const {userloged}=useContext(authcontext)
  function getCommentsPost() {
    return axios.request({
      url: `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
      method: 'GET',
      headers: {
        Token: localStorage.getItem('token')
      }
    })
  }

  function deleteMyPost(){
    return axios.request({
      url:`https://route-posts.routemisr.com/posts/${id}`,
      method:'delete',
      headers:{
         Token: localStorage.getItem('token')
      }
    })
  }

  const Titlepost=useRef(null)
  const Imgpost=useRef(null)

// console.log(Titlepost.current);
// console.log(Imgpost.current);

  const formdata= new FormData()
  function preperformdata(){

    formdata.append('body',Titlepost)
  }

  
  function updatepost(){
    return axios.request({
      url:`https://route-posts.routemisr.com/posts/${id}`,
      method:'PUT',
      headers:{
       Token: localStorage.getItem('token')
      }
    })
  }


      const {mutate , isPending} =useMutation({
        mutationFn:deleteMyPost,
        onSuccess:()=>{  toast.success('post deleted successfully'),
          query.invalidateQueries({ queryKey:['getAllPosts'],  })
           navigate("/")
        },
        onError:()=>{
          toast.error('can not delete this post')
        }
    })

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['getcommentpost', id],
    queryFn: getCommentsPost,
    enabled: isPostDetails,

  })

  if (isLoading) {
    return (<div className="flex justify-center items-center max-h-screen">
      <Spinner className=' text-blue-500 ' />
    </div>)
  }

  if (isError) {
    return (<div>
      <h2>{error.message}</h2>
    </div>)
  }

  console.log(data?.data.data.comments);


  return (
    <Card className="mb-5">
      <CardHeader className="flex justify-between">
        <div className="flex gap-3">
          <Image
            alt="heroui logo"
            height={40}
            radius="sm"
            src={post.user.photo}
            width={40}
          />
          <div className="flex flex-col">
            <p className="text-md">{post.user.name}</p>

            {post.user.username && <p className="text-small text-default-500">@{post.user.username}</p>}
          </div>
        </div>
       
  {userId === userloged &&  (
    <Dropdown>
      <DropdownTrigger>
        {/* <Button variant="bordered">Open Menu</Button> */}
         <BsThreeDots  variant="bordered"/>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem key="edit">
       <div className="flex justify-between items-center">
           Edit Post  <FaPen  className=" inline-block size-4"  />
       </div>
        </DropdownItem>
        <DropdownItem key="delete">
          <div className=" flex justify-between items-center" onClick={mutate}>
            Delete Post <MdDelete className=" inline-block size-4" />
          </div>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )}


        
      </CardHeader>
      {/* <Divider /> */}
      <CardBody className="p-0">
        <p ref={Titlepost} className="p-3">{post?.body}</p>
        <img ref={Imgpost} src={post?.image} alt="" />

      </CardBody>
      <div className="flex justify-between items-center py-2 px-4 text-[12px]" >
        <div className="flex items-center">
          <span className="bg-[#1877F2] inline-block p-2 rounded-2xl me-2"><SlLike className=" text-white" /></span> 4 Likes
        </div>
        <ul className="flex gap-3">
          <li className="flex items-center"><CiShare1 className="me-2" /> 2 Shares</li>
          <li>0 comments</li>
          <li className="text-[#1877F2]">view details</li>
        </ul>
      </div>
      <Divider  />
      <CardFooter className="flex justify-between items-center  px-20">
        <div className="flex items-center">
          <SlLike className="me-2" />Like
        </div>
        <Link to={`/postdetails/${id}`} className="flex items-center">
          <FaRegComment className="me-2" /> Comment
        </Link>
        <div className="flex items-center">
          <IoShareSocialOutline className="me-2" /> Share
        </div>
      </CardFooter>
 
        <div className="w-[80%] mx-auto  ">
             <Commentcreation postid={id} queryKey={isPostDetails ? ['getCommentsPost'] :['getAllPosts']}/>
        </div>

      {isPostDetails === false && post.topComment && <CardFooter>
        <CardHeader className="flex justify-between">
          <div className="flex gap-3">
            <Image
              alt="heroui logo"
              height={40}
              radius="sm"
              src={post.topComment?.commentCreator.photo}
              width={40}
            />
            <div className="flex flex-col">
              <p className="text-md">{post.topComment?.commentCreator.name}</p>
              {post.user.username && <p className="text-small text-default-500">{post.topComment?.content}</p>}

            </div>
          </div>
        </CardHeader>
      </CardFooter>}

      {isPostDetails && data?.data.data.comments.map((comment ,index ) => {
          
        return (
          <>
            <CardFooter key={comment._id}>
              <CardHeader className="flex justify-between">
                <div className="flex gap-3">

                 { comment.commentCreator.photo && <Image
                    alt="heroui logo"
                    height={40}
                    radius="sm"
                    src={comment?.commentCreator.photo}
                    width={40}
                  />}
                  <div className="flex flex-col">
                    <p className="text-md">{comment.commentCreator.name}</p>
                    {comment.content && <p className="text-small text-default-500">{comment.content}</p>}
                    {comment.image &&  <p><img className="w-[200px] h-[100px]" src={comment.image} alt="no-img" /></p> }
                   

                  </div>
                </div>
              </CardHeader>
            </CardFooter>
          </>
        )
      })}


    </Card>
  );
}


