import { use } from "react";
import img1 from '../../../assets/customer-top.png'
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import ReviewCard from "../reviewCard/ReviewCard";


const Reviews = ({reviewsPromise}) => {
    const reviews = use(reviewsPromise);
    console.log(reviews);
    return (
        <div>
            <div className="text-center mb-10 ">
                <img className="mx-auto mb-3" src={img1} alt="" />
                <h1 className="font-bold mb-3 text-3xl">What our customers are sayings</h1>
                <p>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>
            </div>

             <>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        spaceBetween={20}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        {
            reviews.map(review =>
                 <SwiperSlide key={review.id}>
          <ReviewCard review={review}></ReviewCard>
        </SwiperSlide>
             )
        }
     
        
      </Swiper>
    </>


            
        </div>
    );
};

export default Reviews;