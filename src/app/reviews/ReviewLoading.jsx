import ReviewCardSkeleton from "@/components/skeletons/ReviewCardSkeleton";
import React from "react";

const ReviewLoading = () => {
  return (
    <div>
      <div className="skeleton h-10 w-40 mb-5"></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {[...Array(12)].map((_, index) => (
          <ReviewCardSkeleton key={index}></ReviewCardSkeleton>
        ))}
      </div>
    </div>
  );
};

export default ReviewLoading;
