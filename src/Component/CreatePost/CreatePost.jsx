import {
    Avatar,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    useDisclosure,
    Form,
} from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {  toast } from 'react-toastify';
import axios from 'axios'
import React, { useRef, useState } from 'react'
import { FaPhotoFilm } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
import {useNetworkState} from 'react-use'
export default function CreatePost() {

    const {online} =useNetworkState()
      
    
    const [uploading, setuploading] = useState(null)

    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const query = useQueryClient()

    function handleInput(e) {
        const path = URL.createObjectURL(e.target.files[0])
        setuploading(path)
    }

    const TextInput = useRef(null)
    const Imginput = useRef(null)

    function removeImg() {
        setuploading(false)
        TextInput.current.value = ''
        Imginput.current.value = ''
    }

    function preperdata() {
        const formdata = new FormData()


        if (TextInput.current.value) {
            formdata.append('body',TextInput.current.value)
        }
        if (Imginput.current.files[0]) {
            formdata.append('image',Imginput.current.files[0])
        }
        return formdata
    }

    function createPost() {
       return axios.request({
            url: 'https://route-posts.routemisr.com/posts',
            method: 'post',
            data: preperdata(),
            headers: {
                Token: localStorage.getItem('token')
            }
        })
    }

    const { data, isPending, mutate ,reset } = useMutation({
        mutationFn: createPost,
        onSuccess: () => {
        setuploading(null)
         toast.success('post is created',{ closeOnClick:true })
         query.invalidateQueries({ queryKey: ['getAllPosts']});
        // TextInput.current.value = ''
        // Imginput.current.value = ''

        },
        onError:()=>{
            toast.error('post not created')
        }

    })

    return (
        <div className='mb-5 bg-white shadow-sm rounded-lg p-2 '>

            <div className='flex gap-2'>
                <Avatar
                    isBordered
                    src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                <input
                    onClick={onOpen}
                    placeholder='what do you think ?'
                    className='bg-slate-100 px-4 rounded-3xl outline-0  w-[460px] ' type="text" />
                <div className='p-2 '>
                    <label className=' cursor-pointer  ' htmlFor="file">
                        <FaPhotoFilm className='w-fit inline-block text-3xl' />
                    </label>
                    <input id='file' type="file" hidden />
                </div>
            </div>

            <div className="model">
                {/* <Button onPress={onOpen}>Open Modal</Button> */}
                <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                    <ModalContent>
                        {(onClose) => (
                            <>
                                <ModalHeader className="flex flex-col gap-1">Create Your Post</ModalHeader>
                                <hr />
                                <ModalBody>
                                    <textarea ref={TextInput} rows={3} placeholder='what do you think ?' className=' w-full text-sm  rounded-sm outline-0 p-2  bg-[#fdd0df]'></textarea>
                                    {uploading && (
                                        <div className=' relative'>
                                            <img
                                                alt="Card background"
                                                className="object-cover rounded-xl"
                                                src={uploading}

                                            />
                                            <IoIosCloseCircleOutline onClick={removeImg} className='text-3xl bg-slate-950 text-white rounded-4xl cursor-pointer absolute top-2.5 end-2.5' />
                                        </div>
                                    )}
                                </ModalBody>
                                <ModalFooter className='flex items-center '>

                                    <div>
                                        <label htmlFor="files">
                                            <FaPhotoFilm size={27} />
                                        </label>
                                        <input type="file" ref={Imginput} id='files' onChange={handleInput} hidden />
                                    </div>
                                    <Button color="danger" variant="light" onPress={onClose}>
                                        Close
                                    </Button>
                                    <button color="primary" onClick={function () {
                                        onClose()
                                        mutate()
                                    }}>
                                        Action
                                    </button>
                                </ModalFooter>
                            </>
                        )}
                    </ModalContent>
                </Modal>
            </div>

        </div>
    )
}
