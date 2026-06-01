import React from "react";

const FoodCardSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow-xl border border-base-200">
      <div className="skeleton h-56 w-full rounded-t-xl" />

      <div className="card-body space-y-4">
        <div className="flex justify-between items-center">
          <div className="skeleton h-6 w-40" />
          <div className="skeleton h-6 w-20" />
        </div>

        <div className="skeleton h-8 w-24" />

        <div className="flex justify-end gap-2 pt-4">
          <div className="skeleton h-12 w-28" />
          <div className="skeleton h-12 w-28" />
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;
