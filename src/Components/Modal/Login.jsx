import { Carousel, Modal, ModalBody } from 'flowbite-react'
import React from 'react'
import mobile from '../../assets/mobile.svg'
import guitar from '../../assets/guitar.png'
import love from '../../assets/love.png'
import avatar from '../../assets/avatar.png'
import close from '../../assets/close.svg'
import google from '../../assets/google.png'
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../Firebase/Firebase'
import './Login.css'


const Login = ({toggleModal,status}) => {

    const handleClick = async()=>{
        try {
            const result = await signInWithPopup(auth,provider)
            toggleModal();
            console.log("User", result.user);
            
        } catch (error) {
            console.log(error);
        }
    }

  return (
    <div>
      <Modal theme={{
        "content": {
            "base" : "relative flex justify-center p-4",
            "inner" : "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700 w-auto max-w-[380px]"
        }
      }} onClick={toggleModal} show={status} className='bg-black/50' position={'center'} size='md' popup={true}>

        <div onClick={((event)=>event.stopPropagation())} className='login-box p-6 bg-white mx-auto w-full relative'>
            <img onClick={toggleModal} src={close} alt="" className='w-6 absolute z-10 top-4 right-4 cursor-pointer'/>

        <div className="w-full h-56 overflow-hidden rounded-md">
            <Carousel slide={false} theme={{
                        "indicators": {
                            "active": {
                                "off": "bg-gray-300",
                                "on": "bg-teal-300"
                            },
                            "base": "h-2 w-2 rounded-full",
                            "wrapper": "absolute bottom-2 left-1/2 flex -translate-x-1/2 space-x-3"
                        },
                        "scrollContainer": {
                            "base": "flex h-full snap-mandatory overflow-hidden scroll-smooth",
                            "snap": "snap-x"
                        }, "control": {
                            "base": "inline-flex items-center justify-center bg-transparent",
                            "icon": "w-8 text-black dark:text-black"
                        },
                    }}  onClick={(event)=>{event.stopPropagation()}} className="w-full h-full">

                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={guitar} alt="Carousel Image 1" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Help us become one of the safest place to buy and sell.</p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={love} alt="Carousel Image 2" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Close deals from the comfort of your home.</p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={avatar} alt="Carousel Image 3" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Keep all your favorites in one place.</p>
                        </div>

            </Carousel>
            </div>
        </div>

        <ModalBody className='bg-white h-96 p-0 rounded-none' onClick={((event)=>event.stopPropagation())}>
            <div className='p-6 pt-0'>
                <div onClick={handleClick} className="google-btn flex items-center justify-center rounded-md border border-gray-300 px-4 py-3 relative cursor-pointer active:bg-teal-100">
                    <img src={google} alt="" className="w-7 absolute left-3"/>
                    <p className="text-sm text-gray-500">Continue with Google</p>
                </div>
                <div className="pt-5 flex flex-col items-center justify-center">
                    <p className="font-semibold text-sm">OR</p>
                    <p className="font-bold text-sm pt-3 underline underline-offset-4">Login with email</p>
                </div>
                <div className="pt-10 sm:pt-20 flex flex-col items-center justify-center">
                    <p className="text-xs">All your personal details are safe with us.</p>
                    <p className="text-xs pt-5 text-center">If you continue, you are accepting <span className="text-blue-600">OLX Terms and Conditions and Privacy Policy</span></p>
                </div>            
            </div>
        </ModalBody>

      </Modal>
    </div>
  )
}

export default Login
