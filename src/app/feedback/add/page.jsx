import FeedbackForm from '@/components/forms/FeedbackForm/FeedbackForm';
import React from 'react';

const AddFeedback = () => {
    return (
        <div>
            <h1 className='text-2xl font-bold'>Add a feedback here</h1>
            <div>
                <FeedbackForm></FeedbackForm>
            </div>

        </div>
    );
};

export default AddFeedback;