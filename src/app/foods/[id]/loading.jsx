import React from "react";

const FoodDetailsSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="skeleton h-[400px] w-full"></div>

          <div className="p-6 space-y-4">
            <div className="flex gap-2">
              <div className="skeleton h-6 w-24"></div>
              <div className="skeleton h-6 w-24"></div>
            </div>

            <div className="skeleton h-10 w-3/4"></div>

            <div className="skeleton h-8 w-32"></div>

            <div className="flex gap-3">
              <div className="skeleton h-12 w-32"></div>
              <div className="skeleton h-12 w-32"></div>
            </div>

            <div className="skeleton h-px w-full"></div>

            <div className="space-y-3">
              <div className="skeleton h-5 w-40"></div>
              <div className="skeleton h-5 w-60"></div>
              <div className="skeleton h-5 w-52"></div>
              <div className="skeleton h-5 w-44"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailsSkeleton;
