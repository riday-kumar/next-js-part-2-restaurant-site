import React from "react";

const ReviewCard = ({ review }) => {
  const formattedDate = new Date(review.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        {/* User Info */}
        <div className="flex items-center gap-4">
          <div className="avatar">
            <div className="w-14 rounded-full">
              <img
                src={review.photo}
                alt={review.user}
                width={56}
                height={56}
              />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-lg">{review.user}</h3>

            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>

          <div className="badge badge-warning gap-1">⭐ {review.rating}</div>
        </div>

        {/* Review Text */}
        <p className="mt-4 leading-7 text-base-content/80">{review.review}</p>

        {/* Footer */}
        <div className="divider my-2"></div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">{review.email}</div>

          <div className="flex items-center gap-2">
            ❤️
            <span>{review?.likes?.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
