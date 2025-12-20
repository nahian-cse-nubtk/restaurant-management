const FeedbackCard = ({ feedback}) => {
  return (
    <div className="w-full  bg-white border border-gray-200 rounded-xl shadow-sm p-5 hover:shadow-md transition">

      {/* Message */}
      <p className="text-gray-800 text-base leading-relaxed mb-4">
        {feedback.message}
      </p>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button

          className="px-4 py-1.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          Update
        </button>

        <button

          className="px-4 py-1.5 text-sm font-medium text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default FeedbackCard;
