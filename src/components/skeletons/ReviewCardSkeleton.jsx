import React from "react";

const ReviewCardSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center gap-4">
          <div className="skeleton h-14 w-14 rounded-full"></div>

          <div className="flex-1 space-y-2">
            <div className="skeleton h-5 w-40"></div>
            <div className="skeleton h-4 w-24"></div>
          </div>

          <div className="skeleton h-8 w-16"></div>
        </div>

        <div className="space-y-2 mt-4">
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-3/4"></div>
        </div>

        <div className="divider"></div>

        <div className="flex justify-between">
          <div className="skeleton h-4 w-40"></div>
          <div className="skeleton h-4 w-12"></div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCardSkeleton;
