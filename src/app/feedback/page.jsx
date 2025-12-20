import FeedbackCard from '@/components/cards/FeedbackCard/FeedbackCard';
import Link from 'next/link';
import React from 'react';
export const dynamic = 'force-dynamic'
export const metadata={
    title: 'Feedback'
}
const getFeedback=async()=>{
    const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_DOMAIN}/api/feedback`,{
     
     next: {revalidate: 5}
    })
    const data = await res.json()
    return data


}
const page =async() => {
    const feedbacks = await getFeedback()
    return (
        <div>
            <h1>Feedback are here{feedbacks.length}</h1>
            <div className='my-5'>
                <Link  href={'/feedback/add'} className='bg-amber-100 px-2 py-3'>Add feedback</Link>
            </div>
            <div className='space-y-3 my-2'>
                {
                    feedbacks.map(feedback=><FeedbackCard key={feedback._id} feedback={feedback}></FeedbackCard>)

                }
            </div>

        </div>
    );
};

export default page;