import ReviewsPage from "@/components/ReviewsPage/ReviewsPage";
export const metadata = {
  title:{
    absolute: "Satisfied Customers"
  },
  description: "Best food in noakhali"
}
const Reviews = () => {
  return(
    <div>
      <ReviewsPage></ReviewsPage>
    </div>
  )
}

export default Reviews;
