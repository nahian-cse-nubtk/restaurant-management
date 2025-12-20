'use client'
import { useRouter } from 'next/navigation';
import React from 'react';

const FeedbackForm = () => {
    const router = useRouter()
    const handleAddFeedback=async(e)=>{
        e.preventDefault()
        const message = e.target.message.value
       const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_DOMAIN}/api/feedback`,{
        method: "POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({message})
       })
       const data= await res.json()
       if(data.insertedId){
        alert('Data is inserted')
        router.push('/feedback')
       }
    }
    return (
        <div >
            <form onSubmit={handleAddFeedback} className='flex flex-col gap-2'>
            <label htmlFor="Feedback">Give your feedback</label>
            <textarea name="message" id="" cols={10} rows={5} placeholder='Give your feedback here' className='border-2 w-170' ></textarea>
            <button type='submit' className='bg-amber-100 py-2 px-3 mt-5 hover:bg-amber-300 w-40'>Add Feedback</button>
            </form>


        </div>
    );
};

export default FeedbackForm;