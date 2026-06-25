import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({review}) => {
    const {userName, review: testimonial, user_photoURL } = review;
    return (
         <div className="card w-80 bg-base-100 shadow-xl rounded-2xl">
      <div className="card-body">
        {/* Quote Icon */}
        <FaQuoteLeft className="text-4xl text-teal-200" />

        {/* Review */}
        <p className="text-sm text-gray-500 leading-7 mt-2">
         {testimonial}
        </p>

        {/* Divider */}
        <div className="divider divider-neutral divider-end before:border-dashed after:border-dashed"></div>

        {/* User */}
        <div className="flex items-center gap-4">
          <div className="avatar placeholder">
            <div className="bg-teal-700 text-white rounded-full w-12">
                <img src={user_photoURL} alt="" />
              <span className="text-lg font-semibold">A</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-teal-700">
              {userName}
            </h3>
            <p className="text-sm text-gray-400">
              Senior Product Designer
            </p>
          </div>
        </div>
      </div>
    </div>
    );
};

export default ReviewCard;